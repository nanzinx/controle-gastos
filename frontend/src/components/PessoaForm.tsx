import { useState, type FormEvent } from "react";

interface Props {
  onCriar: (nome: string, idade: number) => Promise<void>;
}

/**
 * Formulário simples para cadastrar uma nova pessoa (nome + idade).
 * A validação de campos obrigatórios/idade válida também é feita no
 * back-end; aqui fazemos apenas uma checagem básica de UX.
 */
export function PessoaForm({ onCriar }: Props) {
  const [nome, setNome] = useState("");
  const [idade, setIdade] = useState("");
  const [erro, setErro] = useState<string | null>(null);
  const [enviando, setEnviando] = useState(false);

  async function handleSubmit(evento: FormEvent) {
    evento.preventDefault();
    setErro(null);

    const idadeNumero = Number(idade);
    if (!nome.trim() || Number.isNaN(idadeNumero) || idadeNumero < 0) {
      setErro("Informe um nome e uma idade válida.");
      return;
    }

    try {
      setEnviando(true);
      await onCriar(nome.trim(), idadeNumero);
      setNome("");
      setIdade("");
    } catch (e) {
      setErro(e instanceof Error ? e.message : "Erro ao cadastrar pessoa.");
    } finally {
      setEnviando(false);
    }
  }

  return (
    <form className="cartao" onSubmit={handleSubmit}>
      <h3>Cadastrar pessoa</h3>
      <div className="campo">
        <label htmlFor="pessoa-nome">Nome</label>
        <input
          id="pessoa-nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          placeholder="Ex: Maria Silva"
        />
      </div>
      <div className="campo">
        <label htmlFor="pessoa-idade">Idade</label>
        <input
          id="pessoa-idade"
          type="number"
          min={0}
          value={idade}
          onChange={(e) => setIdade(e.target.value)}
          placeholder="Ex: 30"
        />
      </div>
      {erro && <p className="erro">{erro}</p>}
      <button type="submit" disabled={enviando}>
        {enviando ? "Salvando..." : "Cadastrar pessoa"}
      </button>
    </form>
  );
}
