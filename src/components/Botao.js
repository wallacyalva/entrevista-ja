import { Pressable, StyleSheet, Text } from 'react-native';
import { cores, raio } from '../theme';

// variante: 'cheio' ou 'contorno'
export default function Botao({ titulo, onPress, cor = cores.primaria, variante = 'cheio', style }) {
  const cheio = variante === 'cheio';

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.botao,
        { borderColor: cor, backgroundColor: cheio ? cor : cores.superficie },
        style,
        pressed && styles.pressionado,
      ]}
    >
      <Text style={[styles.texto, { color: cheio ? '#FFFFFF' : cor }]}>{titulo}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  botao: {
    borderWidth: 2,
    borderRadius: raio,
    paddingVertical: 14,
    paddingHorizontal: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressionado: {
    opacity: 0.85,
    transform: [{ scale: 0.97 }],
  },
  texto: {
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'center',
  },
});
