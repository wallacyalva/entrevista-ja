import { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { BLOQUEAR_NIVEIS } from './src/config';
import { carregarTentativas, criarTentativa, salvarTentativas } from './src/data/historico';
import { buscarNivel, liberarNiveis, NIVEIS } from './src/data/perguntas';
import CartoesScreen from './src/screens/CartoesScreen';
import HistoricoScreen from './src/screens/HistoricoScreen';
import InicioScreen from './src/screens/InicioScreen';
import ResultadoScreen from './src/screens/ResultadoScreen';
import SobreScreen from './src/screens/SobreScreen';
import { cores } from './src/theme';

// troca de telas pelo estado (sem biblioteca de navegação)
export default function App() {
  const [tela, setTela] = useState('inicio');
  const [nome, setNome] = useState(''); // quem está jogando
  const [nivelId, setNivelId] = useState(null);
  const [ids, setIds] = useState(null); // ids da rodada "Treinar só as marcadas"; null = nível inteiro
  const [rodada, setRodada] = useState(null); // { nivelId, sei: [ids], revisar: [ids], tentativa }
  const [dominadas, setDominadas] = useState([]); // ids marcados como "Já sei!"
  const [liberados, setLiberados] = useState(['facil']); // níveis sem cadeado
  const [tentativas, setTentativas] = useState([]); // { nome, nivel, acertos, total, nota, aprovado, data }

  const niveisAbertos = BLOQUEAR_NIVEIS ? liberados : NIVEIS.map((n) => n.id);

  // carrega o histórico salvo
  useEffect(() => {
    carregarTentativas().then((salvas) => setTentativas((atuais) => [...salvas, ...atuais]));
  }, []);

  function iniciarNivel(id, idsDaRodada = null) {
    setNivelId(id);
    setIds(idsDaRodada);
    setTela('cartoes');
  }

  function terminarRodada(resultado) {
    // treino só das marcadas não conta no histórico
    let tentativa = null;
    if (!ids) {
      const total = resultado.sei.length + resultado.revisar.length;
      tentativa = criarTentativa(nome.trim(), buscarNivel(resultado.nivelId), resultado.sei.length, total);
      const novas = [...tentativas, tentativa];
      setTentativas(novas);
      salvarTentativas(novas);
    }

    setRodada({ ...resultado, tentativa });
    const semRevisar = dominadas.filter((id) => !resultado.revisar.includes(id));
    const novasDominadas = [...new Set([...semRevisar, ...resultado.sei])];
    setDominadas(novasDominadas);
    setLiberados(liberarNiveis(liberados, novasDominadas));
    setTela('resultado');
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.app}>
        <StatusBar style="dark" />

        {tela === 'inicio' && (
          <InicioScreen
            nome={nome}
            onMudarNome={setNome}
            dominadas={dominadas}
            liberados={niveisAbertos}
            onEscolherNivel={iniciarNivel}
            onVerHistorico={() => setTela('historico')}
            onVerSobre={() => setTela('sobre')}
          />
        )}

        {tela === 'cartoes' && (
          <CartoesScreen
            nivelId={nivelId}
            ids={ids}
            onTerminar={terminarRodada}
            onSair={() => setTela('inicio')}
          />
        )}

        {tela === 'resultado' && (
          <ResultadoScreen
            rodada={rodada}
            onRepetir={() => iniciarNivel(rodada.nivelId)}
            onTreinarMarcadas={() => iniciarNivel(rodada.nivelId, rodada.revisar)}
            onInicio={() => setTela('inicio')}
          />
        )}

        {tela === 'historico' && (
          <HistoricoScreen tentativas={tentativas} onVoltar={() => setTela('inicio')} />
        )}

        {tela === 'sobre' && <SobreScreen onVoltar={() => setTela('inicio')} />}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  app: {
    flex: 1,
    backgroundColor: cores.fundo,
  },
});
