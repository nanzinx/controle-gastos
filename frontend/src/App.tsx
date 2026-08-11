import { useEffect, useState, useCallback } from "react";
import { api } from "./api";
import type { ConsultaTotais, Pessoa, Transacao, TipoTransacao } from "./types";
import { PessoaForm } from "./components/PessoaForm";
import { PessoaList } from "./components/PessoaList";
import { TransacaoForm } from "./components/TransacaoForm";
import { TransacaoList } from "./components/TransacaoList";
import { Totais } from "./components/Totais";
import "./App.css";

/**
 * Componente raiz: busca os dados iniciais da API e distribui o estado
 * (pessoas, transações e totais) entre os componentes filhos. Sempre que
 * uma pessoa ou transação é criada/removida, os três conjuntos de dados
 * são recarregados para manter a consulta de totais sempre consistente.
 */
export default function App() {
  const [pessoas, setPessoas] = useState<Pessoa[]>([]);
  const [transacoes, setTransacoes] = useState<Transacao[]>([]);
  const [totais, setTotais] = useState<ConsultaTotais | null>(null);
  const [erroGeral, setErroGeral] = useState<string | null>(null);
  const [carregando, setCarregando] = useState(true);

  const carregarTudo = useCallback(async () => {
    try {
      const [pessoasApi, transacoesApi, totaisApi] = await Promise.all([
        api.listarPessoas(),
        api.listarTransacoes(),
        api.consultarTotais(),
      ]);
      setPessoas(pessoasApi);
      setTransacoes(transacoesApi);
      setTotais(totaisApi);
      setErroGeral(null);
    } catch (e) {
      setErroGeral(
        e instanceof Error
          ? `Não foi possível conectar à API: ${e.message}`
          : "Não foi possível conectar à API."
      );
    } finally {
      setCarregando(false);
    }
  }, []);

  useEffect(() => {
    carregarTudo();
  }, [carregarTudo]);

  async function handleCriarPessoa(nome: string, idade: number) {
    await api.criarPessoa(nome, idade);
    await carregarTudo();
  }

  async function handleDeletarPessoa(id: string) {
    await api.deletarPessoa(id);
    await carregarTudo();
  }

  async function handleCriarTransacao(dados: {
    descricao: string;
    valor: number;
    tipo: TipoTransacao;
    pessoaId: string;
  }) {
    await api.criarTransacao(dados);
    await carregarTudo();
  }

  return (
    <div className="app">
      <header>
        <h1>Controle de Gastos Residenciais</h1>
      </header>

      {erroGeral && (
        <div className="banner-erro">
          {erroGeral}
          <br />
          Verifique se a API (.NET) está rodando em <code>http://localhost:5000</code>.
        </div>
      )}

      {carregando ? (
        <p className="vazio">Carregando dados...</p>
      ) : (
        <main className="grid">
          <section className="coluna">
            <PessoaForm onCriar={handleCriarPessoa} />
            <PessoaList pessoas={pessoas} onDeletar={handleDeletarPessoa} />
          </section>

          <section className="coluna">
            <TransacaoForm pessoas={pessoas} onCriar={handleCriarTransacao} />
            <TransacaoList transacoes={transacoes} />
          </section>

          <section className="coluna">
            <Totais dados={totais} />
          </section>
        </main>
      )}
    </div>
  );
}
