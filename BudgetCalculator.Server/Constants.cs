using System.Text.Json;

namespace BudgetCalculator.Server;

public class Constants
{
    public class Configuration
    {
        public const string SaveRoot = "wwwroot";
        public const string SaveFolder = "save";
        public const string UserLocation = "users";
    }

    public class FileInfo
    {
        public const string Json = ".json";

        public static readonly JsonSerializerOptions JsonSerializerOptions = new()
        {
            WriteIndented = true,                              // Pretty-prints with indentation
            PropertyNamingPolicy = JsonNamingPolicy.CamelCase, // Converts "Name" to "name"
            //IncludeFields = true                               // Includes public fields, not just properties
        };

        public static readonly JsonSerializerOptions JsonDeserializerOptions = new()
        {
            PropertyNameCaseInsensitive = true,
        };
    }

    public static string GetSaveFolderPath()
    {
        return Path.Combine(Configuration.SaveRoot, Configuration.SaveFolder);
    }

    public static string GetUserSaveLocation()
    {
        return Path.Combine(GetSaveFolderPath(), Configuration.UserLocation);
    }
}
