
namespace BudgetCalculator.Server;

public class Constants
{
    public class Configuration
    {
        public const string SaveRoot = "App_Data";
        public const string SaveFolder = "save";
        public const string UserLocation = "users";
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
