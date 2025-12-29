"use client"

interface Props {
  adicionarAoCarrinho: (nome: string, preco: number) => void;
}

export default function FilesG8({ adicionarAoCarrinho }: Props) {
  const itens = [
    { 
      nome: 'TILÁPIA (400G)', 
      preco: 65.00, 
      desc: '400G DE FILÉ DE TILÁPIA EMPANADO (APENAS O PEIXE)' 
    },
    { 
      nome: 'TILÁPIA C/ POLENTA', 
      preco: 85.00, 
      desc: '300G DE FILÉ DE TILÁPIA E 300G DE POLENTA FRITA' 
    },
    { 
      nome: 'TILÁPIA C/ FRITAS', 
      preco: 85.00, 
      desc: '300G DE FILÉ DE TILÁPIA E 300G DE BATATA FRITA' 
    },
    { 
      nome: 'VIOLINHA / FRITAS', 
      preco: 60.00, 
      desc: '300G DE FILÉ DE VIOLINHA EMPANADO E 300G DE BATATA FRITA' 
    },
    { 
      nome: 'PORÇÃO VIOLINHA (300G)', 
      preco: 45.00, 
      desc: 'APENAS O FILÉ DE VIOLINHA EMPANADO (SEM ACOMPANHAMENTOS)' 
    },
  ];

  return (
    <div className="p-2 animate-in slide-in-from-right duration-300 space-y-3">
      <div className="grid grid-cols-1 gap-3">
        {itens.map((item, index) => (
          <button
            key={index}
            onClick={() => adicionarAoCarrinho(item.nome, item.preco)}
            className="w-full bg-zinc-900 p-5 rounded-2xl border-l-8 border-cyan-500 flex justify-between items-center active:scale-95 transition-all shadow-lg group"
          >
            <div className="text-left flex-1 pr-4">
              <p className="font-black text-[15px] text-white italic uppercase group-active:text-cyan-400">
                {item.nome}
              </p>
              <p className="text-[10px] font-bold text-zinc-500 mt-1 leading-tight uppercase italic font-sans">
                {item.desc}
              </p>
            </div>
            <div className="text-right">
              <p className="text-cyan-500 font-black text-xl italic tracking-tighter">
                R$ {item.preco.toFixed(2)}
              </p>
              <span className="text-[9px] text-green-500 font-black uppercase italic">LANÇAR G8</span>
            </div>
          </button>
        ))}
      </div>
      
      {/* Aviso visual para o caixa */}
      <div className="bg-cyan-950/30 border border-cyan-900 p-3 rounded-xl">
        <p className="text-[10px] text-cyan-500 font-bold text-center uppercase italic">
          💡 Dica: Após lançar, use os adicionais para Polenta, Cebola ou Pepino Extra se necessário.
        </p>
      </div>
    </div>
  );
}