# Salary Management System - Backend

Backend API for the Salary Management System built with Node.js, TypeScript, Express, and Prisma ORM.

## Architecture

The backend follows a clean, layered architecture:

- **Controllers**: Handle HTTP requests and responses
- **Services**: Contain business logic and validation
- **Repositories**: Handle database operations via Prisma ORM
- **DTOs**: Data transfer objects with Zod validation
- **Middleware**: Cross-cutting concerns (error handling, logging)
- **Utils**: Shared utilities (logger, Prisma client, config)

## Project Structure

```
src/
├── app.ts                 # Express app setup
├── index.ts              # Server entry point
├── config/               # Configuration management
├── controllers/          # Request/response handlers
├── services/             # Business logic
├── repositories/         # Database access layer
├── dtos/                 # Data validation schemas
├── middleware/           # Express middleware
├── routes/               # API route definitions
├── utils/                # Shared utilities
└── constants/            # Application constants

db/
├── migrations/           # Prisma migrations
└── seed.ts              # Database seeding script

tests/
├── unit/                 # Unit tests
└── integration/          # Integration tests
```

## Setup

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
npm install
```

### Environment Setup

Copy `.env.example` to `.env.development`:

```bash
cp .env.example .env.development
```

### Database Setup

Initialize the database and run migrations:

```bash
npm run migrate:dev
```

Seed the database with sample data:

```bash
npm run db:seed
```

### Running Locally

Start the development server:

```bash
npm run dev
```

The API will be available at `http://localhost:3000`

## API Endpoints

### Employees

- `GET /api/employees` - List employees (with pagination, filtering, sorting)
- `POST /api/employees` - Create employee
- `GET /api/employees/:id` - Get employee by ID
- `PUT /api/employees/:id` - Update employee
- `DELETE /api/employees/:id` - Delete employee

## Testing

Run unit tests:

```bash
npm run test
```

Run tests with coverage:

```bash
npm run test:coverage
```

## Building

Build TypeScript to JavaScript:

```bash
npm build
```

Start production server:

```bash
npm start
```

## Code Quality

### Linting

```bash
npm run lint
```

### Formatting

```bash
npm run format
```

## Environment Variables

See `.env.example` for all available configuration options.

Key variables:
- `NODE_ENV` - Environment (development, production)
- `PORT` - Server port (default: 3000)
- `DATABASE_URL` - Database connection string
- `CORS_ORIGIN` - Frontend URL for CORS
- `LOG_LEVEL` - Logging level (debug, info, warn, error)

## Technology Stack

- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js
- **Database**: SQLite with Prisma ORM
- **Validation**: Zod
- **Logging**: Pino
- **Testing**: Vitest, Supertest
- **Code Quality**: ESLint, Prettier
