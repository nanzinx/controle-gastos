namespace GastosApi.Models;

/// <summary>
/// Representa uma pessoa cadastrada no sistema de controle de gastos.
/// Cada pessoa pode possuir várias transações (receitas/despesas) associadas.
/// </summary>
public class Pessoa
{
    /// <summary>
    /// Identificador único, gerado automaticamente pelo banco de dados.
    /// </summary>
    public Guid Id { get; set; } = Guid.NewGuid();

    public string Nome { get; set; } = string.Empty;

    public int Idade { get; set; }

    /// <summary>
    /// Regra de negócio: pessoas menores de 18 anos só podem ter despesas
    /// cadastradas (não podem ter receitas). Usado pelo TransacoesController
    /// na hora de validar a criação de uma nova transação.
    /// </summary>
    public bool EhMenorDeIdade => Idade < 18;

    /// <summary>
    /// Navegação para as transações da pessoa. Configurado com delete em
    /// cascata no AppDbContext: ao excluir a pessoa, todas as suas
    /// transações são excluídas automaticamente (regra do enunciado).
    /// </summary>
    public List<Transacao> Transacoes { get; set; } = new();
}
