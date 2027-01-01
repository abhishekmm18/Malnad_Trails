using MalnadTrails.Application.Enquiries;
using MalnadTrails.Domain.Enquiries;

namespace MalnadTrails.Application.Tests;

public sealed class EnquiryServiceTests
{
    private static CreateEnquiry ValidRequest => new(
        "Asha", "+91 9876543210", "gavi-betta", new DateOnly(2099, 1, 1), 7, null, null);

    [Fact]
    public void ValidRequestHasNoErrors()
    {
        Assert.Empty(EnquiryService.Validate(ValidRequest));
    }

    [Theory]
    [InlineData(null, "Enter your phone number.")]
    [InlineData("   ", "Enter your phone number.")]
    [InlineData("12345", "Enter a valid phone number with 10 to 15 digits.")]
    [InlineData("1234567890123456", "Enter a valid phone number with 10 to 15 digits.")]
    public void InvalidPhoneReturnsHelpfulMessage(string? phone, string message)
    {
        var errors = EnquiryService.Validate(ValidRequest with { Phone = phone });
        Assert.Equal(message, Assert.Single(errors["phone"]));
    }

    [Fact]
    public void HiddenPeaksIsAnAvailableExperience()
    {
        Assert.Empty(EnquiryService.Validate(ValidRequest with { Experience = "hidden-peaks" }));
    }

    [Fact]
    public void OwnVehicleRequiresVehicleDetails()
    {
        var request = ValidRequest with { Experience = "own-4x4" };
        Assert.Contains("vehicle", EnquiryService.Validate(request).Keys);
        Assert.Empty(EnquiryService.Validate(request with { Vehicle = "Mahindra Thar" }));
    }

    [Fact]
    public void RejectsInvalidDatesGroupSizesAndExperiences()
    {
        var errors = EnquiryService.Validate(ValidRequest with
        {
            PreferredDate = new DateOnly(2000, 1, 1),
            GroupSize = 0,
            Experience = "unknown"
        });
        Assert.Contains("preferredDate", errors.Keys);
        Assert.Contains("groupSize", errors.Keys);
        Assert.Contains("experience", errors.Keys);
    }

    [Fact]
    public async Task CreateReturnsTheReferenceSavedByTheStore()
    {
        var store = new RecordingStore();
        var reference = await new EnquiryService(store).CreateAsync(ValidRequest, CancellationToken.None);
        Assert.NotNull(store.Saved);
        Assert.Equal(store.Saved.Reference, reference);
        Assert.Matches("^MT-[23456789ABCDEFGHJKLMNPQRSTUVWXYZ]{10}$", reference);
    }

    [Fact]
    public async Task InvalidRequestIsNeverSaved()
    {
        var store = new RecordingStore();
        await Assert.ThrowsAsync<ArgumentException>(() =>
            new EnquiryService(store).CreateAsync(ValidRequest with { Phone = null }, CancellationToken.None));
        Assert.Null(store.Saved);
    }

    private sealed class RecordingStore : IEnquiryStore
    {
        public AdventureEnquiry? Saved { get; private set; }

        public Task SaveAsync(AdventureEnquiry enquiry, CancellationToken cancellationToken)
        {
            Saved = enquiry;
            return Task.CompletedTask;
        }
    }
}
