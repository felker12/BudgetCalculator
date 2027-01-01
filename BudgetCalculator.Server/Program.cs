using BudgetCalculator.Server;
using BudgetCalculator.Server.Commands;
using BudgetCalculator.Server.Data;
using BudgetCalculator.Server.Data.Converter;
using BudgetCalculator.Server.Data.Records;
using BudgetCalculator.Server.Helpers;
using BudgetCalculator.Server.Queries;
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
builder.Services.AddScoped<LoginService>();
builder.Services.AddScoped<UserQueries>();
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

api.MapPost("add-user", async (
    UserRecord data, 
    PasswordService ps, 
    UserCommands commands) =>
{
    var user = UserRecordConvertor.Convert(data, ps);

    var success = commands.WriteUser(user);

    return Results.Ok(true);
})
.WithName("AddUser");

api.MapGet("get-user", [Authorize] (
    ClaimsPrincipal user,
    UserQueries queries) =>
{
    var userIdClaim = user.FindFirstValue(
        ClaimTypes.NameIdentifier
    );

    if (!Guid.TryParse(userIdClaim, out var userId))
        return Results.Unauthorized();

    var record = queries.GetByID<UserRecord>(userId);

    if (record is null)
        return Results.NotFound();

    var userExpenseInfo = UserRecordConvertor.Convert(record);

    return Results.Ok(userExpenseInfo);
})
.WithName("GetUser");

api.MapPost("add-expense", [Authorize] async (
    ClaimsPrincipal user,
    UserCommands commands,
    Expense expense) =>
{
    var userIdClaim = user.FindFirstValue(
        ClaimTypes.NameIdentifier
    );

    if (!Guid.TryParse(userIdClaim, out var userId))
        return Results.Unauthorized();

    commands.AddUserExpense(userId, expense);

    return Results.Ok();
})
.WithName("AddExpense");

api.MapPost("remove-expense", [Authorize] async (
    ClaimsPrincipal user,
    UserCommands commands,
    Expense expense) =>
{
    var userIdClaim = user.FindFirstValue(
        ClaimTypes.NameIdentifier
    );

    if (!Guid.TryParse(userIdClaim, out var userId))
        return Results.Unauthorized();

    commands.RemoveUserExpense(userId, expense.Id);

    return Results.Ok();
})
.WithName("RemoveExpense");

api.MapGet("get-user-expenses-by-category", [Authorize] (
    ClaimsPrincipal user,
    UserQueries queries) =>
{
    var userIdClaim = user.FindFirstValue(
        ClaimTypes.NameIdentifier
    );

    if (!Guid.TryParse(userIdClaim, out var userId))
        return Results.Unauthorized();

    var record = queries.GetByID<UserInfo>(userId);

    if (record is null)
        return Results.NotFound();

    var categoryTotals = IncomeCalculator.GetTotalExpensesByCategory(record.Expenses);

    return Results.Ok(categoryTotals.Select(category =>
        new CategoryTotal(category.Key, category.Value)
    ));
})
.WithName("GetUserExpensesByCategory");

api.MapPost("check-login", (
    LoginRequest data, 
    LoginService login, 
    JwtService jwtService,
    UserQueries queries,
    IWebHostEnvironment env) =>
{
    if (string.IsNullOrEmpty(data.Password))
        return Results.BadRequest("Invalid input data.");

    Guid? id = queries.GetIdByEmail(data.Email);

    if (id is not Guid userId)
        return Results.BadRequest("Invalid input data.");

    //Check login credentials against the database
    LoginResult loginResult = 
        login.CheckLogin(userId, data.Password);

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

public record CategoryTotal(string Name, decimal Value);
