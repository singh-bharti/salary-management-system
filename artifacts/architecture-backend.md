# Backend Architecture - Salary Management System

## Overview

The backend is built using a **clean, layered architecture** that emphasizes separation of concerns, scalability, and maintainability. This design supports the system serving 10,000+ employees efficiently.

## Architecture Layers

### 1. **Controllers (HTTP Layer)**
- **Purpose**: Handle incoming HTTP requests and outgoing responses
- **Responsibility**: Route mapping, request validation, response formatting
- **File**: `src/controllers/employee.controller.ts`
- **Pattern**: One controller per resource (EmployeeController)
- **Design Decision**: Controllers are thin and delegate business logic to services

### 2. **Services (Business Logic Layer)**
- **Purpose**: Contain all business logic and domain rules
- **Responsibility**: Data validation, business rule enforcement, orchestration
- **File**: `src/services/employee.service.ts`
- **Key Methods**:
  - `createEmployee()` - Validate unique email, create record
  - `updateEmployee()` - Validate uniqueness for email updates
  - `listEmployees()` - Apply filters, pagination, sorting
  - `deleteEmployee()` - Soft or hard delete (currently hard)
- **Why Separate**: Allows business logic to be tested independently of HTTP layer

### 3. **Repositories (Data Access Layer)**
- **Purpose**: Abstract database operations using Prisma ORM
- **Responsibility**: CRUD operations, query building, database interaction
- **File**: `src/repositories/employee.repository.ts`
- **Key Methods**:
  - `findMany()` with pagination and filtering
  - `aggregateBySalary()` for analytics
  - `getDistinct*()` for dropdown lists
- **Benefits**:
  - Easy to swap implementation (e.g., switch from Prisma to raw SQL)
  - Testable with mock repositories
  - Centralized query logic

### 4. **DTOs & Validation Layer**
- **Purpose**: Define request/response schemas and validation rules
- **Tool**: Zod for runtime type safety
- **Files**: `src/dtos/employee.dto.ts`
- **Schemas**:
  - `createEmployeeSchema` - Required fields for creation
  - `updateEmployeeSchema` - Partial fields for updates
  - `listEmployeesQuerySchema` - Query parameters with defaults
- **Why**: Validates data at API boundary, provides type safety in TypeScript

### 5. **Middleware Layer**
- **Purpose**: Cross-cutting concerns like error handling, logging, auth
- **Files**: `src/middleware/errorHandler.ts`
- **Current**: Global error handler with structured logging
- **Future**: Authentication, rate limiting, request tracking

### 6. **Utils & Infrastructure**
- **Logger** (`src/utils/logger.ts`): Structured logging with Pino
- **Prisma** (`src/utils/prisma.ts`): Singleton Prisma client
- **Config** (`src/config/index.ts`): Centralized environment configuration
- **App** (`src/app.ts`): Express setup with middleware
- **Index** (`src/index.ts`): Server startup with graceful shutdown

## Request Flow

```
HTTP Request
    ↓
Routes (/api/employees)
    ↓
Controller (EmployeeController)
    ├─ Parse request body
    ├─ Validate with Zod schemas
    └─ Delegate to Service
        ↓
    Service (EmployeeService)
    ├─ Apply business rules
    ├─ Check constraints
    └─ Delegate to Repository
        ↓
    Repository (EmployeeRepository)
    ├─ Build Prisma query
    ├─ Execute database operation
    └─ Return raw data
        ↓
    Service (format/transform)
        ↓
    Controller (HTTP response)
        ↓
HTTP Response (JSON)
```

## Database Schema

### Employee Table

```sql
Employee {
  id              String    @id (CUID)
  firstName       String
  lastName        String
  email           String    @unique
  jobTitle        String
  department      String
  country         String
  salary          Decimal   (precision 12,2)
  currency        String    (default: USD)
  employmentType  String    (FULL_TIME | PART_TIME | CONTRACT)
  joiningDate     DateTime
  status          String    (ACTIVE | INACTIVE)
  createdAt       DateTime  @default(now())
  updatedAt       DateTime  @updatedAt

  Indexes:
  - country
  - department
  - jobTitle
  - status
  - joiningDate
}
```

### Indexing Strategy

Indexes are placed on frequently filtered/sorted columns:
- `country` - For country-wise analytics and filtering
- `department` - For department-based reports
- `jobTitle` - For job title aggregations
- `status` - Quick active/inactive employee filtering
- `joiningDate` - Temporal queries and sorting

## Key Design Decisions

### 1. **Decimal Type for Salary**
- **Decision**: Use `Decimal(12, 2)` instead of `Float`
- **Reason**: Prevents floating-point precision errors in financial calculations
- **Trade-off**: Slightly slower than Float, but correctness is paramount

### 2. **No Soft Deletes**
- **Decision**: Hard deletes with direct `delete(id)` operation
- **Reason**: Simpler for MVP, can be added later with audit requirements
- **Migration Path**: Add `deletedAt` timestamp + `isDeleted` flag when needed

### 3. **Zod for Validation**
- **Decision**: Runtime validation at API boundary instead of just TypeScript types
- **Reason**: Protects against invalid data, provides clear error messages
- **Trade-off**: Small runtime overhead, but catches bugs early

### 4. **Singleton Prisma Instance**
- **Decision**: Global Prisma client with reuse pattern
- **Reason**: Avoids creating multiple database connections
- **Safety**: Properly scoped to module for testing

### 5. **Separate Repository Layer**
- **Decision**: Abstraction over direct Prisma in services
- **Reason**: Makes services testable with mock repositories
- **Future**: Can replace Prisma with different ORM if needed

## Scalability Considerations

### For 10,000+ Employees

1. **Indexing**
   - Strategic indexes on filter columns (country, department)
   - No composite indexes yet (keep simple, add as needed)

2. **Pagination**
   - Required for list endpoints (skip/take pattern)
   - Default: 10 items per page, max 100

3. **Query Optimization**
   - Repository uses `findMany()` with single query
   - Aggregate queries for analytics separated from list queries

4. **Future Optimizations**
   - Connection pooling (via Prisma)
   - Read replicas for analytics queries
   - Caching layer (Redis) for aggregates
   - Database sharding by country/department

## Testing Strategy

### Unit Tests
- Service methods with mocked repositories
- Business logic validation
- Error cases and edge cases

### Integration Tests
- API endpoints with real SQLite database
- End-to-end request/response flow
- Database constraints

### File Structure
```
tests/
├── unit/
│   └── services/
│       └── employee.service.test.ts
├── integration/
│   └── api/
│       └── employees.test.ts
```

## Error Handling

### Error Hierarchy
1. Validation errors (400) - Zod validation failures
2. Business logic errors (400/409) - Duplicate email, not found
3. Server errors (500) - Unexpected exceptions

### Logging
- Structured logging with Pino
- All errors logged with stack traces
- Request/response logging for debugging

## Future Architecture Improvements

1. **Authentication & Authorization**
   - Add JWT middleware
   - Role-based access control (RBAC)

2. **Caching**
   - Redis for salary analytics
   - Debounced aggregation queries

3. **Analytics Service**
   - Separate service for complex aggregations
   - Cached salary metrics

4. **Audit Logging**
   - Audit table for employee changes
   - Track who changed what and when

5. **Soft Deletes**
   - Add `deletedAt` field
   - Filter out deleted records by default

6. **Event System**
   - Domain events (EmployeeCreated, SalaryUpdated)
   - Event handlers for notifications, audit logs

## Dependencies

### Core
- `express` - Web framework
- `prisma` - ORM and database client
- `zod` - Schema validation
- `pino` - Structured logging

### Type Safety
- `typescript` - Type checking
- `@types/*` - Type definitions

### Development
- `vitest` - Unit testing
- `tsx` - TypeScript runner for development

## Environment Configuration

See `.env.example` for all configuration options. Key variables:
- `NODE_ENV` - Affects logging and error details
- `DATABASE_URL` - SQLite file location
- `PORT` - Server port (default 3000)
- `LOG_LEVEL` - Logging verbosity
- `CORS_ORIGIN` - Frontend URL for CORS
