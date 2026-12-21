using BudgetCalculator.Server.Data.Records;
using BudgetCalculator.Server.Security;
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

        var user = JsonSerializer.Deserialize<UserInfo>(path);

        if(user is null)
            return new LoginResult(false);

        if(_passwordService.VerifyPassword(pass, user.PasswordHash, user.PasswordSalt) is false)
            return new LoginResult(false);

        return new LoginResult(true);
    }
}
