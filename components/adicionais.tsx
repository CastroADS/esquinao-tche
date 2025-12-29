"use client"
import { Ingrediente } from './comanda';

export interface AdicionalInfo {
  key: Ingrediente;
  nome: string;
  preco: number;
}

// 1. LISTA BASE DO BURGER (G1 e G2)
const adicionaisBurguer: AdicionalInfo[] = [
  { key: 'bife', nome: 'Bife', preco: 10 },
  { key: 'queijo', nome: 'Queijo', preco: 5 },
  { key: 'bacon', nome: 'Bacon', preco: 5 },
  { key: 'cheddar', nome: 'Cheddar', preco: 5 },
  { key: 'cebola', nome: 'Cebola', preco: 3 },
  { key: 'alface', nome: 'Alface', preco: 2 },
  { key: 'tomate', nome: 'Tomate', preco: 2 },
  { key: 'maionese', nome: 'Maio Extra', preco: 0 },
];

export const ADICIONAIS_POR_CATEGORIA: Record<string, AdicionalInfo[]> = {
  'G1': [...adicionaisBurguer],

  'G2': [
    ...adicionaisBurguer, 
    { key: 'batata', nome: 'Batata Extra', preco: 8 },
    { key: 'refri', nome: 'Refri Extra', preco: 7 }
  ],

  'G3': [
    { key: 'bife', nome: 'Bife', preco: 10 },
    { key: 'frango', nome: 'Frango', preco: 10 },
    { key: 'coração', nome: 'Coração', preco: 10 },
    { key: 'calabresa', nome: 'Calabresa', preco: 10 },
    { key: 'ovo', nome: 'Ovo', preco: 3 },
    { key: 'queijo', nome: 'Queijo', preco: 5 },
    { key: 'bacon', nome: 'Bacon', preco: 5 },
    { key: 'alface', nome: 'Alface Extra', preco: 2 },
    { key: 'tomate', nome: 'Tomate Extra', preco: 2 },
    { key: 'milho', nome: 'Milho', preco: 2 },
    { key: 'ervilha', nome: 'Ervilha', preco: 2 },
    { key: 'maionese', nome: 'Maio Extra', preco: 0 },
  ],

  'G4': [
    { key: 'salsicha', nome: 'Salsicha Extra', preco: 4 },
    { key: 'calabresa', nome: 'Linguiça Extra', preco: 10 },
    { key: 'queijo', nome: 'Queijo Extra', preco: 5 },
    { key: 'milho', nome: 'Milho Extra', preco: 2 },
    { key: 'ervilha', nome: 'Ervilha Extra', preco: 2 },
    { key: 'batata palha', nome: 'Palha Extra', preco: 2 },
    { key: 'maionese', nome: 'Maio Extra', preco: 0 },
  ],

  'G5': [
    { key: 'bife', nome: 'Bife Extra', preco: 10 },
    { key: 'chuleta', nome: 'Chuleta Extra', preco: 15 },
    { key: 'frango', nome: 'Frango Extra', preco: 10 },
    { key: 'peixe', nome: 'Peixe Extra', preco: 15 },
    { key: 'strogonoff', nome: 'Strogonoff Extra', preco: 12 },
    { key: 'arroz', nome: 'Arroz Extra', preco: 5 },
    { key: 'feijão', nome: 'Feijão Extra', preco: 5 },
    { key: 'ovo', nome: 'Ovo Extra', preco: 3 },
    { key: 'batata', nome: 'Fritas Extra', preco: 8 },
  ],

  'G7': [
    { key: 'bife', nome: 'Iscas Carne (100g)', preco: 20 },
    { key: 'frango', nome: 'Frango (100g)', preco: 15 },
    { key: 'coração', nome: 'Coração (100g)', preco: 20 },
    { key: 'calabresa', nome: 'Calabresa Extra', preco: 15 },
    { key: 'batata', nome: 'Batata Extra', preco: 15 },
    { key: 'polenta', nome: 'Polenta Extra', preco: 15 },
    { key: 'cebola anéis', nome: 'Cebola Extra', preco: 15 },
    { key: 'ovo codorna', nome: 'Ovos Codorna', preco: 10 },
  ],

  'G8': [
    { key: 'peixe', nome: 'Peixe Extra', preco: 25 },
    { key: 'batata', nome: 'Batata Extra', preco: 15 },
  ],

  'G9': [
    { key: 'tiras de carne', nome: 'Carne Extra', preco: 15 },
    { key: 'frango', nome: 'Frango Extra', preco: 12 },
    { key: 'bacon', nome: 'Bacon Extra', preco: 10 },
    { key: 'coração', nome: 'Coração Extra', preco: 15 },
    { key: 'calabresa', nome: 'Calabresa Extra', preco: 10 },
    { key: 'queijo', nome: 'Queijo Extra', preco: 8 },
    { key: 'cheddar', nome: 'Cheddar Extra', preco: 8 },
    { key: 'batata', nome: 'Batata Extra', preco: 15 },
  ],

  'G10': [
    { key: 'leite condensado', nome: 'Leite Condensado', preco: 0 },
    { key: 'creme ninho', nome: 'Creme Ninho', preco: 0 },
    { key: 'creme avelã', nome: 'Creme Avelã', preco: 0 },
    { key: 'ovomaltine', nome: 'Ovomaltine', preco: 0 },
    { key: 'leite em pó', nome: 'Leite em Pó', preco: 0 },
    { key: 'chocoball', nome: 'Chocoball', preco: 0 },
    { key: 'granola', nome: 'Granola', preco: 0 },
    { key: 'paçoca', nome: 'Paçoca', preco: 0 },
    { key: 'banana', nome: 'Banana', preco: 0 },
    { key: 'morango', nome: 'Morango', preco: 0 },
  ]
};

// 2. TABELA DE PREÇOS GLOBAL (Soma no Carrinho)
export const PRECOS_ADICIONAIS: Record<string, number> = {
  // Carnes e Proteínas
  'bife': 10, 
  'tiras de carne': 15, 
  'frango': 10, 
  'coração': 10, 
  'calabresa': 10, 
  'strogonoff': 12,
  'chuleta': 15, 
  'peixe': 15, 
  'salsicha': 4,
  'ovo': 3,
  'ovo codorna': 10,

  // Queijos e Complementos Pesados
  'queijo': 5, 
  'bacon': 5, 
  'cheddar': 5, 
  'catupiry': 8,
  'batata': 8, // Preço base da batata adicional

  // Acompanhamentos Pratos
  'arroz': 5, 
  'feijão': 5,
  'polenta': 15, 
  'cebola anéis': 15,

  // Vegetais e Grãos
  'cebola': 3, 
  'milho': 2, 
  'ervilha': 2, 
  'batata palha': 2, 
  'alface': 2, 
  'tomate': 2,
  'pepino': 8, 
  'azeitona': 8,

  // Bebidas
  'refri': 7, 
  'pichula': 5,

  // Molhos (Geralmente 0)
  'maionese': 0, 
  'ketchup': 0, 
  'mostarda': 0, 
  'molho': 0,

  // Acompanhamentos Açaí (G10)
  'leite condensado': 0, 'creme ninho': 0, 'creme avelã': 0, 'ovomaltine': 0,
  'leite em pó': 0, 'chocoball': 0, 'granola': 0, 'paçoca': 0, 'banana': 0, 'morango': 0
};