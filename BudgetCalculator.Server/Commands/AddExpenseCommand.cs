using BudgetCalculator.Server.Data;

namespace BudgetCalculator.Server.Commands;

public class AddExpenseCommand
{
    public void AddExpense(UserInfo userInfo, Expense expense)
    {
        // Implementation for adding an expense
    }

    public void AddExpense(UserInfo userInfo, string name, string category, float amount, int monthlyOccurrences)
    {
        AddExpense(
            userInfo,
            new()
            {
                Name = name,
                Category = category,
                Amount = amount,
                MonthlyOccurrences = monthlyOccurrences
            }
        );
    }
}
