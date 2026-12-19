using static BudgetCalculator.Server.Constants;

namespace BudgetCalculator.Server.Helpers;

public class SaveConfiguration
{
    public string GetSaveFolderPath = Path.Combine(Configuration.SaveRoot, Configuration.SaveFolder);
}
