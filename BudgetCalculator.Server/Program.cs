using BudgetCalculator.Server;
using BudgetCalculator.Server.Commands;
using BudgetCalculator.Server.Data.Converter;
using BudgetCalculator.Server.Data.Records;

var builder = WebApplication.CreateBuilder(args);

// Add service defaults & Aspire client integrations.
builder.AddServiceDefaults();

// Add services to the container.
builder.Services.AddProblemDetails();

// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();

var app = builder.Build();

// Configure the HTTP request pipeline.
app.UseExceptionHandler();

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

var api = app.MapGroup("/api");

api.MapPost("add-user", async (UserRecord data, IWebHostEnvironment env) =>
{
    var user = UserRecordConvertor.Convert(data);

    string fileLocation =
        Path.Combine(
            env.ContentRootPath,
            Constants.GetUserSaveLocation()
        );

    if(Directory.Exists(fileLocation) is false)
    {
        Directory.CreateDirectory(fileLocation);
    }

    string path =
        Path.Combine(
            fileLocation,
            user.Id.ToString() + Constants.FileInfo.Json
        );

    AddUser.Create(user, path);
})
.WithName("AddUser");

api.MapPost("add-expense", async (Guid userId) =>
{

})
.WithName("AddExpense");

app.MapDefaultEndpoints();

app.UseFileServer();

app.Run();
