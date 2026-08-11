import { useState, type FormEvent } from "react";
import type { Pessoa, TipoTransacao } from "../types";

interface Props {
  pessoas: Pessoa[];
  onCriar: (dados: {
    descricao: string;
    valor: number;
    tipo: TipoTransacao;
    pessoaId: string;
  }) => Promise<void>;
}

/**
 * Formulário de cadastro de transação. Regra de negócio: se a pessoa
 * selecionada for menor de 18 anos, o tipo "Receita" fica desabilitado
 * na UI (a validação definitiva, no entanto, sempre ocorre no back-end).
 */
export function TransacaoForm({ pessoas, onCriar }: Props) {
  const [descricao, setDescricao] = useState("");
  const [valor, setValor] = useState("");
  const [tipo, setTipo] = useState<TipoTransacao>("Despesa");
  const [pessoaId, setPessoaId] = useState("");
  const [erro, setErro] = useState<string | null>(null);
  const [enviando, setEnviando] = useState(false);

  const pessoaSelecionada = pessoas.find((p) => p.id === pessoaId);
  const pessoaEhMenor = pessoaSelecionada ? pessoaSelecionada.idade < 18 : false;

  function handlePessoaChange(novoId: string) {
    setPessoaId(novoId);
    const pessoa = pessoas.find((p) => p.id === novoId);
    // Se a pessoa selecionada for menor de idade, força o tipo para Despesa.
    if (pessoa && pessoa.idade < 18) {
      setTipo("Despesa");
    }
  }

  async function handleSubmit(evento: FormEvent) {
    evento.preventDefault();
    setErro(null);

    const valorNumero = Number(valor);
    if (!descricao.trim() || Number.isNaN(valorNumero) || valorNumero <= 0 || !pessoaId) {
      setErro("Preencha descrição, valor (maior que zero) e selecione a pessoa.");
      return;
    }

    try {
      setEnviando(true);
      await onCriar({ descricao: descricao.trim(), valor: valorNumero, tipo, pessoaId });
      setDescricao("");
      setValor("");
    } catch (e) {
      setErro(e instanceof Error ? e.message : "Erro ao cadastrar transação.");
    } finally {
      setEnviando(false);
    }
  }

  return (
    <form className="cartao" onSubmit={handleSubmit}>
      <h3>Cadastrar transação</h3>

      <div className="campo">
        <label htmlFor="transacao-pessoa">Pessoa</label>
        <select
          id="transacao-pessoa"
          value={pessoaId}
          onChange={(e) => handlePessoaChange(e.target.value)}
        >
          <option value="">Selecione...</option>
          {pessoas.map((pessoa) => (
            <option key={pessoa.id} value={pessoa.id}>
              {pessoa.nome} ({pessoa.idade} anos)
            </option>
          ))}
        </select>
      </div>

      <div className="campo">
        <label htmlFor="transacao-descricao">Descrição</label>
        <input
          id="transacao-descricao"
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
          placeholder="Ex: Supermercado"
        />
      </div>

      <div className="campo">
        <label htmlFor="transacao-valor">Valor (R$)</label>
        <input
          id="transacao-valor"
          type="number"
          min={0.01}
          step="0.01"
          value={valor}
          onChange={(e) => setValor(e.target.value)}
          placeholder="Ex: 150.00"
        />
      </div>

      <div className="campo">
        <label htmlFor="transacao-tipo">Tipo</label>
        <select
          id="transacao-tipo"
          value={tipo}
          onChange={(e) => setTipo(e.target.value as TipoTransacao)}
          disabled={pessoaEhMenor}
        >
          <option value="Despesa">Despesa</option>
          <option value="Receita" disabled={pessoaEhMenor}>
            Receita
          </option>
        </select>
        {pessoaEhMenor && (
          <small className="dica">
            Pessoa menor de idade: apenas despesas podem ser cadastradas.
          </small>
        )}
      </div>

      {erro && <p className="erro">{erro}</p>}
      <button type="submit" disabled={enviando}>
        {enviando ? "Salvando..." : "Cadastrar transação"}
      </button>
    </form>
  );
}
