# Testing Guide

## Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run with coverage
npm run test:coverage

# CI mode
npm run test:ci
```

## Test Structure

Tests mirror the `src/` directory structure in `__tests__/`.

## Writing Tests

- Unit tests for utilities, calculations, and validators
- Component tests using React Native Testing Library
- Integration tests for repository operations

## Coverage Requirements

- Branches: 60%
- Functions: 60%
- Lines: 60%
- Statements: 60%
