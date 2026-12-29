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

    public void UpdateUser(UserInfo data)
    {
        WriteUser(data);
    }

    public bool AddUserExpense(Guid userId, Expense expense)
    {
        string path = queries.GetUserSavePathById(userId);

        if (!File.Exists(path))
            return false;

        var user = JsonSerialization.Deserialize<UserInfo>(path);

        if (user is null)
            return false;

        user.Expenses.Add(expense);

        return WriteUser(user, path);
    }
}
