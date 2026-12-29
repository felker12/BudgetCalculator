using BudgetCalculator.Server.Data.Records;
using BudgetCalculator.Server.Helpers;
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

        public static UserExpenseInfo Convert(UserInfo info)
        {
            decimal monthlyIncome = info.YearlyIncome / 12;
            decimal totalMonthlyExpenses = IncomeCalculator.GetTotalExpenses(info.Expenses);
            decimal remainingMontlyIncome = monthlyIncome - totalMonthlyExpenses;

            return new()
            {
                FirstName = info.FirstName,
                LastName = info.LastName,
                Email = info.Email,
                YearlyIncome = info.YearlyIncome,
                Expenses = info.Expenses,
                MonthlyIncome = monthlyIncome,
                TotalMonthlyExpenses = totalMonthlyExpenses,
                RemainingMonthlyIncome = remainingMontlyIncome,
            };
        }

        public static UserExpenseInfo Convert(UserRecord info)
        {
            decimal monthlyIncome = info.YearlyIncome / 12;
            decimal totalMonthlyExpenses = IncomeCalculator.GetTotalExpenses(info.Expenses);
            decimal remainingMontlyIncome = monthlyIncome - totalMonthlyExpenses;

            return new()
            {
                FirstName = info.FirstName,
                LastName = info.LastName,
                Email = info.Email,
                YearlyIncome = info.YearlyIncome,
                Expenses = info.Expenses,
                MonthlyIncome = monthlyIncome,
                TotalMonthlyExpenses = totalMonthlyExpenses,
                RemainingMonthlyIncome = remainingMontlyIncome,
            };
        }
    }
}
