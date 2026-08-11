import type { ConsultaTotais, Pessoa, Transacao, TipoTransacao } from "./types";

// URL base da API .NET. Pode ser sobrescrita via variável de ambiente do
// Vite (VITE_API_URL) caso o back-end rode em outra porta/host.
const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:5000/api";

/**
 * Trata a resposta de um fetch, lançando um erro com a mensagem vinda do
 * back-end (quando houver) para que os componentes possam exibi-la.
 */
async function tratarResposta<T>(resposta: Response): Promise<T> {
  if (!resposta.ok) {
    const corpo = await resposta.json().catch(() => null);
    const mensagem = corpo?.mensagem ?? corpo?.title ?? "Erro ao comunicar com a API.";
    throw new Error(mensagem);
  }
  // Requisições DELETE (204 No Content) não têm corpo para parsear.
  if (resposta.status === 204) {
    return undefined as T;
  }
  return resposta.json() as Promise<T>;
}

export const api = {
  // ---- Pessoas ----
  async listarPessoas(): Promise<Pessoa[]> {
    const resposta = await fetch(`${API_URL}/pessoas`);
    return tratarResposta<Pessoa[]>(resposta);
  },

  async criarPessoa(nome: string, idade: number): Promise<Pessoa> {
    const resposta = await fetch(`${API_URL}/pessoas`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nome, idade }),
    });
    return tratarResposta<Pessoa>(resposta);
  },

  async deletarPessoa(id: string): Promise<void> {
    const resposta = await fetch(`${API_URL}/pessoas/${id}`, { method: "DELETE" });
    return tratarResposta<void>(resposta);
  },

  // ---- Transações ----
  async listarTransacoes(): Promise<Transacao[]> {
    const resposta = await fetch(`${API_URL}/transacoes`);
    return tratarResposta<Transacao[]>(resposta);
  },

  async criarTransacao(dados: {
    descricao: string;
    valor: number;
    tipo: TipoTransacao;
    pessoaId: string;
  }): Promise<Transacao> {
    const resposta = await fetch(`${API_URL}/transacoes`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dados),
    });
    return tratarResposta<Transacao>(resposta);
  },

  // ---- Totais ----
  async consultarTotais(): Promise<ConsultaTotais> {
    const resposta = await fetch(`${API_URL}/totais`);
    return tratarResposta<ConsultaTotais>(resposta);
  },
};
