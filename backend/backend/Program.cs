using backend.Data;
using backend.Models;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);


builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlite(builder.Configuration.GetConnectionString("DefaultConnection")));

var app = builder.Build();

app.MapGet("/", () => "Hello World!");

app.MapPost("/register", async (RegisterDto registerDto, AppDbContext dbContext) =>
{
    var user = new User
    {
        Username = registerDto.username,
        Email = registerDto.email,
        Password = registerDto.password
    };

    dbContext.Users.Add(user);
    await dbContext.SaveChangesAsync();

    return Results.Created($"/users/{user.Id}", user);
});

app.MapPost("/login", async (LoginDto loginDto, AppDbContext dbContext) =>
{
    var user = await dbContext.Users
        .FirstOrDefaultAsync(u => u.Username == loginDto.username && u.Password == loginDto.password);

    if (user is null)
    {
        return Results.Unauthorized();
    }

    return Results.Ok(user);
});


app.Run();

public record RegisterDto(string username, string email, string password);
public record LoginDto(string username, string password);