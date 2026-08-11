using GastosApi.Models;
using Microsoft.EntityFrameworkCore;

namespace GastosApi.Data;

/// <summary>
/// Contexto do EF Core. Usamos SQLite (arquivo local "gastos.db") para que
/// os dados persistam mesmo depois de fechar a aplicação, conforme exigido
/// no enunciado ("Os dados devem persistir após fechar a aplicação").
/// </summary>
public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
    {
    }

    public DbSet<Pessoa> Pessoas => Set<Pessoa>();
    public DbSet<Transacao> Transacoes => Set<Transacao>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        // Armazena o enum como texto no banco (mais legível que um inteiro
        // ao inspecionar o banco de dados diretamente).
        modelBuilder.Entity<Transacao>()
            .Property(t => t.Tipo)
            .HasConversion<string>();

        // Regra do enunciado: "Em casos que se delete uma pessoa, todas as
        // transações dessa pessoa deverão ser apagadas" -> cascade delete.
        modelBuilder.Entity<Transacao>()
            .HasOne(t => t.Pessoa)
            .WithMany(p => p.Transacoes)
            .HasForeignKey(t => t.PessoaId)
            .OnDelete(DeleteBehavior.Cascade);

        modelBuilder.Entity<Transacao>()
            .Property(t => t.Valor)
            .HasColumnType("decimal(18,2)");
    }
}
