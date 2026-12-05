import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import BarraProgresso from '../components/BarraProgresso';
import Botao from '../components/Botao';
import { NIVEIS, nivelAnterior, PARA_LIBERAR, perguntasDoNivel } from '../data/perguntas';
import { cores, espaco, raio } from '../theme';

// tela inicial: nome, níveis e progresso
export default function InicioScreen({
  nome,
  onMudarNome,
  dominadas,
  liberados,
  onEscolherNivel,
  onVerHistorico,
  onVerSobre,
}) {
  const xp = dominadas.length * 10; // 10 XP por pergunta dominada
  const [pedirNome, setPedirNome] = useState(false);
  const semNome = nome.trim() === '';

  function escolher(nivelId) {
    if (semNome) {
      setPedirNome(true);
      return;
    }
    onEscolherNivel(nivelId);
  }

  return (
    <ScrollView contentContainerStyle={styles.conteudo} keyboardShouldPersistTaps="handled">
      <View style={styles.topo}>
        <Text style={styles.titulo}>EntrevistaJá</Text>
        <View style={styles.xp} accessible accessibilityLabel={`Você tem ${xp} XP`}>
          <Text style={styles.xpTexto}>{xp} XP</Text>
        </View>
      </View>
      <Text style={styles.subtitulo}>
        Treine as perguntas mais comuns em entrevistas para jovem aprendiz. Escolha um nível para
        começar.
      </Text>

      <View style={styles.campo}>
        <Text style={styles.campoRotulo}>Seu nome</Text>
        <TextInput
          value={nome}
          onChangeText={onMudarNome}
          placeholder="Digite seu nome"
          placeholderTextColor={cores.textoSuave}
          autoCapitalize="words"
          maxLength={40}
          accessibilityLabel="Seu nome"
          style={[styles.campoEntrada, pedirNome && semNome && styles.campoEntradaErro]}
        />
        {pedirNome && semNome && <Text style={styles.aviso}>Digite seu nome para começar.</Text>}
      </View>

      {NIVEIS.map((nivel) => {
        const perguntas = perguntasDoNivel(nivel.id);
        const feitas = perguntas.filter((p) => dominadas.includes(p.id)).length;
        const bloqueado = !liberados.includes(nivel.id);
        const descricao = bloqueado
          ? `Domine ${PARA_LIBERAR} perguntas do nível ${nivelAnterior(nivel.id).titulo} para abrir.`
          : nivel.descricao;

        return (
          <Pressable
            key={nivel.id}
            onPress={() => escolher(nivel.id)}
            disabled={bloqueado}
            accessibilityRole="button"
            accessibilityState={{ disabled: bloqueado }}
            accessibilityLabel={
              bloqueado
                ? `Nível ${nivel.titulo}, bloqueado. ${descricao}`
                : `Nível ${nivel.titulo}, ${feitas} de ${perguntas.length} dominadas`
            }
            style={({ pressed }) => [
              styles.nivel,
              { borderColor: nivel.cor },
              bloqueado && styles.bloqueado,
              pressed && styles.pressionado,
            ]}
          >
            <View style={styles.nivelTopo}>
              <Text style={[styles.nivelTitulo, { color: nivel.cor }]}>{nivel.titulo}</Text>
              {bloqueado ? (
                <Text style={styles.cadeado}>🔒</Text>
              ) : (
                <Text style={styles.nivelContagem}>
                  {feitas}/{perguntas.length}
                </Text>
              )}
            </View>
            <Text style={styles.nivelDescricao}>{descricao}</Text>
            {!bloqueado && <BarraProgresso progresso={feitas / perguntas.length} cor={nivel.cor} />}
          </Pressable>
        );
      })}

      <Botao titulo="Ver histórico" variante="contorno" onPress={onVerHistorico} />
      <Botao titulo="Sobre o projeto" variante="contorno" onPress={onVerSobre} />

      <Text style={styles.rodape}>Projeto de extensão: Programa Jovem Aprendiz Univali</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  conteudo: {
    padding: espaco * 1.5,
    gap: espaco,
  },
  topo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: espaco,
  },
  titulo: {
    fontSize: 34,
    fontWeight: '900',
    color: cores.primaria,
  },
  xp: {
    backgroundColor: cores.primaria,
    borderRadius: 999,
    paddingVertical: 6,
    paddingHorizontal: 14,
  },
  xpTexto: {
    fontSize: 16,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  subtitulo: {
    fontSize: 16,
    lineHeight: 23,
    color: cores.textoSuave,
  },
  campo: {
    gap: 6,
    marginBottom: espaco / 2,
  },
  campoRotulo: {
    fontSize: 15,
    fontWeight: '700',
    color: cores.texto,
  },
  campoEntrada: {
    backgroundColor: cores.superficie,
    borderWidth: 2,
    borderColor: cores.borda,
    borderRadius: raio,
    paddingVertical: 12,
    paddingHorizontal: 14,
    fontSize: 16,
    color: cores.texto,
  },
  campoEntradaErro: {
    borderColor: cores.erro,
  },
  aviso: {
    fontSize: 14,
    fontWeight: '600',
    color: cores.erro,
  },
  nivel: {
    backgroundColor: cores.superficie,
    borderRadius: raio,
    borderWidth: 2,
    borderBottomWidth: 5,
    padding: espaco,
    gap: 8,
  },
  pressionado: {
    transform: [{ scale: 0.98 }],
  },
  bloqueado: {
    opacity: 0.55,
  },
  cadeado: {
    fontSize: 22,
  },
  nivelTopo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  nivelTitulo: {
    fontSize: 22,
    fontWeight: '800',
  },
  nivelContagem: {
    fontSize: 15,
    fontWeight: '700',
    color: cores.textoSuave,
  },
  nivelDescricao: {
    fontSize: 15,
    color: cores.texto,
  },
  rodape: {
    fontSize: 13,
    color: cores.textoSuave,
    textAlign: 'center',
    marginTop: espaco,
  },
});
