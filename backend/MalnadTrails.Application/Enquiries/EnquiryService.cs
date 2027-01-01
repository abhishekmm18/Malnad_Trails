using System.Text.RegularExpressions;
using MalnadTrails.Domain.Enquiries;

namespace MalnadTrails.Application.Enquiries;

public sealed record CreateEnquiry(string? Name, string? Phone, string? Experience,
    DateOnly? PreferredDate, int GroupSize, string? Vehicle, string? Notes);

public interface IEnquiryStore
{
    Task SaveAsync(AdventureEnquiry enquiry, CancellationToken cancellationToken);
}

public sealed class EnquiryService(IEnquiryStore store)
{
    private static readonly HashSet<string> Experiences =
        ["malnad-food", "gavi-betta", "hidden-peaks", "special-malnadtrails-package", "jeep-adventures", "scenic-viewpoints", "nature-escapes", "coffee-estate-trails", "own-4x4"];

    public static Dictionary<string, string[]> Validate(CreateEnquiry request)
    {
        var errors = new Dictionary<string, string[]>();
        if (string.IsNullOrWhiteSpace(request.Name) || request.Name.Trim().Length > 100)
            errors["name"] = ["Enter a name of up to 100 characters."];
        var phone = request.Phone?.Trim() ?? "";
        if (!Regex.IsMatch(phone, @"^\+?[0-9][0-9\s-]{8,18}[0-9]$") ||
            phone.Count(char.IsDigit) is < 10 or > 15)
            errors["phone"] = [string.IsNullOrWhiteSpace(phone) ? "Enter your phone number." : "Enter a valid phone number with 10 to 15 digits."];
        if (request.Experience is null || !Experiences.Contains(request.Experience))
            errors["experience"] = ["Select an available experience."];
        if (request.PreferredDate is null || request.PreferredDate < DateOnly.FromDateTime(DateTime.UtcNow.AddHours(5.5)))
            errors["preferredDate"] = ["Select today or a future date in India."];
        if (request.GroupSize is < 1 or > 100)
            errors["groupSize"] = ["Group size must be between 1 and 100."];
        if ((request.Vehicle?.Trim().Length ?? 0) > 100 ||
            (request.Experience == "own-4x4" && string.IsNullOrWhiteSpace(request.Vehicle)))
            errors["vehicle"] = ["Enter the vehicle make and model for a 4x4 enquiry, up to 100 characters."];
        if ((request.Notes?.Trim().Length ?? 0) > 500)
            errors["notes"] = ["Keep notes under 501 characters."];
        return errors;
    }

    public async Task<string> CreateAsync(CreateEnquiry request, CancellationToken cancellationToken)
    {
        if (Validate(request).Count != 0) throw new ArgumentException("Invalid enquiry.", nameof(request));
        var enquiry = new AdventureEnquiry(request.Name!.Trim(), request.Phone!.Trim(),
            request.Experience!, request.PreferredDate!.Value, request.GroupSize,
            Clean(request.Vehicle), Clean(request.Notes));
        await store.SaveAsync(enquiry, cancellationToken);
        return enquiry.Reference;
    }

    private static string? Clean(string? value) => string.IsNullOrWhiteSpace(value) ? null : value.Trim();
}
