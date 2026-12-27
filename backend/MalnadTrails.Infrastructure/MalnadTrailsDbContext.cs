using MalnadTrails.Domain.Enquiries;
using Microsoft.EntityFrameworkCore;

namespace MalnadTrails.Infrastructure;

public sealed class MalnadTrailsDbContext(DbContextOptions<MalnadTrailsDbContext> options)
    : DbContext(options)
{
    public DbSet<AdventureEnquiry> Enquiries => Set<AdventureEnquiry>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        var enquiry = modelBuilder.Entity<AdventureEnquiry>();
        enquiry.ToTable("enquiries");
        enquiry.HasKey(x => x.Id);
        enquiry.Property(x => x.Reference).HasMaxLength(35).IsRequired();
        enquiry.HasIndex(x => x.Reference).IsUnique().HasDatabaseName("UX_enquiries_Reference");
        enquiry.Property(x => x.Name).HasMaxLength(100).IsRequired();
        enquiry.Property(x => x.Phone).HasMaxLength(25).IsRequired();
        enquiry.Property(x => x.Experience).HasMaxLength(40).IsRequired();
        enquiry.Property(x => x.Vehicle).HasMaxLength(100);
        enquiry.Property(x => x.Notes).HasMaxLength(500);
    }
}
