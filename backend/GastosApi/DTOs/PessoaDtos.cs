using System.ComponentModel.DataAnnotations;

namespace GastosApi.DTOs;

/// <summary>
/// Dados recebidos para criar uma nova pessoa. O Id não é informado aqui
/// pois é gerado automaticamente pelo servidor.
/// </summary>
public class CriarPessoaDto
{
    [Required(ErrorMessage = "O nome é obrigatório.")]
    [MaxLength(150)]
    public string Nome { get; set; } = string.Empty;

    [Range(0, 150, ErrorMessage = "Idade inválida.")]
    public int Idade { get; set; }
}

/// <summary>
/// Dados de pessoa retornados pela API.
/// </summary>
public class PessoaDto
{
    public Guid Id { get; set; }
    public string Nome { get; set; } = string.Empty;
    public int Idade { get; set; }
}
