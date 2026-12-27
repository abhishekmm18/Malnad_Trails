# Adventure enquiries

The enquiry form sends a request to `POST /api/enquiries`. The API validates the request and saves it to PostgreSQL. A successful response contains a reference number. An enquiry does not reserve a trip.

## Local setup

Install the .NET 10 SDK, Node.js and PostgreSQL. Create an empty PostgreSQL database and configure its connection string using .NET user secrets from the repository root.

```powershell
dotnet user-secrets set "ConnectionStrings:DefaultConnection" "Host=localhost;Port=5432;Database=malnadtrails;Username=YOUR_USER;Password=YOUR_PASSWORD" --project backend/MalnadTrails.API
dotnet tool install --global dotnet-ef --version 10.0.4
dotnet ef database update --project backend/MalnadTrails.Infrastructure --startup-project backend/MalnadTrails.API
dotnet run --project backend/MalnadTrails.API --launch-profile http
```

If dotnet-ef is already installed, use `dotnet tool update --global dotnet-ef --version 10.0.4`. Keep your password in user secrets or the `ConnectionStrings__DefaultConnection` environment variable.

In a second terminal run

```powershell
cd frontend
npm.cmd ci
npm.cmd start
```

Open http://localhost:4200/enquiry. The development API listens on http://localhost:5080. Configure `Cors:AllowedOrigins` for any other development origin. Configure the frontend API URL for your deployment.

The endpoint stores name, phone, experience, preferred date, group size, optional vehicle and notes. For Bring Your Own 4x4, the vehicle is required. The server checks all inputs and uses the current date in India. If the database is unavailable, the form offers a retry.

Before public deployment, configure HTTPS, appropriate access controls for stored personal data, request rate limits and a retention policy. No booking, payment or notification is triggered.

New enquiries use an MT- prefix followed by 10 random characters. Existing rows receive a reference based on their ID when applying the ShortEnquiryReferences migration. Run the database update command again after pulling this change, then restart the API.

## Validation

From the repository root, run the frontend checks in PowerShell

```powershell
cd frontend
npm.cmd test -- --watch=false
npm.cmd run build
cd ..
```

Run the backend checks

```powershell
dotnet test backend/MalnadTrails.sln --configuration Release
dotnet build backend/MalnadTrails.sln --configuration Release
```

The API tests use an in-memory test store and do not require PostgreSQL. To verify persistence locally, configure PostgreSQL as above, apply migrations and submit an enquiry. The health endpoint checks application health and does not test the database connection.
