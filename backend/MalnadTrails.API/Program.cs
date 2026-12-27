using MalnadTrails.Infrastructure;
using MalnadTrails.Application.Enquiries;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Diagnostics.HealthChecks;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
builder.Services.AddHealthChecks();
builder.Services.AddInfrastructure(builder.Configuration);
builder.Services.AddScoped<EnquiryService>();
builder.Services.AddCors(options => options.AddPolicy("Frontend", policy =>
    policy.WithOrigins(builder.Configuration.GetSection("Cors:AllowedOrigins").Get<string[]>() ?? [])
        .AllowAnyHeader()
        .AllowAnyMethod()));

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();

}

app.UseCors("Frontend");

app.MapPost("/api/enquiries", async (CreateEnquiry request, EnquiryService service, CancellationToken cancellationToken) =>
{
    var errors = EnquiryService.Validate(request);
    if (errors.Count > 0) return Results.ValidationProblem(errors);
    try
    {
        var reference = await service.CreateAsync(request, cancellationToken);
        return Results.Ok(new { reference });
    }
    catch (Exception ex) when (ex is Npgsql.NpgsqlException or DbUpdateException or InvalidOperationException)
    {
        return Results.Problem("Enquiries are temporarily unavailable. Please try again later.", statusCode: 503);
    }
})
.WithName("CreateEnquiry").WithTags("Enquiries");

app.MapGet("/health", async (HealthCheckService checks, CancellationToken cancellationToken) =>
{
    var report = await checks.CheckHealthAsync(cancellationToken);
    var statusCode = report.Status == HealthStatus.Healthy
        ? StatusCodes.Status200OK
        : StatusCodes.Status503ServiceUnavailable;
    return Results.Json(new { status = report.Status.ToString() }, statusCode: statusCode);
})
    .WithName("Health")
    .WithTags("Health")
    .Produces(StatusCodes.Status200OK)
    .Produces(StatusCodes.Status503ServiceUnavailable);
app.Run();

public partial class Program { }
