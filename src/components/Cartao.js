import { useEffect, useRef } from 'react';
import { Animated, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { cores, raio } from '../theme';

// cartão que vira: frente com a pergunta, verso com as dicas
export default function Cartao({ pergunta, virado, onVirar, cor }) {
  // 0 = frente, 1 = verso
  const giro = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(giro, {
      toValue: virado ? 1 : 0,
      friction: 7,
      tension: 40,
      useNativeDriver: Platform.OS !== 'web',
    }).start();
  }, [virado, giro]);

  const girarFrente = giro.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '180deg'] });
  const girarVerso = giro.interpolate({ inputRange: [0, 1], outputRange: ['180deg', '360deg'] });
  // esconde a face de trás no meio do giro
  const opacidadeFrente = giro.interpolate({ inputRange: [0, 0.5, 0.5, 1], outputRange: [1, 1, 0, 0] });
  const opacidadeVerso = giro.interpolate({ inputRange: [0, 0.5, 0.5, 1], outputRange: [0, 0, 1, 1] });

  return (
    <Pressable
      onPress={onVirar}
      accessibilityRole="button"
      accessibilityHint={virado ? 'Toque para ver a pergunta de novo' : 'Toque para ver as dicas'}
      style={styles.area}
    >
      <Animated.View
        aria-hidden={virado}
        style={[
          styles.face,
          { borderColor: cor, opacity: opacidadeFrente, transform: [{ perspective: 1000 }, { rotateY: girarFrente }] },
        ]}
      >
        <Frente pergunta={pergunta} cor={cor} />
      </Animated.View>
      <Animated.View
        aria-hidden={!virado}
        style={[
          styles.face,
          { borderColor: cor, opacity: opacidadeVerso, transform: [{ perspective: 1000 }, { rotateY: girarVerso }] },
        ]}
      >
        <Verso pergunta={pergunta} cor={cor} />
      </Animated.View>
    </Pressable>
  );
}

function Frente({ pergunta, cor }) {
  return (
    <View style={styles.frente}>
      <Text style={[styles.rotulo, styles.centro, { color: cor }]}>PERGUNTA</Text>
      <Text style={styles.pergunta}>{pergunta.pergunta}</Text>
      <Text style={styles.instrucao}>Toque para ver as dicas</Text>
    </View>
  );
}

function Verso({ pergunta, cor }) {
  return (
    <View style={styles.verso}>
      <Text style={[styles.rotulo, { color: cor }]}>COMO RESPONDER</Text>
      {pergunta.dicas.map((dica) => (
        <Text key={dica} style={styles.dica}>
          • {dica}
        </Text>
      ))}
      <Text style={[styles.rotulo, styles.rotuloExemplo, { color: cor }]}>EXEMPLO</Text>
      <Text style={styles.exemplo}>“{pergunta.exemplo}”</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  area: {
    flex: 1,
    marginVertical: 16,
  },
  face: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backfaceVisibility: 'hidden',
    backgroundColor: cores.superficie,
    borderRadius: raio * 1.5,
    borderWidth: 3,
    borderBottomWidth: 6,
    padding: 24,
  },
  frente: {
    flex: 1,
    justifyContent: 'center',
  },
  verso: {
    flex: 1,
  },
  rotulo: {
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 1.5,
    marginBottom: 12,
  },
  centro: {
    textAlign: 'center',
  },
  rotuloExemplo: {
    marginTop: 16,
  },
  pergunta: {
    fontSize: 26,
    fontWeight: '800',
    color: cores.texto,
    textAlign: 'center',
    lineHeight: 34,
  },
  instrucao: {
    fontSize: 15,
    color: cores.textoSuave,
    textAlign: 'center',
    marginTop: 24,
  },
  dica: {
    fontSize: 16,
    lineHeight: 23,
    color: cores.texto,
    marginBottom: 8,
  },
  exemplo: {
    fontSize: 15,
    lineHeight: 22,
    fontStyle: 'italic',
    color: cores.textoSuave,
  },
});
