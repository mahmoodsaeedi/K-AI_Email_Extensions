# Security and privacy

Report vulnerabilities privately to the repository owner. Never include API keys, private messages or credentials in issues, logs, or pull requests. Use scoped, budget-limited personal provider keys and rotate old keys if they were synced or exposed.

The extension uses browser context-menu events rather than persistent content scripts; selected text is sent only after an operation is chosen. API keys are held in trusted browser session storage rather than sync storage, and cleared on browser restart. Results are displayed as text in an extension-owned page; no analytics are included. Providers may retain data according to their policies. Do not send sensitive information without authorization.

The optional backend is disabled unless configured with a database and a strong status API token; deploy behind HTTPS, configure a restricted CORS allowlist and use a least-privileged database account. Apply upstream rate limits for public deployments.

Run automated tests, package/dependency audits and a secret scan before release. Review Git history for exposures; deleting a file does not erase historical copies. Revoke or rotate exposed credentials where possible and review account audit logs before evaluating whether history rewriting is necessary. A build artifact or browser extension should never contain cloud credentials.
