"""Optional status API: authenticated and disabled unless configured."""
import os
import secrets
import uuid
from datetime import datetime, timezone
from pathlib import Path
from typing import Annotated
from contextlib import asynccontextmanager

from dotenv import load_dotenv
from fastapi import APIRouter, Depends, FastAPI, Header, HTTPException
from pydantic import BaseModel, Field
from starlette.middleware.cors import CORSMiddleware

load_dotenv(Path(__file__).parent / '.env')

@asynccontextmanager
async def lifespan(app):
    mongo_url = os.getenv('MONGO_URL')
    client = None
    if mongo_url and len(os.getenv('STATUS_API_TOKEN', '')) >= 32:
        from pymongo import AsyncMongoClient
        client = AsyncMongoClient(mongo_url, serverSelectionTimeoutMS=5000)
    app.state.db = client[os.getenv('DB_NAME', 'kai')] if client is not None else None
    try:
        yield
    finally:
        if client is not None:
            await client.close()

app = FastAPI(lifespan=lifespan, docs_url=None, redoc_url=None, openapi_url=None)
api_router = APIRouter(prefix='/api')

async def require_token(authorization: Annotated[str | None, Header()] = None):
    expected = os.getenv('STATUS_API_TOKEN', '')
    if len(expected) < 32 or not authorization or not secrets.compare_digest(authorization.encode(), ('Bearer ' + expected).encode()):
        raise HTTPException(status_code=401, detail='Unauthorized')
    if app.state.db is None:
        raise HTTPException(status_code=503, detail='Status database not configured')

class StatusCheck(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str = Field(min_length=1, max_length=100)
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str = Field(min_length=1, max_length=100)

@api_router.get('/')
async def root():
    return {'status': 'ok'}

@api_router.post('/status', response_model=StatusCheck, dependencies=[Depends(require_token)])
async def create_status_check(input: StatusCheckCreate):
    status = StatusCheck(**input.model_dump())
    await app.state.db.status_checks.insert_one(status.model_dump())
    return status

@api_router.get('/status', response_model=list[StatusCheck], dependencies=[Depends(require_token)])
async def get_status_checks():
    rows = await app.state.db.status_checks.find({}, {'_id': 0}).sort('timestamp', -1).to_list(100)
    return [StatusCheck(**row) for row in rows]

app.include_router(api_router)
origins = [o.strip() for o in os.getenv('ALLOWED_ORIGINS', '').split(',') if o.strip().startswith(('https://', 'http://localhost:', 'http://127.0.0.1:')) and '*' not in o]
if origins:
    app.add_middleware(CORSMiddleware, allow_origins=origins, allow_credentials=False, allow_methods=['GET', 'POST'], allow_headers=['Authorization', 'Content-Type'])
