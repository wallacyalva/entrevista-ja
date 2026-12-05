import { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import { cores } from '../theme';

// barra de progresso animada (progresso vai de 0 a 1)
export default function BarraProgresso({ progresso, cor = cores.primaria, style }) {
  const valor = Math.min(Math.max(progresso, 0), 1);
  const porcentagem = Math.round(valor * 100);

  const largura = useRef(new Animated.Value(valor)).current;

  useEffect(() => {
    Animated.timing(largura, { toValue: valor, duration: 400, useNativeDriver: false }).start();
  }, [valor, largura]);

  const width = largura.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] });

  return (
    <View
      style={[styles.trilho, style]}
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: 100, now: porcentagem }}
    >
      <Animated.View style={[styles.preenchimento, { width, backgroundColor: cor }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  trilho: {
    height: 14,
    borderRadius: 7,
    backgroundColor: cores.borda,
    overflow: 'hidden',
  },
  preenchimento: {
    height: '100%',
    borderRadius: 7,
  },
});
