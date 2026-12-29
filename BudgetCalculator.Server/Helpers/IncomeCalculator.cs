using BudgetCalculator.Server.Data;

namespace BudgetCalculator.Server.Helpers;

public static class IncomeCalculator
{
    public static decimal GetTotalExpenses(List<Expense> expenses)
    {
        return expenses.Sum(e => e.Amount * e.MonthlyOccurrences);
    }
}
