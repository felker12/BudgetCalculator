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
        string path = queries.GetUserSavePathById(userId);

        if (!File.Exists(path))
            return false;

        var user = JsonSerialization.Deserialize<UserInfo>(path);

        if (user is null)
            return false;

        expense.Id = Guid.NewGuid();

        user.Expenses.Add(expense);

        return WriteUser(user, path);
    }

    public bool RemoveUserExpense(Guid userId, Guid expenseId)
    {
        string path = queries.GetUserSavePathById(userId);

        if (!File.Exists(path))
            return false;

        var user = JsonSerialization.Deserialize<UserInfo>(path);

        if (user is null)
            return false;

        var expense = user.Expenses.FirstOrDefault(e => e.Id.Equals(expenseId));

        if (expense is null)
            return false;

        Console.WriteLine($"Expense Id: {expenseId}, users expense Id: {user}");

        user.Expenses.Remove(expense);

        WriteUser(user);

        return false;
    }
}
