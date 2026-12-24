using BudgetCalculator.Server.Data;
using BudgetCalculator.Server.Data.Shared;
using BudgetCalculator.Server.Queries;

namespace BudgetCalculator.Server.Commands;

public class UserCommands(UserQueries queries)
{
    public bool WriteUser(UserInfo data)
    {
        JsonSerialization.Serialize(queries.GetUserSavePathById(data.Id), data);

        return true;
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


        //TODO

        return true;
    }
}
