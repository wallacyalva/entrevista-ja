import { useEffect, useRef, useState } from 'react';
import { Animated, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import BarraProgresso from '../components/BarraProgresso';
import Botao from '../components/Botao';
import Cartao from '../components/Cartao';
import { EMBARALHAR_CARTOES } from '../config';
import { buscarNivel, embaralhar, PERGUNTAS, perguntasDoNivel } from '../data/perguntas';
import { cores, espaco } from '../theme';

// cartões de um nível (ou só as marcadas, quando vem ids)
export default function CartoesScreen({ nivelId, ids, onTerminar, onSair }) {
  const nivel = buscarNivel(nivelId);
  const [perguntas] = useState(() => {
    const lista = ids ? PERGUNTAS.filter((p) => ids.includes(p.id)) : perguntasDoNivel(nivelId);
    return EMBARALHAR_CARTOES ? embaralhar(lista) : lista;
  });

  const [indice, setIndice] = useState(0);
  const [virado, setVirado] = useState(false);
  const [sei, setSei] = useState([]);
  const [revisar, setRevisar] = useState([]);

  const atual = perguntas[indice];

  function responder(jaSei) {
    const novoSei = jaSei ? [...sei, atual.id] : sei;
    const novoRevisar = jaSei ? revisar : [...revisar, atual.id];

    if (indice === perguntas.length - 1) {
      onTerminar({ nivelId, sei: novoSei, revisar: novoRevisar });
      return;
    }

    setSei(novoSei);
    setRevisar(novoRevisar);
    setIndice(indice + 1);
    setVirado(false);
  }

  return (
    <View style={styles.tela}>
      <View style={styles.topo}>
        <Pressable
          onPress={onSair}
          hitSlop={12}
          accessibilityRole="button"
          accessibilityLabel="Sair do nível"
        >
          <Text style={styles.sair}>✕</Text>
        </Pressable>
        <BarraProgresso
          progresso={indice / perguntas.length}
          cor={nivel.cor}
          style={styles.barra}
        />
        <Text style={styles.contador}>
          {indice + 1}/{perguntas.length}
        </Text>
      </View>

      <Text style={[styles.nivel, { color: nivel.cor }]}>
        Nível {nivel.titulo}
        {ids ? ' · só as marcadas' : ''}
      </Text>

      <Cartao
        key={atual.id}
        pergunta={atual}
        virado={virado}
        onVirar={() => setVirado(!virado)}
        cor={nivel.cor}
      />

      <View style={styles.rodape}>
        {virado ? (
          <View style={styles.acoes}>
            <Botao
              titulo="Revisar depois"
              variante="contorno"
              cor={nivel.cor}
              onPress={() => responder(false)}
              style={styles.acao}
            />
            <Botao
              titulo="Já sei!"
              cor={nivel.cor}
              onPress={() => responder(true)}
              style={styles.acao}
            />
          </View>
        ) : (
          <Text style={styles.lembrete}>Pense na sua resposta e depois vire o cartão.</Text>
        )}
      </View>

      <FeedbackXP vezes={sei.length} cor={nivel.cor} />
    </View>
  );
}

// animação do "Boa! +10 XP"
function FeedbackXP({ vezes, cor }) {
  const anim = useRef(new Animated.Value(0)).current; // 0 = começo, 1 = fim (nos dois, invisível)

  useEffect(() => {
    if (vezes === 0) return;
    anim.setValue(0);
    Animated.timing(anim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: Platform.OS !== 'web',
    }).start();
  }, [vezes, anim]);

  const opacity = anim.interpolate({ inputRange: [0, 0.15, 0.7, 1], outputRange: [0, 1, 1, 0] });
  const translateY = anim.interpolate({ inputRange: [0, 1], outputRange: [16, -24] });

  return (
    <Animated.View aria-hidden style={[styles.feedback, { opacity, transform: [{ translateY }] }]}>
      <View style={[styles.feedbackBolha, { backgroundColor: cor }]}>
        <Text style={styles.feedbackTexto}>Boa! +10 XP</Text>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    padding: espaco * 1.5,
  },
  topo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  sair: {
    fontSize: 22,
    color: cores.textoSuave,
  },
  barra: {
    flex: 1,
  },
  contador: {
    fontSize: 15,
    fontWeight: '700',
    color: cores.textoSuave,
  },
  nivel: {
    fontSize: 15,
    fontWeight: '800',
    marginTop: espaco,
  },
  rodape: {
    minHeight: 56,
    justifyContent: 'center',
  },
  acoes: {
    flexDirection: 'row',
    gap: 12,
  },
  acao: {
    flex: 1,
  },
  lembrete: {
    fontSize: 15,
    color: cores.textoSuave,
    textAlign: 'center',
  },
  feedback: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 124,
    alignItems: 'center',
    pointerEvents: 'none',
  },
  feedbackBolha: {
    paddingVertical: 8,
    paddingHorizontal: 18,
    borderRadius: 999,
  },
  feedbackTexto: {
    fontSize: 18,
    fontWeight: '800',
    color: '#FFFFFF',
  },
});
