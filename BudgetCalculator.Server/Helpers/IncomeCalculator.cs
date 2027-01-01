using BudgetCalculator.Server.Data;

namespace BudgetCalculator.Server.Helpers;

public static class IncomeCalculator
{
    public static decimal GetTotalExpenses(IEnumerable<Expense> expenses)
    {
        return expenses.Sum(s => s.Amount * s.MonthlyOccurrences);
    }

    public static Dictionary<string, decimal>
        GetTotalExpensesByCategory(IEnumerable<Expense> expenses, bool ignoreZeros = false)
    {
        IEnumerable<Expense> query = expenses;

        if (ignoreZeros)
        {
            query = query.Where(e => e.MonthlyOccurrences > 0 && e.Amount > 0);
        }

        return query
            .GroupBy(e => e.Category)
            .ToDictionary(
                g => g.Key,
                g => g.Sum(s => s.Amount * s.MonthlyOccurrences)
            );
    }
}
