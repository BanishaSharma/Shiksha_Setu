# Week 1 : PostgreSQL Database Driver & Connection Pool Setup

# Database Driver Configuration

## Error:

CLI command failed during initial local database inspection and migration setup:

> psql : The term 'psql' is not recognized as the name of a cmdlet, function,
> script file, or operable program. Check the spelling of the name.

## Relevant Context

During environment setup, migration scripts initially attempted to invoke shell-level `psql` commands:

``` json
"scripts": {
  "migrate": "psql -U postgres -d shikshasetu -f src/db/schema.sql"
}
```

## Key Observation

PostgreSQL was installed in a custom directory (`D:\postgres\bin\`), which was absent from the system shell `PATH`. Relying on host shell binaries makes the software brittle and non-portable across different developer workstations and OS environments.

## Solution

Replaced shell CLI scripts with a self-contained Node.js connection pool using `pg` (node-postgres) and programmatic migration runners:

``` typescript
import { Pool } from 'pg';

export const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 5432,
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME || 'shikshasetu',
  max: 20,
  idleTimeoutMillis: 30000,
});
```

**Because**

The generic definition of database communication in containerized and cloud-ready applications is:

``` typescript
connection_pool = new Pool(configuration);
await connection_pool.query(sql, parameters);
```

The `pg` driver communicates directly with the PostgreSQL server over standard TCP wire protocol (port 5432), completely eliminating any reliance on host OS PATH environment variables or external command-line binaries.
