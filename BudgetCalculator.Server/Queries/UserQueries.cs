using BudgetCalculator.Server.Data;
using BudgetCalculator.Server.Data.Records;
using BudgetCalculator.Server.Data.Shared;
using System.Text.Json;

namespace BudgetCalculator.Server.Queries;

public class UserQueries(IWebHostEnvironment env)
{
    public string GetUserSaveDirectory()
    {
        return Path.Combine(
            env.ContentRootPath,
            Constants.GetUserSaveLocation()
        );
    }

    public string GetUserSavePathById(Guid userId)
    {
        string fileLocation = GetUserSaveDirectory();

        if (Directory.Exists(fileLocation) is false)
            Directory.CreateDirectory(fileLocation);

        string path =
            Path.Combine(
                fileLocation,
                userId + ".json"
            );

        return path;
    }

    public T? GetByID<T>(Guid id) where T: class
    {
        string path = GetUserSavePathById(id);

        if (!File.Exists(path))
            return null;

        return JsonSerialization.Deserialize<T>(path);
    }

    public Guid? GetIdByEmail(string email)
    {
        string directory = GetUserSaveDirectory();

        if (!Directory.Exists(directory))
            return null;

        foreach (string path in Directory.EnumerateFiles(directory, "*.json"))
        {
            var user = JsonSerialization.Deserialize<UserInfo>(path);

            if (user is null)
                continue;

            if (string.Equals(
                user.Email,
                email,
                StringComparison.OrdinalIgnoreCase))
            {
                return user.Id;
            }
        }

        return null;
    }
}
