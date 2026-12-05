using backend.Data;
using backend.Models;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlite(builder.Configuration.GetConnectionString("DefaultConnection")));

builder.Services
    .AddIdentityApiEndpoints<ApplicationUser>(options =>
    {
        options.User.RequireUniqueEmail = true;
        options.Password.RequiredLength = 8;
    })
    .AddEntityFrameworkStores<AppDbContext>();

var app = builder.Build();


app.MapPost("/register", async (RegisterDto registerDto, UserManager<ApplicationUser> userManager) =>
{
    var user = new ApplicationUser
    {
        UserName = registerDto.username,
        Email = registerDto.email
    };

    var result = await userManager.CreateAsync(user, registerDto.password);

    if (!result.Succeeded)
    {
        return Results.BadRequest(result.Errors);
    }

    return Results.Ok();
});


app.MapPost("/login", async (LoginDto loginDto, SignInManager<ApplicationUser> signInManager) =>
{
    var result = await signInManager.PasswordSignInAsync(loginDto.username, loginDto.password, false, false);

    if (!result.Succeeded)
    {
        return Results.Unauthorized();
    }

    return Results.Ok();
});

app.Run();



public record RegisterDto(string username, string email, string password);
public record LoginDto(string username, string password);