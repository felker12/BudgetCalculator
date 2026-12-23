using BudgetCalculator.Server.Data;
using System.Text.Json;

namespace BudgetCalculator.Server.Commands;

public class UserCommands(IWebHostEnvironment env)
{
    private readonly IWebHostEnvironment _env = env;

    private string GetUserSavePathById(string userId)
    {
        string fileLocation =
        Path.Combine(
            _env.ContentRootPath,
            Constants.GetUserSaveLocation()
        );

        if (Directory.Exists(fileLocation) is false)
            Directory.CreateDirectory(fileLocation);

        string path =
            Path.Combine(
                fileLocation,
                userId + Constants.FileInfo.Json
            );

        return path;
    }

    public bool WriteUser(UserInfo data, string saveLocation)
    {
        // Convert object to JSON string
        string jsonString = JsonSerializer.Serialize(data, Constants.FileInfo.JsonSerializerOptions);

        //write the file
        File.WriteAllText(saveLocation, jsonString);

        return true;
    }

    public static void UpdateUser(Guid userID, UserInfo data)
    {

    }
}
