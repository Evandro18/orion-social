# Decorators Example - Node.js TypeScript Template

A Node.js TypeScript template with Fastify, functional approach, currying, and Supabase/PostgreSQL integration.

## Features

- ✅ TypeScript with strict mode
- ✅ Hot reload with nodemon
- ✅ Fastify web server
- ✅ Functional approach for CRUD routes
- ✅ Currying pattern for dependency injection
- ✅ Transaction context injection
- ✅ Supabase/PostgreSQL database integration
- ✅ Docker Compose setup
- ✅ Clean architecture with domain, data, and infrastructure layers

## Prerequisites

- Node.js (latest version)
- Docker and Docker Compose
- npm or yarn

## Project Structure

```
src/
├── domain/
│   ├── Entities/           # Domain entities (Post)
│   ├── UseCasesInterfaces/ # Use case interfaces
│   └── UseCasesImpl/       # Individual use case implementations
├── data/
│   ├── RepositoryInterfaces/ # Repository interfaces
│   └── DataTransformers/     # Data transformation layer
├── infra/
│   ├── Decorators/         # Currying functions for context injection
│   ├── Database/           # Database clients (PostgreSQL, Supabase)
│   ├── Repositories/       # Repository implementations
│   ├── TransactionContext.ts # Transaction management
│   └── WebServer/          # Fastify web server
└── main.ts                 # Application entry point
```

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Start Docker Compose (Supabase/PostgreSQL)

```bash
docker-compose up -d
```

This will start:
- PostgreSQL database on port `54322`
- Supabase Studio on port `54323` (optional, for database management)

### 3. Run Database Migrations

Connect to the database and run the migration:

```bash
# Using psql
psql -h localhost -p 54322 -U postgres -d postgres -f supabase/migrations/001_create_posts_table.sql

# Or using docker exec
docker exec -i decorators-example-db psql -U postgres -d postgres < supabase/migrations/001_create_posts_table.sql
```

### 4. Configure Environment Variables

Copy `.env.example` to `.env` (already done) and adjust if needed:

```bash
cp .env.example .env
```

### 5. Start Development Server

```bash
npm run dev
```

The server will start on `http://localhost:3000` by default.

## Development

Start the development server with hot reload:

```bash
npm run dev
```

## Build

Build the project:

```bash
npm run build
```

## Start Production

Start the production server:

```bash
npm start
```

## API Endpoints

### Posts CRUD

- `GET /posts` - Get all posts
- `GET /posts/:id` - Get post by id
- `POST /posts` - Create a new post
- `PUT /posts/:id` - Update a post
- `DELETE /posts/:id` - Delete a post

## Testing with REST Client

Use the `rest-client.http` file to test the API endpoints. If you're using VS Code, install the "REST Client" extension to run the requests directly from the file.

### Example Requests

**Create a post:**
```http
POST http://localhost:3000/posts
Content-Type: application/json

{
  "title": "My First Post",
  "content": "This is the content"
}
```

**Get all posts:**
```http
GET http://localhost:3000/posts
```

**Get post by id:**
```http
GET http://localhost:3000/posts/{id}
```

**Update a post:**
```http
PUT http://localhost:3000/posts/{id}
Content-Type: application/json

{
  "title": "Updated Title",
  "content": "Updated content"
}
```

**Delete a post:**
```http
DELETE http://localhost:3000/posts/{id}
```

## Architecture

### Currying Pattern

The `withContext` function uses currying to inject transaction context:

```typescript
// Repository function expects ctx as first param
export async function findAll(ctx: TransactionContext): Promise<Post[]> { ... }

// Use case factory uses currying to inject ctx
export function createGetAllPosts(transactionManager: TransactionManager) {
  return withContext(findAll, transactionManager); // Returns () => Promise<Post[]>
}
```

### Transaction Management

The `TransactionManager` provides transaction context with a `getTransaction` method that executes a function within a database transaction and commits it.

### Database

- Uses PostgreSQL via Supabase
- Connection pooling for better performance
- Automatic transaction management
- Migrations in `supabase/migrations/`

## Docker Commands

```bash
# Start services
docker-compose up -d

# Stop services
docker-compose down

# View logs
docker-compose logs -f

# Access database
docker exec -it decorators-example-db psql -U postgres -d postgres
```

## Environment Variables

- `DB_HOST` - Database host (default: localhost)
- `DB_PORT` - Database port (default: 54322)
- `DB_NAME` - Database name (default: postgres)
- `DB_USER` - Database user (default: postgres)
- `DB_PASSWORD` - Database password (default: postgres)
- `PORT` - Server port (default: 3000)

## Notes

- The database uses PostgreSQL with Supabase
- Transactions are automatically managed
- The transaction manager creates a context that wraps operations in database transactions
- All repository functions use the transaction context for data operations
