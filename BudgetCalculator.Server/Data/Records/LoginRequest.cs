using System.Text.Json.Serialization;

namespace BudgetCalculator.Server.Data.Records;

public sealed record LoginRequest(
    [property: JsonPropertyName("email")] string Email,
    [property: JsonPropertyName("password")] string Password
);
