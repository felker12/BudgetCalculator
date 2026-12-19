namespace BudgetCalculator.Server.Helpers;

public enum IncomeType
{
    Hourly,
    Weekly,
    BiWeekly,
    Monthly,
    Yearly
}

public class IncomeCalculator
{
    public static float CalculateIncome(float incomeAmount, IncomeType incomeType)
    {
        return incomeType switch
        {
            IncomeType.Hourly => incomeAmount * 40 * 52,// Assuming 40 hours/week and 52 weeks/year
            IncomeType.Weekly => incomeAmount * 52,// Assuming 52 weeks/year
            IncomeType.BiWeekly => incomeAmount * 26,// Assuming 26 bi-weekly periods/year
            IncomeType.Monthly => incomeAmount * 12,// Assuming 12 months/year
            IncomeType.Yearly => incomeAmount,
            _ => throw new ArgumentException("Invalid income type"),
        };
    }
}
