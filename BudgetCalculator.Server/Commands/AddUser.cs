using BudgetCalculator.Server.Data;
using System.Text.Json;

namespace BudgetCalculator.Server.Commands;

public static class AddUser
{
    public static bool Create(UserInfo data, string saveLocation)
    {
        // Convert object to JSON string
        string jsonString = JsonSerializer.Serialize(data, Constants.FileInfo.JsonSerializerOptions);

        //write the file
        File.WriteAllText(saveLocation, jsonString);

        return true;
    }
}
