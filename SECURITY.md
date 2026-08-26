# Security Policy

## Data Storage

JobTrack stores all data locally on the user's device using SQLite. No data is transmitted to external servers.

## Sensitive Information

- Database files are stored in the app's private directory
- No passwords or secrets are hardcoded in source code
- Environment variables are used for configuration
- Keystore files and signing credentials are excluded from version control

## Recommendations

- Enable biometric authentication when available
- Regular backups are recommended
- Keep the application updated

## Reporting Vulnerabilities

Please report security vulnerabilities through the project's issue tracker.
