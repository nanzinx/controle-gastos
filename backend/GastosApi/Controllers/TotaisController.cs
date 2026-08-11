using GastosApi.Data;
using GastosApi.DTOs;
using GastosApi.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace GastosApi.Controllers;

/// <summary>
/// Endpoint de "Consulta de totais": lista todas as pessoas com o total
/// de receitas, despesas e saldo (receita - despesa) de cada uma, além
/// do total geral consolidado ao final.
/// </summary>
[ApiController]
[Route("api/[controller]")]
public class TotaisController : ControllerBase
{
    private readonly AppDbContext _context;

    public TotaisController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<ActionResult<ConsultaTotaisDto>> Consultar()
    {
        var pessoas = await _context.Pessoas
            .Include(p => p.Transacoes)
            .OrderBy(p => p.Nome)
            .ToListAsync();

        var totaisPorPessoa = pessoas.Select(p => new TotalPessoaDto
        {
            PessoaId = p.Id,
            Nome = p.Nome,
            TotalReceitas = p.Transacoes
                .Where(t => t.Tipo == TipoTransacao.Receita)
                .Sum(t => t.Valor),
            TotalDespesas = p.Transacoes
                .Where(t => t.Tipo == TipoTransacao.Despesa)
                .Sum(t => t.Valor)
        }).ToList();

        var resultado = new ConsultaTotaisDto
        {
            Pessoas = totaisPorPessoa,
            TotalGeralReceitas = totaisPorPessoa.Sum(p => p.TotalReceitas),
            TotalGeralDespesas = totaisPorPessoa.Sum(p => p.TotalDespesas)
        };

        return Ok(resultado);
    }
}
