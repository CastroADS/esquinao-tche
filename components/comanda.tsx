"use client"

// 1. TIPAGEM COMPLETA DOS INGREDIENTES
export type Ingrediente = 
  | 'bife' | 'tiras de carne' | 'queijo' | 'bacon' | 'cheddar' | 'maionese' | 'cebola' 
  | 'alface' | 'tomate' | 'milho' | 'ervilha' | 'batata' | 'refri' 
  | 'pichula' | 'salsicha' | 'ovo' | 'frango' | 'coração' | 'calabresa' | 'strogonoff'
  | 'molho' | 'ketchup' | 'mostarda' | 'batata palha'
  | 'arroz' | 'feijão' | 'chuleta' | 'peixe' | 'catupiry'
  | 'polenta' | 'cebola anéis' | 'ovo codorna' | 'pepino' | 'azeitona'
  // Itens para o G10 (Açaí)
  | 'leite condensado' | 'creme ninho' | 'creme avelã' | 'ovomaltine' 
  | 'leite em pó' | 'chocoball' | 'granola' | 'paçoca' | 'banana' | 'morango';

// 2. DNA DAS RECEITAS
const baseBurguer: Ingrediente[] = ['bife', 'queijo', 'alface', 'tomate', 'maionese'];
const baseXis: Ingrediente[] = ['queijo', 'alface', 'tomate', 'milho', 'ervilha', 'maionese', 'ovo'];
const baseDogPrensado: Ingrediente[] = ['molho', 'milho', 'ervilha','batata palha', 'maionese', 'ketchup', 'mostarda'];
const baseDogAberto: Ingrediente[] = ['molho', 'milho', 'ervilha', 'cebola', 'tomate', 'batata palha', 'maionese', 'ketchup', 'mostarda'];
const baseAlaMinuta: Ingrediente[] = ['arroz', 'feijão', 'ovo', 'batata', 'alface', 'tomate'];
const basePicadao: Ingrediente[] = ['frango', 'bife', 'coração', 'calabresa', 'batata', 'polenta', 'ovo codorna', 'azeitona', 'pepino'];
const baseTorre: Ingrediente[] = ['batata', 'queijo'];

// 3. O CÉREBRO DO SISTEMA (RECEITAS)
export const RECEITAS_SISTEMA: Record<string, Ingrediente[]> = {
  // G1 - BURGERS
  'TURBO CLÁSICO': [...baseBurguer, 'cheddar'],
  'TURBULÊNCIA': [...baseBurguer, 'cebola'],
  'TURBO CHEDDAR': ['bife', 'bife', 'queijo', 'cheddar', 'bacon', 'maionese'],
  "KID'S JÚNIOR": ['bife', 'queijo', 'maionese'],

  // G2 - COMBOS
  'COMBO TURBO CLÁSSICO': [...baseBurguer, 'cheddar', 'batata', 'refri'],
  'COMBO TURBULÊNCIA': [...baseBurguer, 'cebola', 'batata', 'refri'],
  'COMBO TURBO CHEDDAR': ['bife', 'bife', 'queijo', 'cheddar', 'bacon', 'maionese', 'batata', 'refri'],
  "COMBO KID'S JUNIOR": ['bife', 'queijo', 'maionese', 'batata', 'pichula'],

  // G3 - XIS
  'X-CARNE': ['bife', ...baseXis],
  'X-FRANGO': ['frango', ...baseXis],
  'X-CALABRESA': ['calabresa', ...baseXis],
  'X-CORAÇÃO': ['coração', ...baseXis],
  'X-STROGONOFF': ['strogonoff', ...baseXis],
  'X-TUDO': ['bife', 'frango', 'calabresa', 'coração', 'bacon', ...baseXis],

  // G4 - DOGS
  'PRENSADO SIMPLES': ['salsicha', ...baseDogPrensado],
  'PRENSADO DUPLO': ['salsicha', 'salsicha', ...baseDogPrensado],
  'PRENSADO LINGUIÇA': ['calabresa', ...baseDogPrensado],
  'ABERTO SIMPLES': ['salsicha', ...baseDogAberto],
  'ABERTO DUPLO': ['salsicha', 'salsicha', ...baseDogAberto],
  'ABERTO LINGUIÇA': ['calabresa', ...baseDogAberto],

  // G5 - À LA MINUTA
  'À LA MINUTA CARNE': ['bife', ...baseAlaMinuta],
  'À LA MINUTA CHULETA': ['chuleta', ...baseAlaMinuta],
  'À LA MINUTA FRANGO': ['frango', ...baseAlaMinuta],
  'CARNE À MILANESA': ['bife', ...baseAlaMinuta],
  'FRANGO À MILANESA': ['frango', ...baseAlaMinuta],
  'STROGONOFF': ['strogonoff', ...baseAlaMinuta],
  'PEIXE À MILANESA': ['peixe', ...baseAlaMinuta],

  // G7 - PICADÕES
  'PICADÃO (3 PESSOAS)': [...basePicadao],
  'PICADO (2 PESSOAS)': [...basePicadao],
  'PORÇÃO CEBOLA (20 UN)': ['cebola anéis'],
  'PORÇÃO POLENTA (20 UN)': ['polenta'],
  'PORÇÃO BATATA (350G)': ['batata'],

  // G8 - FILÉS
  'TILÁPIA (400G)': ['peixe'],
  'TILÁPIA C/ POLENTA': ['peixe', 'polenta'],
  'TILÁPIA C/ FRITAS': ['peixe', 'batata'],
  'VIOLINHA / FRITAS': ['peixe', 'batata'],
  'PORÇÃO VIOLINHA (300G)': ['peixe'],

  // G9 - TORRES
  'TORRE TURBULÊNCIA': [...baseTorre, 'coração'],
  'TORRE TURBINADO': [...baseTorre, 'bacon'],
  'TORRE TURBO CLÁSICO': [...baseTorre, 'strogonoff'],
  'TORRE TURBO': [...baseTorre, 'frango'],
  'TORRE TURBO CHEDDAR': ['batata', 'calabresa', 'cheddar'], 
  'TORRE MAX TURBO': [...baseTorre, 'calabresa', 'frango', 'bacon', 'tiras de carne', 'coração'],

  // G10 - AÇAÍ
  'AÇAÍ 300ML': [],
  'AÇAÍ 500ML': [],
  'AÇAÍ 700ML': [],
};

// 4. LÓGICA DA ETIQUETA DA CHAPA
// Adicionamos 'adicionais' e 'nomeItem' como parâmetros para lógica do Açaí
export const traduzirParaChapa = (removidos: Ingrediente[], adicionais: Ingrediente[] = [], nomeItem: string = "") => {
  const r = new Set(removidos);
  const avisos: string[] = [];

  // Lógica específica para Açaí (G10)
  if (nomeItem.startsWith('AÇAÍ')) {
    const qtd = adicionais.length;
    if (qtd === 0) return ['AÇAÍ PURO'];
    if (qtd > 3) {
      avisos.push(`${qtd} ITENS (PAGO EXCEDENTE)`);
    } else {
      avisos.push(`${qtd} ITENS (DENTRO DO LIMITE)`);
    }
    return avisos;
  }

  // Lógica padrão para Salgados
  if (r.has('alface') && r.has('tomate')) avisos.push('SEM SALADA');
  if (r.has('milho') && r.has('ervilha')) avisos.push('SEM GRÃOS');
  if (r.has('batata')) avisos.push('SEM BATATA'); 
  if (r.has('batata') && (r.has('refri') || r.has('pichula'))) avisos.push('SÓ O LANCHE');

  return avisos;
};