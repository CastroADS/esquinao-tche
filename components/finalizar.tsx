import { Ingrediente } from './comanda';

export type Destino = 'CHAPA' | 'COPA' | 'CARDOG';
export type StatusPedido = 'LANÇADO' | 'PREPARANDO' | 'PRONTO' | 'ENTREGUE';

export interface ItemPedido {
  id: number;
  nome: string;
  preco: number;
  categoria: string;
  destino: Destino;
  removidos: Ingrediente[];
  adicionais: Ingrediente[];
  observacao?: string;
}

export interface PedidoFinalizado {
  id: string;
  numero: number;
  horario: string;
  status: StatusPedido;
  itens: ItemPedido[];
  total: number;
}

// ENGRENAGEM: Define para onde vai cada item do Esquinão
export const processarDestino = (nome: string, categoria: string): Destino => {
  const n = nome.toUpperCase();
  const c = categoria.toUpperCase();

  // Regra da Copa (Açaí, Sobremesas, Bebidas e Krep)
  if (['G10', 'G11', 'G12', 'BEB'].includes(c)) return 'COPA';
  
  // Regra do CarDog (Somente Dogs Abertos/Linguiça)
  if (c === 'G4' && (n.includes('ABERTO') || n.includes('LINGUIÇA'))) return 'CARDOG';
  
  // Regra da Chapa (Burgers, Xis, Dog Prensado, Pastel, etc.)
  return 'CHAPA';
};

// ENGRENAGEM: Som de Notificação
export const tocarAlerta = () => {
  try {
    const audio = new Audio('/notificacao.mp3');
    audio.play();
  } catch (e) {
    console.log("Aguardando interação do usuário para tocar som.");
  }
};