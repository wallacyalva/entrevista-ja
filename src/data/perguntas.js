import { cores } from '../theme';
import facil from './facil.json';
import medio from './medio.json';
import dificil from './dificil.json';

export const NIVEIS = [
  { id: 'facil', titulo: 'Fácil', descricao: 'Para quebrar o gelo', cor: cores.facil },
  { id: 'medio', titulo: 'Médio', descricao: 'Mostre que você se preparou', cor: cores.medio },
  { id: 'dificil', titulo: 'Difícil', descricao: 'As perguntas que mais assustam', cor: cores.dificil },
];

// junta as perguntas dos três arquivos e coloca o nível
export const PERGUNTAS = [
  ...facil.map((p) => ({ ...p, nivel: 'facil' })),
  ...medio.map((p) => ({ ...p, nivel: 'medio' })),
  ...dificil.map((p) => ({ ...p, nivel: 'dificil' })),
];

export function perguntasDoNivel(nivelId) {
  return PERGUNTAS.filter((p) => p.nivel === nivelId);
}

export function buscarNivel(nivelId) {
  return NIVEIS.find((n) => n.id === nivelId);
}

// embaralha a lista
export function embaralhar(lista) {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

// Médio e Difícil abrem depois de dominar perguntas do nível anterior
export const PARA_LIBERAR = 3;

export function nivelAnterior(nivelId) {
  const i = NIVEIS.findIndex((n) => n.id === nivelId);
  return i > 0 ? NIVEIS[i - 1] : null;
}

export function liberarNiveis(liberados, dominadas) {
  return NIVEIS.filter((nivel) => {
    if (liberados.includes(nivel.id)) return true;
    const anterior = nivelAnterior(nivel.id);
    if (!anterior) return true;
    const feitas = perguntasDoNivel(anterior.id).filter((p) => dominadas.includes(p.id)).length;
    return feitas >= PARA_LIBERAR;
  }).map((nivel) => nivel.id);
}
