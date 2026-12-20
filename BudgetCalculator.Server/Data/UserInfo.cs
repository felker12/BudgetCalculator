namespace BudgetCalculator.Server.Data;

public class UserInfo : DataClass
{
    public string FirstName { get; set; } = string.Empty;
    public string LastName { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public float YearlyIncome { get; set; } = 0;
    public List<Expense> Expenses { get; set; } = [];

    //public float TotalMonthlyExpenseAmount => Expenses.Sum(e => e.Amount * e.MonthlyOccurrences);
    //public float RemainingMonthlyIncome => YearlyIncome / 12 - TotalMonthlyExpenseAmount;

    public UserInfo(string firstName, string lastName, string email, float totalIncome, List<Expense> expenses)
    {
        FirstName = firstName;
        LastName = lastName;
        Email = email;
        YearlyIncome = totalIncome;
        Expenses = expenses;
    }

    public UserInfo(string firstName, string lastName, string email, float totalIncome)
    {
        FirstName = firstName;
        LastName = lastName;
        Email = email;
        YearlyIncome = totalIncome;
    }

    public UserInfo() 
    { 

    }
}
