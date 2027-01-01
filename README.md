# MalnadOfftrail

MalnadOfftrail is the development foundation for an adventure tourism and jeep safari booking platform in the Malnad and Sakleshpur regions of Karnataka, India.

## Stack

- Angular 22, TypeScript, standalone components, Router, Reactive Forms, HTTP Client, Angular Material, and Tailwind CSS
- ASP.NET Core 10 LTS, C#, EF Core, PostgreSQL, Swagger/OpenAPI, and dependency injection

## Repository

```text
MalnadTrails/
├── frontend/                 Angular application
├── backend/
│   ├── MalnadTrails.sln
│   ├── MalnadTrails.API/
│   ├── MalnadTrails.Application/
│   ├── MalnadTrails.Domain/
│   └── MalnadTrails.Infrastructure/
├── docs/
├── .vscode/
├── .editorconfig
├── .gitignore
├── global.json
└── README.md
```

## Prerequisites

Install Node.js 22.22.3 or later in the Node 22 line with npm, the .NET 10 SDK, and Git. PostgreSQL is optional for the current foundation. See [development environment](docs/development-environment.md) for details.

## Run locally

From the repository root, start the frontend

```sh
cd frontend
npm ci
npm start
```

Open http://localhost:4200. In a second terminal, from the repository root, start the API

```sh
dotnet restore backend/MalnadTrails.sln
dotnet run --project backend/MalnadTrails.API --launch-profile http
```

Open http://localhost:5080/health or http://localhost:5080/swagger. The frontend has an empty router outlet and the API exposes only a liveness endpoint.

## Documentation

- [Project setup](docs/project-setup.md)
- [Development environment](docs/development-environment.md)
- [Architecture overview](docs/architecture-overview.md)
- [Git workflow](docs/git-workflow.md)

Database credentials belong in .NET user secrets or environment variables. See the setup guide for configuration. No booking, authentication, payment, or business features are implemented.
