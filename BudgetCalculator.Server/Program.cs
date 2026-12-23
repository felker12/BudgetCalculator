using BudgetCalculator.Server;
using BudgetCalculator.Server.Commands;
using BudgetCalculator.Server.Data;
using BudgetCalculator.Server.Data.Converter;
using BudgetCalculator.Server.Data.Records;
using BudgetCalculator.Server.Security;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Authorization;
using Microsoft.IdentityModel.Tokens;
using System.Diagnostics;
using System.Security.Claims;
using System.Text;

var builder = WebApplication.CreateBuilder(args);

// Add service defaults & Aspire client integrations.
builder.AddServiceDefaults();

// Add services to the container.
builder.Services.AddProblemDetails();
//builder.Services.AddOutputCache();

// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();

//Configure JWT authentication
var jwtKey = builder.Configuration["Jwt:Key"];
var key = Encoding.UTF8.GetBytes(jwtKey!);

//Set up authentication with JWT Bearer tokens
builder.Services.AddAuthentication(options =>
{
    options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
    options.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
})
.AddJwtBearer(options =>
{
    options.TokenValidationParameters = new TokenValidationParameters
    {
        ValidateIssuer = true,
        ValidateAudience = true,
        ValidateIssuerSigningKey = true,
        ValidateLifetime = true,

        ValidIssuer = builder.Configuration["Jwt:Issuer"],
        ValidAudience = builder.Configuration["Jwt:Audience"],
        IssuerSigningKey = new SymmetricSecurityKey(key)
    };
});

//Add authorization services
builder.Services.AddAuthorization();

builder.Services.AddScoped<PasswordService>();
builder.Services.AddScoped<JwtService>();
builder.Services.AddScoped<EmployeeRespository>();
builder.Services.AddScoped<UserCommands>();

var app = builder.Build();

// Configure the HTTP request pipeline.
app.UseExceptionHandler();

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

//app.UseOutputCache();

//Enable authentication and authorization middleware
app.UseAuthentication();
app.UseAuthorization();

var api = app.MapGroup("/api");

api.MapPost("add-user", async (UserRecord data, IWebHostEnvironment env, PasswordService ps, UserCommands commands) =>
{
    var user = UserRecordConvertor.Convert(data, ps);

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

    var success = commands.WriteUser(user, path);

    return Results.Ok(true);
})
.WithName("AddUser");

api.MapGet("get-user", [Authorize] (
    ClaimsPrincipal user,
    EmployeeRespository repo) =>
{
    var userIdClaim = user.FindFirstValue(
        ClaimTypes.NameIdentifier
    );

    if (!Guid.TryParse(userIdClaim, out var userId))
        return Results.Unauthorized();

    var record = repo.GetUserRecord(userId);

    if (record is null)
        return Results.NotFound();

    return Results.Ok(new
    {
        Id = userId,
        record.FirstName,
        record.LastName,
        record.Email,
        record.YearlyIncome,
        record.Expenses
    });
})
.WithName("GetUser");

api.MapPost("add-expense", [Authorize] async (
    ClaimsPrincipal user,
    EmployeeRespository repo,
    IWebHostEnvironment env,
    Expense expense) =>
{
    Console.WriteLine("add expense endpoint reached");

    var userIdClaim = user.FindFirstValue(
        ClaimTypes.NameIdentifier
    );

    if (!Guid.TryParse(userIdClaim, out var userId))
        return Results.Unauthorized();


    Console.WriteLine($"Name: {expense.Name}");
    Console.WriteLine($"Category: {expense.Category}");
    Console.WriteLine($"Amount: {expense.Amount}");
    Console.WriteLine($"Occurrences: {expense.MonthlyOccurrences}");


    return Results.Ok();
})
.WithName("AddExpense");

api.MapGet("get-expenses", [Authorize] async (Guid userID) =>
{

})
.WithName("GetExpenses");

api.MapPost("check-login", (LoginRequest data, EmployeeRespository repo, JwtService jwtService, IWebHostEnvironment env) =>
{
    if (string.IsNullOrEmpty(data.Password))
        return Results.BadRequest("Invalid input data.");

    Guid? id = repo.GetIdByEmail(data.Email);

    if (id is not Guid userId)
        return Results.BadRequest("Invalid input data.");

    //Check login credentials against the database
    LoginResult loginResult = 
        repo.CheckLogin(userId, data.Password);

    if (!loginResult.Success)
        return Results.Json(new { success = false, message = "Invalid ID or Password" }, statusCode: 401);

    var token = jwtService.GenerateToken(userId);

    return Results.Ok(new
    {
        success = true,
        token,
        id,
    });
})
.WithName("CheckLogin");

app.MapDefaultEndpoints();

app.UseFileServer();

app.Run();
