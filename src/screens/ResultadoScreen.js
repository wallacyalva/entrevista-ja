import { useEffect, useRef } from 'react';
import { Animated, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import Botao from '../components/Botao';
import { formatarNota } from '../data/historico';
import { buscarNivel, PERGUNTAS } from '../data/perguntas';
import { cores, espaco, raio } from '../theme';

// resultado da rodada
export default function ResultadoScreen({ rodada, onRepetir, onTreinarMarcadas, onInicio }) {
  const nivel = buscarNivel(rodada.nivelId);
  const total = rodada.sei.length + rodada.revisar.length;
  const paraRevisar = PERGUNTAS.filter((p) => rodada.revisar.includes(p.id));
  const temMarcadas = paraRevisar.length > 0;
  const { tentativa } = rodada;

  return (
    <ScrollView contentContainerStyle={styles.conteudo}>
      <Text style={styles.titulo}>{mensagem(rodada.sei.length, total)}</Text>
      <Text style={styles.subtitulo}>Nível {nivel.titulo} concluído</Text>

      <View style={[styles.placar, { borderColor: nivel.cor }]}>
        <Estrelas quantas={contarEstrelas(rodada.sei.length, total)} />
        <Text style={[styles.numero, { color: nivel.cor }]}>
          {rodada.sei.length}/{total}
        </Text>
        <Text style={styles.legenda}>perguntas que você já sabia responder</Text>
        {tentativa && (
          <>
            <Text style={[styles.nota, { color: tentativa.aprovado ? cores.certo : cores.erro }]}>
              Nota {formatarNota(tentativa.nota)} · {tentativa.aprovado ? 'Aprovado' : 'Reprovado'}
            </Text>
            <Text style={styles.legenda}>Salvo no histórico de {tentativa.nome}.</Text>
          </>
        )}
      </View>

      {temMarcadas && (
        <View style={styles.lista}>
          <Text style={styles.listaTitulo}>Para treinar mais:</Text>
          {paraRevisar.map((p) => (
            <Text key={p.id} style={styles.item}>
              • {p.pergunta}
            </Text>
          ))}
        </View>
      )}

      <View style={styles.botoes}>
        {temMarcadas && (
          <Botao titulo="Treinar só as marcadas" cor={nivel.cor} onPress={onTreinarMarcadas} />
        )}
        <Botao
          titulo="Jogar de novo"
          variante={temMarcadas ? 'contorno' : 'cheio'}
          cor={nivel.cor}
          onPress={onRepetir}
        />
        <Botao titulo="Voltar ao início" variante="contorno" cor={nivel.cor} onPress={onInicio} />
      </View>
    </ScrollView>
  );
}

// estrelas aparecendo uma de cada vez
function Estrelas({ quantas }) {
  const escalas = useRef([0, 1, 2].map(() => new Animated.Value(0))).current;

  useEffect(() => {
    const entradas = escalas.slice(0, quantas).map((escala) =>
      Animated.spring(escala, {
        toValue: 1,
        friction: 5,
        tension: 80,
        useNativeDriver: Platform.OS !== 'web',
      })
    );
    Animated.stagger(200, entradas).start();
  }, [quantas, escalas]);

  return (
    <View
      style={styles.estrelas}
      accessible
      accessibilityRole="image"
      accessibilityLabel={`${quantas} de 3 estrelas`}
    >
      {escalas.map((escala, i) => (
        <View key={i}>
          <Text style={[styles.estrela, { color: cores.estrelaApagada }]}>★</Text>
          {i < quantas && (
            <Animated.Text
              style={[
                styles.estrela,
                styles.estrelaGanha,
                { color: cores.estrela, transform: [{ scale: escala }] },
              ]}
            >
              ★
            </Animated.Text>
          )}
        </View>
      ))}
    </View>
  );
}

// 3 estrelas = tudo certo, 2 = 60% ou mais, 1 = pelo menos um acerto
function contarEstrelas(acertos, total) {
  if (acertos === total) return 3;
  if (acertos >= total * 0.6) return 2;
  if (acertos >= 1) return 1;
  return 0;
}

function mensagem(acertos, total) {
  if (acertos === total) return 'Mandou muito bem!';
  if (acertos >= total / 2) return 'Bom trabalho!';
  return 'Continue treinando!';
}

const styles = StyleSheet.create({
  conteudo: {
    padding: espaco * 1.5,
    gap: espaco,
  },
  titulo: {
    fontSize: 30,
    fontWeight: '900',
    color: cores.texto,
    textAlign: 'center',
    marginTop: espaco * 2,
  },
  subtitulo: {
    fontSize: 16,
    color: cores.textoSuave,
    textAlign: 'center',
  },
  placar: {
    backgroundColor: cores.superficie,
    borderRadius: raio,
    borderWidth: 2,
    borderBottomWidth: 5,
    padding: espaco * 1.5,
    alignItems: 'center',
  },
  estrelas: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 4,
  },
  estrela: {
    fontSize: 52,
    lineHeight: 60,
    textAlign: 'center',
  },
  estrelaGanha: {
    position: 'absolute',
    top: 0,
    right: 0,
    left: 0,
  },
  numero: {
    fontSize: 48,
    fontWeight: '900',
  },
  legenda: {
    fontSize: 15,
    color: cores.textoSuave,
    textAlign: 'center',
  },
  nota: {
    fontSize: 20,
    fontWeight: '800',
    marginTop: espaco,
    marginBottom: 4,
  },
  lista: {
    gap: 6,
  },
  listaTitulo: {
    fontSize: 16,
    fontWeight: '800',
    color: cores.texto,
  },
  item: {
    fontSize: 15,
    lineHeight: 22,
    color: cores.texto,
  },
  botoes: {
    gap: 12,
    marginTop: espaco,
  },
});
