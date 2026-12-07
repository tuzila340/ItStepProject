using System.Security.Claims;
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

builder.Services.ConfigureApplicationCookie(options =>
{
    options.Cookie.SameSite = SameSiteMode.None;
    options.Cookie.SecurePolicy = CookieSecurePolicy.Always;
});

builder.Services.AddAuthorization();

var frontendOrigin =
    builder.Configuration["FrontendOrigin"] ?? "http://localhost:5173";

builder.Services.AddCors(options =>
{
    options.AddPolicy("frontend", policy =>
        policy.WithOrigins(frontendOrigin)
            .AllowAnyHeader()
            .AllowAnyMethod()
            .AllowCredentials());
});

var app = builder.Build();

await using (var scope = app.Services.CreateAsyncScope())
{
    var dbContext = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    await dbContext.Database.MigrateAsync();
}

app.UseCors("frontend");
app.UseAuthentication();
app.UseAuthorization();

app.MapPost("/register", async (RegisterDto registerDto, UserManager<ApplicationUser> userManager) =>
{
    var user = new ApplicationUser
    {
        UserName = registerDto.email,
        Email = registerDto.email
    };

    var result = await userManager.CreateAsync(user, registerDto.password);

    if (!result.Succeeded)
    {
        return Results.BadRequest(result.Errors);
    }

    return Results.Ok();
});

app.MapPost("/login", async (
    LoginDto loginDto,
    SignInManager<ApplicationUser> signInManager) =>
{
    var result = await signInManager.PasswordSignInAsync(
        loginDto.email,
        loginDto.password,
        isPersistent: false,
        lockoutOnFailure: false);

    if (!result.Succeeded)
    {
        return Results.Unauthorized();
    }

    return Results.Ok();
});

app.MapPost("/logout", async (SignInManager<ApplicationUser> signInManager) =>
{
    await signInManager.SignOutAsync();
    return Results.Ok();
});

app.MapGet("/me", async (
    ClaimsPrincipal principal,
    UserManager<ApplicationUser> users) =>
{
    var user = await users.GetUserAsync(principal);
    return user is null
        ? Results.Unauthorized()
        : Results.Ok(new { user.Email });
});


app.MapGet("/Item", async (AppDbContext dbContext) =>
{
    var items = await dbContext.Items
        .Include(item => item.User)
        .Select(item => new
        {
            item.Id,
            item.Name,
            item.Description,
            item.ItemType,
            item.ItemCategory,
            item.ItemLocation,
            item.User.UserName,
            item.ImageUrl,
            AuthorName = item.User.UserName
        })
        .ToListAsync();

    return Results.Ok(items);
});

app.MapPost("/addItem", async (
    AddItemDto dto,
    ClaimsPrincipal principal,
    UserManager<ApplicationUser> users,
    AppDbContext db) =>
{
    var user = await users.GetUserAsync(principal);
    if (user is null) return Results.Unauthorized();

    db.Items.Add(new Item
    {
        Name = dto.Name,
        Description = dto.Description,
        ItemCategory = dto.ItemCategory,
        ItemType = dto.ItemType,
        ItemLocation = dto.ItemLocation,
        ImageUrl = dto.ImageUrl,
        UserId = user.Id,
    });

    await db.SaveChangesAsync();
    return Results.Ok();
});

app.Run();



public record RegisterDto(string email, string password);
public record LoginDto(string email, string password);

public record AddItemDto(string Name, string Description, string ItemCategory, string ItemType, string ItemLocation,  string ImageUrl);
