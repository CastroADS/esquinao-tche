"use client"

import { useState } from 'react';

interface Props {
  adicionarAoCarrinho: (nome: string, preco: number) => void;
}

export default function SobremesasG12({ adicionarAoCarrinho }: Props) {
  // Estado para controlar qual item está selecionando o sabor
  const [selecionandoSabor, setSelecionandoSabor] = useState<string | null>(null);

  const opcoes = [
    { id: 'CASCÃO', nome: 'SORVETE CASCÃO', preco: 8.00, emoji: '🍦', sabores: ['CHOCOLATE', 'CREME', 'MISTO'], cor: 'border-orange-400' },
    { id: 'COPINHO', nome: 'SORVETE COPINHO', preco: 5.00, emoji: '🍨', sabores: ['CHOCOLATE', 'CREME', 'MISTO'], cor: 'border-blue-300' },
    { id: 'MS300', nome: 'MILKSHAKE 300ML', preco: 15.00, emoji: '🥤', sabores: ['CHOCOLATE', 'MORANGO', 'OVOMALTINE'], cor: 'border-pink-500' },
    { id: 'MS500', nome: 'MILKSHAKE 500ML', preco: 20.00, emoji: '🥤', sabores: ['CHOCOLATE', 'MORANGO', 'OVOMALTINE'], cor: 'border-pink-600' },
  ];

  const selecionarSabor = (nomeBase: string, sabor: string, preco: number) => {
    adicionarAoCarrinho(`${nomeBase} (${sabor})`, preco);
    setSelecionandoSabor(null); // Fecha a seleção após escolher
  };

  return (
    <div className="p-2 animate-in fade-in duration-300">
      {!selecionandoSabor ? (
        // TELA INICIAL: ESCOLHE O TIPO
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {opcoes.map((item) => (
            <button
              key={item.id}
              onClick={() => setSelecionandoSabor(item.id)}
              className={`w-full bg-zinc-900 p-6 rounded-2xl border-l-8 ${item.cor} flex justify-between items-center active:scale-95 transition-all shadow-xl h-28`}
            >
              <div className="flex flex-col text-left">
                <span className="font-black text-[20px] text-white italic uppercase">{item.nome}</span>
                <span className="text-white font-black text-2xl italic tracking-tighter">R$ {item.preco.toFixed(2)}</span>
              </div>
              <span className="text-4xl">{item.emoji}</span>
            </button>
          ))}
        </div>
      ) : (
        // TELA DE SABORES: APARECE APÓS CLICAR NO ITEM
        <div className="animate-in zoom-in duration-200">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-black italic text-pink-500 uppercase">
              Escolha o Sabor: {opcoes.find(o => o.id === selecionandoSabor)?.nome}
            </h2>
            <button 
              onClick={() => setSelecionandoSabor(null)}
              className="bg-red-600 px-4 py-2 rounded font-black text-xs italic"
            >
              VOLTAR
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {opcoes.find(o => o.id === selecionandoSabor)?.sabores.map((sabor) => (
              <button
                key={sabor}
                onClick={() => {
                  const item = opcoes.find(o => o.id === selecionandoSabor)!;
                  selecionarSabor(item.nome, sabor, item.preco);
                }}
                className="bg-white text-black p-8 rounded-xl font-black text-xl italic hover:bg-pink-100 active:scale-95 transition-all shadow-lg uppercase border-b-8 border-zinc-300"
              >
                {sabor}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}