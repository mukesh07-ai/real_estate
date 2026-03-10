# Testing Guide

This directory contains all tests for the real estate portal application, organized by type and functionality.

## Directory Structure

```
tests/
├── unit/                    # Unit tests for individual functions/components
│   ├── lib/
│   │   └── config.test.ts   # Configuration system tests
│   └── components/          # Component unit tests
├── integration/             # Integration tests
│   ├── api.test.tsx         # API service integration tests
│   ├── mock.test.ts         # Mock data service tests
│   └── debug.test.tsx       # Database debug tests
├── e2e/                     # End-to-end tests
│   ├── test-all-features.test.tsx    # Comprehensive feature testing
│   ├── test-auth.test.tsx            # Authentication testing
│   ├── test-payment.test.tsx         # Payment system testing
│   └── test-image-validation.test.tsx # Image validation testing
├── fixtures/                # Test data and fixtures
│   ├── properties.json      # Sample property data
│   └── users.json           # Sample user data
├── utils/                   # Test utilities and helpers
│   └── test-helpers.ts      # Common test utilities
├── coverage/                # Test coverage reports
├── jest.config.js           # Jest configuration
├── setup.ts                 # Test setup file
└── README.md               # This file
```

## Test Types

### Unit Tests (`unit/`)
- **Purpose**: Test individual functions, components, or modules in isolation
- **Location**: `tests/unit/`
- **Examples**: Configuration validation, utility functions, component rendering
- **Running**: `npm run test:unit`

### Integration Tests (`integration/`)
- **Purpose**: Test interactions between multiple components or services
- **Location**: `tests/integration/`
- **Examples**: API service integration, database operations, mock data service
- **Running**: `npm run test:integration`

### End-to-End Tests (`e2e/`)
- **Purpose**: Test complete user workflows and feature functionality
- **Location**: `tests/e2e/`
- **Examples**: Authentication flows, payment processing, image validation
- **Running**: `npm run test:e2e`

## Test Files Overview

### E2E Tests (Previously in `app/` directory)
- **`test-all-features.test.tsx`**: Comprehensive testing of all major features including:
  - User authentication
  - Listing limits
  - Property data structure
  - Configuration system
  - Component imports
  - Document preview
  - Mortgage status
  - Image upload

- **`test-auth.test.tsx`**: Authentication and session testing including:
  - Current user status
  - Session debug information
  - Session synchronization
  - User verification status

- **`test-payment.test.tsx`**: Payment system testing including:
  - Contact information access
  - Document access
  - Payment components
  - Property selection for testing

- **`test-image-validation.test.tsx`**: Image validation testing including:
  - Filename validation
  - Content validation
  - Upload testing
  - Validation guidelines

### Integration Tests
- **`api.test.tsx`**: API service integration testing
- **`mock.test.ts`**: Mock data service testing
- **`debug.test.tsx`**: Database debug functionality testing

### Unit Tests
- **`config.test.ts`**: Configuration system unit tests

## Running Tests

### All Tests
```bash
npm test
```

### Specific Test Types
```bash
npm run test:unit          # Unit tests only
npm run test:integration   # Integration tests only
npm run test:e2e          # End-to-end tests only
```

### Test with Coverage
```bash
npm run test:coverage
```

### Watch Mode
```bash
npm run test:watch
```

## Test Configuration

### Jest Configuration (`jest.config.js`)
- **Test Environment**: jsdom for React component testing
- **Setup File**: `setup.ts` for global test configuration
- **Coverage**: HTML and text reports in `coverage/` directory
- **File Extensions**: `.test.ts`, `.test.tsx`, `.spec.ts`, `.spec.tsx`

### Test Setup (`setup.ts`)
- **Global Imports**: Common testing utilities
- **Mock Setup**: API and service mocks
- **Environment Variables**: Test-specific configuration

## Writing Tests

### Unit Test Example
```typescript
import { describe, it, expect } from '@jest/globals'
import { validateConfig } from '@/lib/config'

describe('Configuration Validation', () => {
  it('should validate correct configuration', () => {
    const config = { apiUrl: 'https://api.example.com' }
    const result = validateConfig(config)
    expect(result.isValid).toBe(true)
  })
})
```

### Integration Test Example
```typescript
import { describe, it, expect, beforeEach } from '@jest/globals'
import { MockDataService } from '@/lib/mock-data-service'

describe('Mock Data Service', () => {
  beforeEach(() => {
    MockDataService.clear()
  })

  it('should create and retrieve properties', async () => {
    const property = await MockDataService.createProperty(mockPropertyData)
    const retrieved = await MockDataService.getPropertyById(property.id)
    expect(retrieved).toEqual(property)
  })
})
```

### E2E Test Example
```typescript
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import TestAuthPage from './test-auth.test'

describe('Authentication E2E', () => {
  it('should display user status correctly', async () => {
    render(<TestAuthPage />)
    
    await waitFor(() => {
      expect(screen.getByText('Current User Status')).toBeInTheDocument()
    })
  })
})
```

## Test Data and Fixtures

### Property Fixtures (`fixtures/properties.json`)
- Sample property data for testing
- Various property types and configurations
- Realistic test scenarios

### Test Helpers (`utils/test-helpers.ts`)
- Common test utilities
- Mock data generators
- Test setup helpers

## Coverage Reports

Coverage reports are generated in the `coverage/` directory:
- **HTML Report**: `coverage/lcov-report/index.html`
- **Text Report**: Console output during test runs
- **LCOV Report**: `coverage/lcov.info` for CI/CD integration

## Best Practices

1. **Test Organization**: Group related tests in describe blocks
2. **Naming**: Use descriptive test names that explain the expected behavior
3. **Isolation**: Each test should be independent and not rely on other tests
4. **Mocking**: Mock external dependencies to ensure test reliability
5. **Coverage**: Aim for high test coverage, especially for critical business logic
6. **Performance**: Keep tests fast and efficient

## Troubleshooting

### Common Issues
- **Import Errors**: Ensure all imports use the correct paths with `@/` alias
- **Mock Issues**: Check that mocks are properly configured in `setup.ts`
- **Async Tests**: Use `async/await` or `waitFor` for asynchronous operations
- **Component Tests**: Ensure jsdom environment is properly configured

### Debug Mode
Run tests in debug mode for more detailed output:
```bash
npm run test:debug
```

## Migration Notes

The test files were previously scattered throughout the `app/` directory. They have been centralized here for better organization and maintainability:

- `app/test-all-features/` → `tests/e2e/test-all-features.test.tsx`
- `app/test-auth/` → `tests/e2e/test-auth.test.tsx`
- `app/test-payment/` → `tests/e2e/test-payment.test.tsx`
- `app/test-image-validation/` → `tests/e2e/test-image-validation.test.tsx`
- `app/test/` → `tests/integration/api.test.tsx`
- `app/debug/` → `tests/integration/debug.test.tsx`

This centralization improves:
- **Discoverability**: All tests are in one location
- **Maintainability**: Easier to update test configurations
- **Organization**: Clear separation of test types
- **CI/CD Integration**: Simplified test execution in pipelines 