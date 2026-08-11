namespace GastosApi.DTOs;

/// <summary>
/// Totais de receitas, despesas e saldo de uma pessoa específica.
/// </summary>
public class TotalPessoaDto
{
    public Guid PessoaId { get; set; }
    public string Nome { get; set; } = string.Empty;
    public decimal TotalReceitas { get; set; }
    public decimal TotalDespesas { get; set; }

    /// <summary>
    /// Saldo = Receita - Despesa, conforme especificado no enunciado.
    /// </summary>
    public decimal Saldo => TotalReceitas - TotalDespesas;
}

/// <summary>
/// Resposta completa do endpoint de consulta de totais: a lista de
/// pessoas com seus totais individuais, mais o total geral consolidado
/// (soma de todas as pessoas).
/// </summary>
public class ConsultaTotaisDto
{
    public List<TotalPessoaDto> Pessoas { get; set; } = new();

    public decimal TotalGeralReceitas { get; set; }
    public decimal TotalGeralDespesas { get; set; }
    public decimal SaldoGeral => TotalGeralReceitas - TotalGeralDespesas;
}
