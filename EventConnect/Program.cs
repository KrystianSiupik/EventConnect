using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.AspNetCore.Identity;
using EventConnect.Services;
using FluentValidation.AspNetCore;
using FluentValidation;
using EventConnect.Models;
using EventConnect.Models.Validators;
using EventConnect;
using Microsoft.IdentityModel.Tokens;
using System.Text;
using EventConnect.Controllers.Authorization;
using EventConnect.Middleware;
using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;


var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
var authenticationSettings = new AuthenticationSettings();
builder.Configuration.GetSection("Authentication").Bind(authenticationSettings);
builder.Services.AddSingleton(authenticationSettings);
builder.Services.AddAuthentication(option =>
{
    option.DefaultAuthenticateScheme = "Bearer";
    option.DefaultScheme = "Bearer";
    option.DefaultChallengeScheme = "Bearer";
}).AddJwtBearer(cfg =>
{
    cfg.RequireHttpsMetadata = false;
    cfg.SaveToken = true;
    cfg.TokenValidationParameters = new TokenValidationParameters
    {
        ValidIssuer = authenticationSettings.JwtIssuer,
        ValidAudience = authenticationSettings.JwtIssuer,
        IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(authenticationSettings.JwtKey)),
    };
});

builder.Services.AddAuthorization(option =>
{
    option.AddPolicy("IsAdmin", policy => policy.RequireClaim(ClaimTypes.Role, "Admin"));
    option.AddPolicy("IsUser", policy => policy.RequireClaim(ClaimTypes.Role, "User"));
});


// Configure CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReactApp", policy =>
    {
        policy.WithOrigins("https://localhost:44475") // Adres Twojego frontendu React
              .AllowAnyMethod()
              .AllowAnyHeader()
              .AllowCredentials(); // Umożliwia obsługę ciasteczek, jeśli jest potrzebne
    });
});

builder.Services.AddScoped<IAuthorizationHandler, ResourceOperationRequirementHandler>();

//dodałem to bo nie pozwalało mi na dodanie nowego eventu
builder.Services.AddControllersWithViews().AddJsonOptions(options =>
{
	options.JsonSerializerOptions.ReferenceHandler = System.Text.Json.Serialization.ReferenceHandler.Preserve;
	options.JsonSerializerOptions.DefaultIgnoreCondition = System.Text.Json.Serialization.JsonIgnoreCondition.WhenWritingNull;
});
builder.Services.AddFluentValidationAutoValidation();
builder.Services.AddFluentValidationClientsideAdapters();
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("AppDbConnection"))
);
builder.Services.AddScoped<IAccountService, AccountService>();
builder.Services.AddScoped<IEventService, EventService>();
builder.Services.AddScoped<IInvitationService, InvitationService>();
builder.Services.AddScoped<IPasswordHasher<User>, PasswordHasher<User>>();
builder.Services.AddScoped<IValidator<RegisterUserDto>, RegisterUserDtoValidator>();
builder.Services.AddScoped<IValidator<CreateEventDto>, CreateEventDtoValidator>();
builder.Services.AddScoped<IValidator<CreateInvitationDto>, CreateInvitationDtoValidator>();
builder.Services.AddScoped<IValidator<UpdateInvitationDto>, UpdateInvitationDtoValidator>();
builder.Services.AddScoped<ErrorHandlingMiddleware>();

builder.Services.AddTransient<IEmailService, EmailService>();
builder.Services.AddScoped<IUserContextService, UserContextService>();
builder.Services.AddHttpContextAccessor();

// Dodaj rejestrację IUserService
builder.Services.AddScoped<IUserService, UserService>();

//Dodanie seriwsu recpatcha
builder.Services.AddSingleton<RecaptchaService>();


// Dodaj konfigurację z pliku appsettings.json
builder.Configuration.AddJsonFile("appsettings.json", optional: false, reloadOnChange: true);

var app = builder.Build();

// Configure the HTTP request pipeline.
if (!app.Environment.IsDevelopment())
{
    // The default HSTS value is 30 days. You may want to change this for production scenarios, see https://aka.ms/aspnetcore-hsts.
    app.UseHsts();
}

app.UseMiddleware<ErrorHandlingMiddleware>();

app.UseHttpsRedirection();
app.UseStaticFiles();
app.UseRouting();

// Enable CORS policy
app.UseCors("AllowReactApp");

app.UseAuthentication();
app.UseMiddleware<TokenRefreshMiddleware>();
app.UseAuthorization();

app.MapControllerRoute(
    name: "default",
    pattern: "{controller}/{action=Index}/{id?}"
);

app.MapFallbackToFile("index.html");

app.UseDeveloperExceptionPage();

app.Run();
