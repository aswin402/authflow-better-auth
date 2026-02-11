# AuthFlow Better-Auth Backend

A robust and scalable authentication backend built with **Bun**, **Hono**, **Prisma**, and **Better-Auth**. This project implements a secure Email & Password authentication flow with session management and PostgreSQL persistence.

## 🚀 Tech Stack

- **Runtime**: [Bun](https://bun.sh) - Fast all-in-one JavaScript runtime.
- **Framework**: [Hono](https://hono.dev) - Ultrafast web framework for the Edges.
- **ORM**: [Prisma 7](https://www.prisma.io) - Next-generation Node.js and TypeScript ORM.
- **Authentication**: [Better-Auth](https://www.better-auth.com) - Comprehensive auth library for modern web apps.
- **Database**: [PostgreSQL](https://www.postgresql.org) - Powerful, open-source object-relational database.
- **Logging**: [Pino](https://getpino.io) - Super fast, low overhead Node.js logger.

## 📁 Project Structure & Code Overview

- **`src/server.ts`**: The entry point of the application. Initializes the Hono server and mounts the Better-Auth middleware.
- **`src/auth/better-auth.ts`**: Configuration for Better-Auth, including database adapters and authentication methods (Email/Password enabled).
- **`src/utils/prisma.ts`**: Database utility that initializes the Prisma Client using the `@prisma/adapter-pg` for optimal performance with PostgreSQL.
- **`prisma/schema.prisma`**: Defines the database models (`User`, `Account`, `Session`, `Verification`) strictly following the Better-Auth specification.
- **`prisma.config.ts`**: Prisma 7 configuration file managing the datasource connection via environment variables.

## 🛠️ Getting Started

### Prerequisites

- [Bun](https://bun.sh) installed.
- A running PostgreSQL instance.

### Installation

1. Clone the repository and navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   bun install
   ```

3. Configure environment variables in `.env`:
   ```env
   DATABASE_URL="postgresql://user:password@localhost:5432/db_name"
   BETTER_AUTH_SECRET="your_32_char_secret"
   BETTER_AUTH_URL="http://localhost:3000"
   ```

### Database Setup

Sync the database schema and generate the Prisma Client:

```bash
bunx prisma db push
bunx prisma generate
```

### Running the App

```bash
bun run dev
```

The server will be available at `http://localhost:3000`.

## 🔒 Key Implementation Details

During development, the following critical updates were made to ensure stability:
- **Schema Alignment**: Fixed `Invalid db[model].create()` errors by ensuring the `Account` and `Session` models included all mandatory fields (e.g., `token`, `accountId`, `providerId`) required by Better-Auth v1.x.
- **Prisma 7 Migration**: Updated the configuration to use `prisma.config.ts` as required by the latest Prisma versions, moving the connection URL out of the `.prisma` file.
- **Adapter Optimization**: Implemented the native PostgreSQL adapter for Prisma to handle database connections more efficiently within the Bun runtime.
