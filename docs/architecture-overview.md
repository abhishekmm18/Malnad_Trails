# Architecture overview

## Frontend

The Angular application uses standalone components and a root router outlet. Routes are empty until features are introduced. The application configuration provides the router and HTTP client. Reactive Forms is available through Angular Forms and can be imported by future standalone components.

`core/` is reserved for application-wide infrastructure, `shared/` for reusable UI and utilities, and `features/` for feature-specific code. Empty directories are retained with .gitkeep files. Tailwind CSS is processed by PostCSS and Angular Material's Azure Blue prebuilt theme is loaded globally. Material components can be imported directly into standalone components as needed.

Development and production environment files provide public configuration. Never place secrets in frontend files because they are included in browser bundles.

## Backend

- **API** hosts HTTP endpoints, configures dependency injection, development Swagger, CORS, and liveness.
- **Application** is the future home of application use cases and interfaces. It references Domain.
- **Domain** holds future business rules and models and has no project dependencies.
- **Infrastructure** owns external integrations and EF Core configuration. It references Application and registers the PostgreSQL DbContext when configured.

API references Application and Infrastructure. The empty DbContext has no entities or migrations. The health check reports process liveness and does not test database connectivity. No business endpoints or authentication are implemented.

Configuration uses standard ASP.NET Core providers, including appsettings files, development user secrets, and environment variables. Development CORS permits the Angular dev server origin. Swagger UI is enabled only in Development.
