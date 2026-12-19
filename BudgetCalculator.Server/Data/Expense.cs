namespace BudgetCalculator.Server.Data;

public class Expense : DataClass
{
    public string Name { get; set; } = string.Empty;
    public string Category { get; set; } = string.Empty;
    public float Amount { get; set; }
    public int MonthlyOccurrences { get; set; } = 1;
}
