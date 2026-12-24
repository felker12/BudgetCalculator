using BudgetCalculator.Server.Data;
using BudgetCalculator.Server.Data.Records;
using BudgetCalculator.Server.Queries;

namespace BudgetCalculator.Server.Security;

public class LoginService(
    PasswordService passwordService,
    UserQueries queries)
{
    public LoginResult CheckLogin(Guid id, string pass)
    {
        if (string.IsNullOrEmpty(pass))
            return new LoginResult(false);

        var user = queries.GetByID<UserInfo>(id);

        if (user is null)
            return new LoginResult(false);

        return new LoginResult(
            passwordService.VerifyPassword(
                pass,
                user.PasswordHash,
                user.PasswordSalt
            )
        );
    }
}
