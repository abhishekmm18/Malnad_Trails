using System.Security.Cryptography;

namespace MalnadTrails.Domain.Enquiries;

public sealed class AdventureEnquiry
{
    private const string ReferenceAlphabet = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
    private AdventureEnquiry() { }

    public AdventureEnquiry(string name, string phone, string experience, DateOnly preferredDate,
        int groupSize, string? vehicle, string? notes)
    {
        Id = Guid.NewGuid();
        Reference = CreateReference();
        Name = name;
        Phone = phone;
        Experience = experience;
        PreferredDate = preferredDate;
        GroupSize = groupSize;
        Vehicle = vehicle;
        Notes = notes;
        CreatedAt = DateTimeOffset.UtcNow;
    }

    public Guid Id { get; private set; }
    public string Reference { get; private set; } = "";
    public string Name { get; private set; } = "";
    public string Phone { get; private set; } = "";
    public string Experience { get; private set; } = "";
    public DateOnly PreferredDate { get; private set; }
    public int GroupSize { get; private set; }
    public string? Vehicle { get; private set; }
    public string? Notes { get; private set; }
    public DateTimeOffset CreatedAt { get; private set; }

    public void RegenerateReference() => Reference = CreateReference();

    private static string CreateReference()
    {
        var suffix = new char[10];
        for (var i = 0; i < suffix.Length; i++)
            suffix[i] = ReferenceAlphabet[RandomNumberGenerator.GetInt32(ReferenceAlphabet.Length)];
        return "MT-" + new string(suffix);
    }
}
