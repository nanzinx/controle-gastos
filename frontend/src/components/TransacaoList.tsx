import type { Transacao } from "../types";

interface Props {
  transacoes: Transacao[];
}

function formatarMoeda(valor: number): string {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

/**
 * Lista simples de transações cadastradas (mais recentes primeiro,
 * já ordenado pelo back-end).
 */
export function TransacaoList({ transacoes }: Props) {
  return (
    <div className="cartao">
      <h3>Transações cadastradas</h3>
      {transacoes.length === 0 ? (
        <p className="vazio">Nenhuma transação cadastrada ainda.</p>
      ) : (
        <ul className="lista">
          {transacoes.map((t) => (
            <li key={t.id}>
              <span>
                <strong>{t.descricao}</strong> — {t.pessoaNome}
              </span>
              <span className={t.tipo === "Receita" ? "valor-receita" : "valor-despesa"}>
                {t.tipo === "Receita" ? "+" : "-"} {formatarMoeda(t.valor)}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
