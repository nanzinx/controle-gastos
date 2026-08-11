namespace GastosApi.Models;

/// <summary>
/// Tipo de uma transação financeira.
/// </summary>
public enum TipoTransacao
{
    Receita,
    Despesa
}

/// <summary>
/// Representa uma transação financeira (receita ou despesa) associada
/// a uma pessoa cadastrada.
/// </summary>
public class Transacao
{
    /// <summary>
    /// Identificador único, gerado automaticamente.
    /// </summary>
    public Guid Id { get; set; } = Guid.NewGuid();

    public string Descricao { get; set; } = string.Empty;

    public decimal Valor { get; set; }

    public TipoTransacao Tipo { get; set; }

    /// <summary>
    /// Chave estrangeira para a pessoa dona da transação. O enunciado exige
    /// que esse identificador exista previamente no cadastro de pessoas —
    /// isso é validado no TransacoesController antes de persistir.
    /// </summary>
    public Guid PessoaId { get; set; }

    public Pessoa? Pessoa { get; set; }
}
