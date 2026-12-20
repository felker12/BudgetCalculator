using System.Text.Json.Serialization;

namespace BudgetCalculator.Server.Data.Records;

public sealed record LoginRequest(
    [property: JsonPropertyName("id")] Guid Id,
    [property: JsonPropertyName("password")] string Password
);
