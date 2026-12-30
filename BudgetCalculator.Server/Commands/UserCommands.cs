using BudgetCalculator.Server.Data;
using BudgetCalculator.Server.Data.Shared;
using BudgetCalculator.Server.Queries;

namespace BudgetCalculator.Server.Commands;

public class UserCommands(UserQueries queries)
{
    public bool WriteUser(UserInfo data, string path)
    {
        JsonSerialization.Serialize(path, data);

        return true;
    }

    public bool WriteUser(UserInfo data)
    {
        return WriteUser(data, queries.GetUserSavePathById(data.Id));
    }

    public bool AddUserExpense(Guid userId, Expense expense)
    {
        var user = queries.GetByID<UserInfo>(userId);

        if (user is null)
            return false;

        expense.Id = Guid.NewGuid();
        user.Expenses.Add(expense);

        return WriteUser(user);
    }

    public bool RemoveUserExpense(Guid userId, Guid expenseId)
    {
        var user = queries.GetByID<UserInfo>(userId);

        if (user is null)
            return false;

        if (user.Expenses.RemoveAll(e => e.Id == expenseId) == 0)
            return false;

        return WriteUser(user);
    }
}
