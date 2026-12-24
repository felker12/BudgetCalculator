namespace BudgetCalculator.Server.Data;

public class UserInfo : DataClass
{
    public string FirstName { get; set; } = string.Empty;
    public string LastName { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public byte[] PasswordHash { get; set; } = [];
    public byte[] PasswordSalt { get; set; } = [];
    public decimal YearlyIncome { get; set; } = 0;
    public List<Expense> Expenses { get; set; } = [];

    //public float TotalMonthlyExpenseAmount => Expenses.Sum(e => e.Amount * e.MonthlyOccurrences);
    //public float RemainingMonthlyIncome => YearlyIncome / 12 - TotalMonthlyExpenseAmount;
}
