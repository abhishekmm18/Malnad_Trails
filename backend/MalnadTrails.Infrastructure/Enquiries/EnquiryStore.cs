using MalnadTrails.Application.Enquiries;
using MalnadTrails.Domain.Enquiries;
using Microsoft.EntityFrameworkCore;
using Npgsql;

namespace MalnadTrails.Infrastructure.Enquiries;

public sealed class EnquiryStore(MalnadTrailsDbContext db) : IEnquiryStore
{
    public async Task SaveAsync(AdventureEnquiry enquiry, CancellationToken cancellationToken)
    {
        for (var attempt = 0; ; attempt++)
        {
            db.Enquiries.Add(enquiry);
            try
            {
                await db.SaveChangesAsync(cancellationToken);
                return;
            }
            catch (DbUpdateException ex) when (attempt < 4 &&
                ex.InnerException is PostgresException { SqlState: PostgresErrorCodes.UniqueViolation,
                    ConstraintName: "UX_enquiries_Reference" })
            {
                db.Entry(enquiry).State = EntityState.Detached;
                enquiry.RegenerateReference();
            }
        }
    }
}
