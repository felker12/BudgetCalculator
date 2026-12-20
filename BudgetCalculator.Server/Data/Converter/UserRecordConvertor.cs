using BudgetCalculator.Server.Data.Records;

namespace BudgetCalculator.Server.Data.Converter
{
    public static class UserRecordConvertor
    {
        public static UserInfo Convert(UserRecord record)
        {
            return new(
                record.FirstName,
                record.LastName,
                record.Email,
                record.YearlyIncome
            )
            {
                Id = Guid.NewGuid()
            };
        }
    }
}
