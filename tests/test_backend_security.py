import os
import unittest
from unittest.mock import patch
from fastapi.testclient import TestClient
from backend.server import app

class BackendSecurityTests(unittest.TestCase):
    def test_default_deny(self):
        with patch.dict(os.environ, {'STATUS_API_TOKEN': '', 'MONGO_URL': ''}):
            with TestClient(app) as client:
                self.assertEqual(client.get('/api/').status_code, 200)
                self.assertEqual(client.get('/api/status').status_code, 401)
                self.assertEqual(client.post('/api/status', json={'client_name':'test'}).status_code, 401)
                self.assertEqual(client.get('/api/status', headers={'Authorization':'Bearer incorrect'}).status_code, 401)
                self.assertEqual(client.get('/docs').status_code, 404)
    def test_token_without_database(self):
        token='a'*32
        with patch.dict(os.environ, {'STATUS_API_TOKEN': token, 'MONGO_URL': ''}):
            with TestClient(app) as client:
                self.assertEqual(client.get('/api/status', headers={'Authorization':'Bearer '+token}).status_code, 503)
