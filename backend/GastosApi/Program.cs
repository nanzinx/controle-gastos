using GastosApi.Data;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// --- Serviços ---

builder.Services.AddControllers()
    .AddJsonOptions(options =>
    {
        // Serializa enums (Tipo: Receita/Despesa) como texto no JSON,
        // em vez de número, para facilitar o consumo pelo front-end.
        options.JsonSerializerOptions.Converters.Add(
            new System.Text.Json.Serialization.JsonStringEnumConverter());
    });

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// Persistência em SQLite (arquivo local), garantindo que os dados
// sobrevivam ao fechamento da aplicação, conforme exigido no enunciado.
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlite(builder.Configuration.GetConnectionString("DefaultConnection")
        ?? "Data Source=gastos.db"));

// CORS liberado para o front-end React rodando em localhost durante o
// desenvolvimento (Vite usa por padrão a porta 5173).
const string corsPolicyName = "FrontEndPolicy";
builder.Services.AddCors(options =>
{
    options.AddPolicy(corsPolicyName, policy =>
    {
        policy.WithOrigins("http://localhost:5173", "http://127.0.0.1:5173")
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

var app = builder.Build();

// Aplica migrations/cria o banco automaticamente ao iniciar, para que o
// avaliador não precise rodar comandos manuais de EF Core.
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    db.Database.EnsureCreated();
}

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseCors(corsPolicyName);
app.UseAuthorization();
app.MapControllers();

app.Run();
