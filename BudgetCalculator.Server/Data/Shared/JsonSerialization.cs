using System.Text.Json;

namespace BudgetCalculator.Server.Data.Shared;

public static class JsonSerialization
{
    private static readonly JsonSerializerOptions Options = new()
    {
        WriteIndented = true,
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        PropertyNameCaseInsensitive = true
    };

    public static void Serialize<T>(string path, T data)
    {
        string json = JsonSerializer.Serialize(data, Options);

        File.WriteAllText(path, json);
    }

    public static T? Deserialize<T>(string path) where T: class
    {
        return JsonSerializer.Deserialize<T>(
            File.ReadAllText(path),
            Options
        );
    }
}
