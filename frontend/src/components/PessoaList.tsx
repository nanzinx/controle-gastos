import type { Pessoa } from "../types";

interface Props {
  pessoas: Pessoa[];
  onDeletar: (id: string) => Promise<void>;
}

/**
 * Lista as pessoas cadastradas, indicando quando alguém é menor de idade
 * (regra que afeta o cadastro de transações) e permitindo excluir.
 * A exclusão remove em cascata as transações da pessoa (feito no back-end).
 */
export function PessoaList({ pessoas, onDeletar }: Props) {
  return (
    <div className="cartao">
      <h3>Pessoas cadastradas</h3>
      {pessoas.length === 0 ? (
        <p className="vazio">Nenhuma pessoa cadastrada ainda.</p>
      ) : (
        <ul className="lista">
          {pessoas.map((pessoa) => (
            <li key={pessoa.id}>
              <span>
                <strong>{pessoa.nome}</strong> — {pessoa.idade} anos
                {pessoa.idade < 18 && <span className="tag-menor"> (menor de idade)</span>}
              </span>
              <button
                className="botao-remover"
                onClick={() => {
                  if (confirm(`Excluir "${pessoa.nome}"? Todas as transações dela serão apagadas.`)) {
                    onDeletar(pessoa.id);
                  }
                }}
              >
                Excluir
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
