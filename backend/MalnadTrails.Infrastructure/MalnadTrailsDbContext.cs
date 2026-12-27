using Microsoft.EntityFrameworkCore;

namespace MalnadTrails.Infrastructure;

public sealed class MalnadTrailsDbContext(DbContextOptions<MalnadTrailsDbContext> options)
    : DbContext(options);
