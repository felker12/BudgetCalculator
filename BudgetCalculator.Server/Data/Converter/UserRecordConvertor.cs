using BudgetCalculator.Server.Data.Records;
using BudgetCalculator.Server.Security;

namespace BudgetCalculator.Server.Data.Converter
{
    public static class UserRecordConvertor
    {
        public static UserInfo Convert(UserRecord record, PasswordService ps)
        {
            byte[] salt = ps.CreateSalt();
            byte[] hash = ps.HashPassword(record.Password, salt);

            return new()
            {
                Id = Guid.NewGuid(),
                FirstName = record.FirstName, 
                LastName = record.LastName,
                Email = record.Email,
                PasswordHash = hash,
                PasswordSalt = salt,
                YearlyIncome = record.YearlyIncome,
            };
        }
    }
}
