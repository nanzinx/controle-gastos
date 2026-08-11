import type { ConsultaTotais } from "../types";

interface Props {
  dados: ConsultaTotais | null;
}

function formatarMoeda(valor: number): string {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

/**
 * Exibe, por pessoa, o total de receitas, despesas e saldo
 * (receita - despesa), além do total geral consolidado ao final —
 * conforme a especificação de "Consulta de totais".
 */
export function Totais({ dados }: Props) {
  if (!dados) {
    return (
      <div className="cartao">
        <h3>Consulta de totais</h3>
        <p className="vazio">Carregando...</p>
      </div>
    );
  }

  return (
    <div className="cartao">
      <h3>Consulta de totais</h3>
      {dados.pessoas.length === 0 ? (
        <p className="vazio">Nenhuma pessoa cadastrada ainda.</p>
      ) : (
        <table className="tabela-totais">
          <thead>
            <tr>
              <th>Pessoa</th>
              <th>Receitas</th>
              <th>Despesas</th>
              <th>Saldo</th>
            </tr>
          </thead>
          <tbody>
            {dados.pessoas.map((p) => (
              <tr key={p.pessoaId}>
                <td>{p.nome}</td>
                <td>{formatarMoeda(p.totalReceitas)}</td>
                <td>{formatarMoeda(p.totalDespesas)}</td>
                <td className={p.saldo >= 0 ? "valor-receita" : "valor-despesa"}>
                  {formatarMoeda(p.saldo)}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td>
                <strong>Total geral</strong>
              </td>
              <td>
                <strong>{formatarMoeda(dados.totalGeralReceitas)}</strong>
              </td>
              <td>
                <strong>{formatarMoeda(dados.totalGeralDespesas)}</strong>
              </td>
              <td>
                <strong>{formatarMoeda(dados.saldoGeral)}</strong>
              </td>
            </tr>
          </tfoot>
        </table>
      )}
    </div>
  );
}
