# Contributing to JobTrack

## Development Setup

1. Clone the repository
2. Install dependencies: `npm install`
3. Start Metro: `npm start`
4. Run on Android: `npm run android`

## Code Quality

- Run `npm run lint:check` before committing
- Run `npm run format:check` before committing
- Run `npm run typecheck` before committing
- Run `npm test` before committing

## Architecture

Follow the existing project structure:
- `src/components/` - Reusable UI components
- `src/screens/` - Screen components
- `src/navigation/` - Navigation configuration
- `src/database/` - Database schema and migrations
- `src/repositories/` - Data access layer
- `src/hooks/` - React hooks for data management
- `src/theme/` - Design system
- `src/types/` - TypeScript type definitions
- `src/utils/` - Utility functions
- `src/constants/` - Application constants

## Branch Strategy

- `main` - Production-ready code
- `develop` - Development integration
- `feature/*` - Feature branches
- `fix/*` - Bug fix branches
