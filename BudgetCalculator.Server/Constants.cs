namespace BudgetCalculator.Server;

public class Constants
{
    public class Configuration
    {
        public const string SaveRoot = "wwwroot";
        public const string SaveFolder = "save";
    }

    public class FileExtensions
    {
        public const string Json = ".json";
    }

    public string GetSaveFolderPath()
    {
        return Path.Combine(Configuration.SaveRoot, Configuration.SaveFolder);
    }
}
