namespace BudgetCalculator.Server.Data.Records
{
    public sealed record UserRecord
    {
        public string FirstName { get; set; } = string.Empty;
        public string LastName { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string Password { get; set; } = string.Empty;
        public decimal YearlyIncome { get; set; } = 0;
        public List<Expense> Expenses { get; set; } = [];
    }

    public sealed record UserExpenseInfo
    {
        public string FirstName { get; set; } = string.Empty;
        public string LastName { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public decimal YearlyIncome { get; set; } = 0;
        public List<Expense> Expenses { get; set; } = [];
        public decimal MonthlyIncome { get; set; } = 0;
        public decimal TotalMonthlyExpenses { get; set; } = 0;
        public decimal RemainingMonthlyIncome { get; set; } = 0;
    }
}
