import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Botao from '../components/Botao';
import { formatarNota, NOTA_PARA_APROVAR } from '../data/historico';
import { cores, espaco, raio } from '../theme';

// lista de tentativas, a mais recente primeiro
export default function HistoricoScreen({ tentativas, onVoltar }) {
  const recentes = [...tentativas].reverse();

  return (
    <ScrollView contentContainerStyle={styles.conteudo}>
      <Text style={styles.titulo}>Histórico</Text>
      <Text style={styles.subtitulo}>
        Nota de 0 a 10. Aprova quem tira {NOTA_PARA_APROVAR} ou mais.
      </Text>

      {recentes.length === 0 && (
        <Text style={styles.vazio}>
          Ninguém treinou ainda. Digite seu nome e escolha um nível na tela inicial.
        </Text>
      )}

      {recentes.map((t, i) => (
        <View key={`${t.data}-${i}`} style={styles.item}>
          <View style={styles.linha}>
            <Text style={styles.nome} numberOfLines={1}>
              {t.nome}
            </Text>
            <Text style={styles.nota}>Nota {formatarNota(t.nota)}</Text>
          </View>
          <View style={styles.linha}>
            <Text style={styles.detalhe}>
              {t.nivel} · {t.acertos} de {t.total} · {formatarData(t.data)}
            </Text>
            <Text style={[styles.selo, { backgroundColor: t.aprovado ? cores.certo : cores.erro }]}>
              {t.aprovado ? 'Aprovado' : 'Reprovado'}
            </Text>
          </View>
        </View>
      ))}

      <Botao titulo="Voltar ao início" variante="contorno" onPress={onVoltar} style={styles.voltar} />
    </ScrollView>
  );
}

// "2026-12-05T17:32:00.000Z" -> "05/12/2026 14:32" (no fuso do celular)
function formatarData(iso) {
  const d = new Date(iso);
  const dois = (n) => String(n).padStart(2, '0');
  return `${dois(d.getDate())}/${dois(d.getMonth() + 1)}/${d.getFullYear()} ${dois(d.getHours())}:${dois(d.getMinutes())}`;
}

const styles = StyleSheet.create({
  conteudo: {
    padding: espaco * 1.5,
    gap: espaco * 0.75,
  },
  titulo: {
    fontSize: 30,
    fontWeight: '900',
    color: cores.texto,
    marginTop: espaco,
  },
  subtitulo: {
    fontSize: 15,
    color: cores.textoSuave,
    marginBottom: espaco / 2,
  },
  vazio: {
    fontSize: 16,
    lineHeight: 23,
    color: cores.texto,
  },
  item: {
    backgroundColor: cores.superficie,
    borderRadius: raio,
    borderWidth: 2,
    borderColor: cores.borda,
    padding: espaco,
    gap: 6,
  },
  linha: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
  },
  nome: {
    flex: 1,
    fontSize: 17,
    fontWeight: '800',
    color: cores.texto,
  },
  nota: {
    fontSize: 17,
    fontWeight: '800',
    color: cores.texto,
  },
  detalhe: {
    flex: 1,
    fontSize: 14,
    color: cores.textoSuave,
  },
  selo: {
    fontSize: 13,
    fontWeight: '800',
    color: '#FFFFFF',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 999,
    overflow: 'hidden',
  },
  voltar: {
    marginTop: espaco,
  },
});
