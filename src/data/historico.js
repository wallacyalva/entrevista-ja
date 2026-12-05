import { File, Paths } from 'expo-file-system';
import { Platform } from 'react-native';
import { SALVAR_EM_MEMORIA } from '../config';

// histórico das tentativas (ver SALVAR_EM_MEMORIA em src/config.js)
const NOME_DO_ARQUIVO = 'tentativas.json';

function usaArquivo() {
  if (SALVAR_EM_MEMORIA) return false;
  if (Platform.OS === 'web') return false;
  return true;
}

export const NOTA_PARA_APROVAR = 6; // nota de 0 a 10

export function criarTentativa(nome, nivel, acertos, total) {
  const nota = Math.round((acertos / total) * 100) / 10; // 0 a 10, com uma casa decimal
  return {
    nome,
    nivel: nivel.titulo,
    acertos,
    total,
    nota,
    aprovado: nota >= NOTA_PARA_APROVAR,
    data: new Date().toISOString(),
  };
}

// 8 -> "8,0"
export function formatarNota(nota) {
  return nota.toFixed(1).replace('.', ',');
}

function arquivo() {
  return new File(Paths.document, NOME_DO_ARQUIVO);
}

export async function carregarTentativas() {
  if (!usaArquivo()) return [];
  try {
    const f = arquivo();
    if (!f.exists) return [];
    return JSON.parse(await f.text());
  } catch (erro) {
    console.warn('Não deu para ler o histórico:', erro);
    return [];
  }
}

export async function salvarTentativas(tentativas) {
  if (!usaArquivo()) return;
  try {
    await arquivo().write(JSON.stringify(tentativas, null, 2));
  } catch (erro) {
    console.warn('Não deu para salvar o histórico:', erro);
  }
}
