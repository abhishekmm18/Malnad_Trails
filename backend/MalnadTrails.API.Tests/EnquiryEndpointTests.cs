using System.Net;
using System.Net.Http.Json;
using System.Text.Json;
using MalnadTrails.Application.Enquiries;
using MalnadTrails.Domain.Enquiries;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.AspNetCore.TestHost;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.DependencyInjection.Extensions;

namespace MalnadTrails.API.Tests;

public sealed class EnquiryEndpointTests
{
    private static object ValidRequest => new
    {
        name = "Asha",
        phone = "9876543210",
        experience = "gavi-betta",
        preferredDate = "2099-01-01",
        groupSize = 7,
        vehicle = "",
        notes = ""
    };

    [Fact]
    public async Task ValidEnquiryReturnsSavedReference()
    {
        var store = new TestStore();
        using var factory = new TestFactory(store);
        using var client = factory.CreateClient();
        using var response = await client.PostAsJsonAsync("/api/enquiries", ValidRequest);
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        var body = await response.Content.ReadFromJsonAsync<JsonElement>();
        Assert.NotNull(store.Saved);
        Assert.Equal(store.Saved.Reference, body.GetProperty("reference").GetString());
    }

    [Fact]
    public async Task InvalidEnquiryReturnsFieldErrorsWithoutSaving()
    {
        var store = new TestStore();
        using var factory = new TestFactory(store);
        using var client = factory.CreateClient();
        using var response = await client.PostAsJsonAsync("/api/enquiries", new
        {
            name = "Asha", phone = "", experience = "gavi-betta",
            preferredDate = "2099-01-01", groupSize = 2
        });
        Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
        var body = await response.Content.ReadFromJsonAsync<JsonElement>();
        Assert.Equal("Enter your phone number.", body.GetProperty("errors").GetProperty("phone")[0].GetString());
        Assert.Null(store.Saved);
    }

    [Fact]
    public async Task StorageFailureReturnsServiceUnavailable()
    {
        using var factory = new TestFactory(new TestStore { Fail = true });
        using var client = factory.CreateClient();
        using var response = await client.PostAsJsonAsync("/api/enquiries", ValidRequest);
        Assert.Equal(HttpStatusCode.ServiceUnavailable, response.StatusCode);
    }

    [Fact]
    public async Task HealthEndpointResponds()
    {
        using var factory = new TestFactory(new TestStore());
        using var client = factory.CreateClient();
        using var response = await client.GetAsync("/health");
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
    }

    private sealed class TestFactory(TestStore store) : WebApplicationFactory<Program>
    {
        protected override void ConfigureWebHost(IWebHostBuilder builder)
        {
            builder.ConfigureTestServices(services =>
            {
                services.RemoveAll<IEnquiryStore>();
                services.AddSingleton<IEnquiryStore>(store);
            });
        }
    }

    private sealed class TestStore : IEnquiryStore
    {
        public AdventureEnquiry? Saved { get; private set; }
        public bool Fail { get; init; }

        public Task SaveAsync(AdventureEnquiry enquiry, CancellationToken cancellationToken)
        {
            if (Fail) throw new InvalidOperationException("Storage unavailable.");
            Saved = enquiry;
            return Task.CompletedTask;
        }
    }
}
