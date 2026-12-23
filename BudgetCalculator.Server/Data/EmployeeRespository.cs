using BudgetCalculator.Server.Data.Records;
using BudgetCalculator.Server.Security;
using System.Diagnostics;
using System.Text.Json;

namespace BudgetCalculator.Server.Data;

public class EmployeeRespository(PasswordService ps, IWebHostEnvironment env)
{
    private readonly PasswordService _passwordService = ps;

    public LoginResult CheckLogin(Guid id, string pass)
    {
        if (string.IsNullOrEmpty(pass))
            return new LoginResult(false);

        string fileLocation =
             Path.Combine(
                 env.ContentRootPath,
                 Constants.GetUserSaveLocation()
             );

        if (Directory.Exists(fileLocation) is false)
            return new LoginResult(false);

        string path =
            Path.Combine(
                fileLocation,
                id.ToString() + Constants.FileInfo.Json
            );

        var user = JsonSerializer.Deserialize<UserInfo>(
            File.ReadAllText(path),
            Constants.FileInfo.JsonDeserializerOptions);

        if(user is null)
            return new LoginResult(false);

        if(_passwordService.VerifyPassword(pass, user.PasswordHash, user.PasswordSalt) is false)
            return new LoginResult(false);

        return new LoginResult(true);
    }

    public Guid? GetIdByEmail(string email)
    {
        UserInfo? user;
        Guid? id = null;

        string fileLocation =
        Path.Combine(
            env.ContentRootPath,
            Constants.GetUserSaveLocation()
        );

        if (Directory.Exists(fileLocation) is false)
        {
            return id;
        }

        foreach (string filePath in Directory.EnumerateFiles(fileLocation))
        {
            user = JsonSerializer.Deserialize<UserInfo>(
                File.ReadAllText(filePath),
                Constants.FileInfo.JsonDeserializerOptions);

            if (user is null){
                continue;
            }

            if (string.Equals(
                user.Email,
                email,
                StringComparison.OrdinalIgnoreCase)
            )
            {
                id = user.Id;
                break;
            }
        }

        return id;
    }

    public UserRecord? GetUserRecord(Guid userId)
    {
        string path = Path.Combine(
            env.ContentRootPath,
            Constants.GetUserSaveLocation(),
            userId.ToString() + Constants.FileInfo.Json
        );

        if (!File.Exists(path))
            return null;

        return JsonSerializer.Deserialize<UserRecord>(
            File.ReadAllText(path),
            Constants.FileInfo.JsonDeserializerOptions
        );
    }
}
