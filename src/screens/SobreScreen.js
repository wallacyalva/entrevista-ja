import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Botao from '../components/Botao';
import { cores, espaco, raio } from '../theme';

const INTEGRANTES = ['Andrey Felsky', 'Daniel Uesler de Brito', 'Wallacy Alvarenga'];

export default function SobreScreen({ onVoltar }) {
  return (
    <ScrollView contentContainerStyle={styles.conteudo}>
      <Text style={styles.titulo}>Sobre o projeto</Text>

      <View style={styles.bloco}>
        <Text style={styles.blocoTitulo}>Programa Jovem Aprendiz Univali</Text>
        <Text style={styles.texto}>
          É um projeto de extensão da Univali que oferece qualificação gratuita a adolescentes e
          jovens na área administrativa, seguindo a Lei da Aprendizagem (Lei 10.097/2000).
        </Text>
        <Text style={styles.texto}>
          Acontece em Itajaí, Balneário Camboriú, Biguaçu, Florianópolis, Tijucas e São José.
        </Text>
        <Text style={styles.texto}>
          Tem relação com os Objetivos de Desenvolvimento Sustentável da ONU 4 (Educação de
          qualidade) e 8 (Emprego digno e crescimento econômico).
        </Text>
      </View>

      <View style={styles.bloco}>
        <Text style={styles.blocoTitulo}>O EntrevistaJá</Text>
        <Text style={styles.texto}>
          Ajuda quem vai fazer a primeira entrevista de jovem aprendiz: você treina as perguntas
          mais comuns, vê dicas e exemplos de resposta e acompanha o seu progresso.
        </Text>
      </View>

      <View style={styles.bloco}>
        <Text style={styles.blocoTitulo}>Quem fez</Text>
        <Text style={styles.texto}>
          Trabalho 3 de Programação para Dispositivos Móveis da Univali, com o prof. Fernando
          Concatto.
        </Text>
        {INTEGRANTES.map((nome) => (
          <Text key={nome} style={styles.texto}>
            • {nome}
          </Text>
        ))}
      </View>

      <Botao titulo="Voltar ao início" variante="contorno" onPress={onVoltar} style={styles.voltar} />
    </ScrollView>
  );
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
    marginTop: espaco,
  },
  bloco: {
    backgroundColor: cores.superficie,
    borderRadius: raio,
    borderWidth: 2,
    borderColor: cores.borda,
    padding: espaco,
    gap: 8,
  },
  blocoTitulo: {
    fontSize: 17,
    fontWeight: '800',
    color: cores.primaria,
  },
  texto: {
    fontSize: 15,
    lineHeight: 22,
    color: cores.texto,
  },
  voltar: {
    marginTop: espaco / 2,
  },
});
