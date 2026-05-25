# Salary Management System

A production-quality Salary Management System designed for HR managers to manage employees and gain salary insights at scale.

## Overview

This is a monorepo containing a full-stack application built with:
- **Backend**: Node.js + TypeScript, Express, SQLite, Prisma ORM
- **Frontend**: ReactJS + TypeScript (coming soon)
- **Architecture**: Clean, layered design for scalability and maintainability

The system is designed to efficiently handle 10,000+ employees with analytics, filtering, and advanced insights.

## Project Structure

```
salary-management-system/
├── apps/
│   ├── backend/          # Express API server
│   └── frontend/         # React application
├── packages/
│   └── shared/          # Shared utilities and types
├── artifacts/           # Architecture decisions and documentation
├── package.json         # Monorepo workspace configuration
└── README.md           # This file
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository and navigate to the project:

```bash
cd salary-management-system
```

2. Install all dependencies:

```bash
npm install
```

### Backend Setup

```bash
# Navigate to backend
cd apps/backend

# Copy environment file
cp .env.example .env.development

# Initialize database
npm run migrate:dev

# Seed with sample data (10k employees)
npm run db:seed

# Start development server
npm run dev
```

The backend will be available at `http://localhost:3000`

### Frontend Setup

```bash
# Coming soon
cd apps/frontend
npm install
npm run dev
```

The frontend will be available at `http://localhost:3001`

## Quick Start (Development)

From the project root:

```bash
# Start both backend and frontend
npm run dev

# Run tests
npm run test

# Build for production
npm run build
```

## API Documentation

### Employee Endpoints

Base URL: `http://localhost:3000/api`

#### List Employees
```bash
GET /employees?skip=0&take=10&country=USA&department=Engineering&sortBy=salary&sortOrder=asc&search=john
```

Query Parameters:
- `skip` - Number of records to skip (default: 0)
- `take` - Number of records to return (default: 10, max: 100)
- `search` - Search in firstName, lastName, email, jobTitle
- `country` - Filter by country
- `department` - Filter by department
- `sortBy` - Sort field (salary, firstName, jobTitle, joiningDate)
- `sortOrder` - asc or desc (default: asc)

#### Create Employee
```bash
POST /employees
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "jobTitle": "Software Engineer",
  "department": "Engineering",
  "country": "USA",
  "salary": 120000,
  "currency": "USD",
  "employmentType": "FULL_TIME",
  "joiningDate": "2024-01-01",
  "status": "ACTIVE"
}
```

#### Get Employee
```bash
GET /employees/{id}
```

#### Update Employee
```bash
PUT /employees/{id}
Content-Type: application/json

{
  "salary": 130000
}
```

#### Delete Employee
```bash
DELETE /employees/{id}
```

## Architecture Decisions

See [artifacts/architecture-backend.md](./artifacts/architecture-backend.md) for detailed architecture documentation.

### Key Design Principles

1. **Clean Layering**
   - Controllers → Services → Repositories → Database
   - Each layer has single responsibility

2. **Type Safety**
   - TypeScript strict mode enabled
   - Zod for runtime validation

3. **Scalability**
   - Indexed database queries
   - Pagination for large datasets
   - Prepared for caching and optimization

4. **Testing**
   - Unit tests for business logic
   - Integration tests for APIs
   - Test coverage reporting

5. **Code Quality**
   - ESLint for code standards
   - Prettier for formatting
   - Structured logging with Pino

## Database Schema

### Employee Table

| Column | Type | Description |
|--------|------|-------------|
| id | String (CUID) | Unique identifier |
| firstName | String | Employee first name |
| lastName | String | Employee last name |
| email | String | Unique email address |
| jobTitle | String | Job position |
| department | String | Department name |
| country | String | Country of work |
| salary | Decimal(12,2) | Annual salary |
| currency | String | Currency code (default: USD) |
| employmentType | String | FULL_TIME, PART_TIME, or CONTRACT |
| joiningDate | DateTime | Employee joining date |
| status | String | ACTIVE or INACTIVE |
| createdAt | DateTime | Record creation timestamp |
| updatedAt | DateTime | Last update timestamp |

### Indexes

Optimized for analytics and filtering:
- country - For country-wise salary analysis
- department - For departmental reports
- jobTitle - For job title aggregations
- status - Quick filtering by employee status
- joiningDate - Temporal queries and trends

## Features

### Current (MVP)

- ✅ Employee CRUD operations
- ✅ List with pagination, filtering, and sorting
- ✅ Email uniqueness validation
- ✅ Structured error handling
- ✅ Request/response validation with Zod
- ✅ Comprehensive logging

### Coming Soon

- 🚧 Salary Analytics Dashboard
- 🚧 Country-wise salary insights
- 🚧 Department-based analysis
- 🚧 Job title salary trends
- 🚧 Employee distribution metrics
- 🚧 Salary percentile analysis
- 🚧 Frontend UI
- 🚧 Authentication & Authorization
- 🚧 Advanced search and filtering

## Testing

### Run Backend Tests

```bash
cd apps/backend

# Unit tests
npm run test

# With coverage
npm run test:coverage

# Watch mode
npm run test -- --watch
```

### Test Structure

```
tests/
├── unit/
│   └── services/
│       └── employee.service.test.ts
└── integration/
    └── api/
        └── employees.test.ts
```

## Performance Considerations

### For 10,000+ Employees

1. **Pagination Required**
   - Default: 10 items per page
   - Maximum: 100 items per page
   - Prevents memory overhead

2. **Database Indexing**
   - Indexes on filtered columns
   - Optimized for common queries

3. **Query Optimization**
   - Single query for employee lists
   - Separate aggregation queries for analytics

### Future Optimizations

- Redis caching for salary aggregates
- Database connection pooling
- Query result caching
- Elasticsearch for full-text search
- Read replicas for analytics

## Deployment

### Backend Deployment

The backend can be deployed to:
- Render.com
- Railway.app
- Fly.io
- AWS EC2
- Heroku

### Environment Variables for Production

```
NODE_ENV=production
PORT=3000
DATABASE_URL=<production-database-url>
CORS_ORIGIN=<frontend-url>
LOG_LEVEL=info
```

### Database Migration in Production

```bash
npm run migrate:deploy
```

## Code Quality

### Linting

```bash
npm run backend:lint
```

### Code Formatting

```bash
cd apps/backend
npm run format
```

### TypeScript Strict Mode

All TypeScript files are compiled with strict mode enabled:
- No `any` types
- Strict null checks
- Strict property initialization

## Git Workflow

This project uses conventional commits:

```
feat: add employee search functionality
fix: correct salary calculation
refactor: extract analytics query layer
chore: update dependencies
test: add employee service tests
docs: update API documentation
perf: optimize employee list query
```

## Troubleshooting

### Database Issues

```bash
# Reset database (development only)
npm run db:reset

# Re-seed database
npm run db:seed
```

### Port Already in Use

Change PORT in `.env.development`:
```
PORT=3001
```

### Type Errors

```bash
# Check TypeScript
npm run backend:build

# Fix formatting
npm run format
```

## Contributing

1. Create a feature branch
2. Make changes with meaningful commits
3. Write/update tests
4. Ensure linting passes
5. Submit PR with description

## Documentation

- [Backend Architecture](./artifacts/architecture-backend.md)
- [API Documentation](./apps/backend/README.md)
- [Database Schema](./artifacts/architecture-backend.md#database-schema)

## License

MIT

## Support

For issues and questions:
1. Check existing issues
2. Review API documentation
3. Check architecture decisions in `/artifacts`
4. Create a new issue with detailed description

---

**Status**: MVP in Development
**Last Updated**: 2026-05-25
