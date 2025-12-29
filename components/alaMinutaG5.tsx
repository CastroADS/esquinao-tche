"use client"

interface Props {
  adicionarAoCarrinho: (nome: string, preco: number) => void;
}

export default function AlaMinutaG5({ adicionarAoCarrinho }: Props) {
  const pratos = [
    { nome: 'À LA MINUTA CARNE', preco: 35.00 },
    { nome: 'À LA MINUTA CHULETA', preco: 35.00 },
    { nome: 'À LA MINUTA FRANGO', preco: 30.00 },
    { nome: 'CARNE À MILANESA', preco: 40.00 },
    { nome: 'FRANGO À MILANESA', preco: 35.00 },
    { nome: 'STROGONOFF', preco: 40.00 },
    { nome: 'PEIXE À MILANESA', preco: 40.00 },
  ];

  return (
    <div className="p-2 animate-in slide-in-from-right duration-300">
      <div className="grid grid-cols-1 gap-3">
        {pratos.map((prato, index) => (
          <button
            key={index}
            onClick={() => adicionarAoCarrinho(prato.nome, prato.preco)}
            className="bg-zinc-900 p-5 rounded-2xl border-l-8 border-blue-600 flex justify-between items-center active:scale-95 transition-all shadow-lg group"
          >
            <div className="text-left">
              <p className="font-black text-sm uppercase text-white group-active:text-yellow-400">
                {prato.nome}
              </p>
              <p className="text-[10px] font-bold text-zinc-500 mt-1 italic uppercase">
                ARROZ, FEIJÃO, OVO, FRITAS, TOMATE E ALFACE
              </p>
            </div>
            <div className="flex flex-col items-end">
              <p className="text-blue-500 font-black text-xl italic leading-none">
                R$ {prato.preco.toFixed(2)}
              </p>
              <span className="text-[10px] text-green-500 font-black mt-2 italic uppercase">LANÇAR PRATO →</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}