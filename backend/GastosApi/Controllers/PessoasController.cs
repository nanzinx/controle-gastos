using GastosApi.Data;
using GastosApi.DTOs;
using GastosApi.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace GastosApi.Controllers;

/// <summary>
/// Endpoints de cadastro de pessoas: criação, deleção e listagem,
/// conforme exigido no enunciado ("funcionalidades básicas de
/// gerenciamento: criação, deleção e listagem").
/// </summary>
[ApiController]
[Route("api/[controller]")]
public class PessoasController : ControllerBase
{
    private readonly AppDbContext _context;

    public PessoasController(AppDbContext context)
    {
        _context = context;
    }

    /// <summary>
    /// Lista todas as pessoas cadastradas.
    /// </summary>
    [HttpGet]
    public async Task<ActionResult<IEnumerable<PessoaDto>>> Listar()
    {
        var pessoas = await _context.Pessoas
            .OrderBy(p => p.Nome)
            .Select(p => new PessoaDto
            {
                Id = p.Id,
                Nome = p.Nome,
                Idade = p.Idade
            })
            .ToListAsync();

        return Ok(pessoas);
    }

    /// <summary>
    /// Cria uma nova pessoa. O Id é gerado automaticamente pelo servidor.
    /// </summary>
    [HttpPost]
    public async Task<ActionResult<PessoaDto>> Criar([FromBody] CriarPessoaDto dto)
    {
        // As validações de [Required]/[Range] dos DTOs já são checadas
        // automaticamente pelo ModelState do ASP.NET Core.
        if (!ModelState.IsValid)
        {
            return BadRequest(ModelState);
        }

        var pessoa = new Pessoa
        {
            Nome = dto.Nome.Trim(),
            Idade = dto.Idade
        };

        _context.Pessoas.Add(pessoa);
        await _context.SaveChangesAsync();

        var resultado = new PessoaDto { Id = pessoa.Id, Nome = pessoa.Nome, Idade = pessoa.Idade };
        return CreatedAtAction(nameof(Listar), new { id = pessoa.Id }, resultado);
    }

    /// <summary>
    /// Remove uma pessoa. Graças ao cascade delete configurado no
    /// AppDbContext, todas as transações dessa pessoa são removidas
    /// automaticamente junto.
    /// </summary>
    [HttpDelete("{id:guid}")]
    public async Task<IActionResult> Deletar(Guid id)
    {
        var pessoa = await _context.Pessoas.FindAsync(id);
        if (pessoa is null)
        {
            return NotFound(new { mensagem = "Pessoa não encontrada." });
        }

        _context.Pessoas.Remove(pessoa);
        await _context.SaveChangesAsync();

        return NoContent();
    }
}
