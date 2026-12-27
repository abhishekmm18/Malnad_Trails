# Project setup

Run commands from the repository root unless a directory change is shown.

## Frontend

```sh
cd frontend
npm ci
npm start
```

Open http://localhost:4200. The shell contains only a router outlet. Use `npm run build` for a production build and `npm test -- --watch=false` for unit tests.

## Backend

From the root in a second terminal

```sh
dotnet restore backend/MalnadTrails.sln
dotnet run --project backend/MalnadTrails.API --launch-profile http
```

Open http://localhost:5080/health for liveness or http://localhost:5080/swagger for the development API explorer. The launch profile sets the Development environment.

## PostgreSQL

No database is required for the initial health check. To configure PostgreSQL when database work begins, set the connection string in the API project's user secrets

```sh
dotnet user-secrets set "ConnectionStrings:DefaultConnection" "Host=localhost;Database=malnadtrails;Username=YOUR_USER;Password=YOUR_PASSWORD" --project backend/MalnadTrails.API
```

Replace placeholders locally. Do not commit credentials or paste them into shared logs. For deployed environments use the environment variable `ConnectionStrings__DefaultConnection` through your secret manager. The DbContext is registered only when a connection string is configured.

The frontend development environment points to `http://localhost:5080/api`. Production uses the relative `/api` placeholder. Configure the production reverse proxy or update the environment file before deployment. The health endpoint is at `/health`.

## Validation

```sh
dotnet build backend/MalnadTrails.sln
cd frontend
npm run build
npm test -- --watch=false
```
