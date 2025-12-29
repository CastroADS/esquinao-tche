"use client"

interface Props {
  adicionarAoCarrinho: (nome: string, preco: number) => void;
}

export default function TorreG9({ adicionarAoCarrinho }: Props) {
  const torres = [
    { 
      nome: 'TURBULÊNCIA', 
      preco: 85.00, 
      desc: 'CORAÇÃO, QUEIJO E BATATA' 
    },
    { 
      nome: 'TURBINADO', 
      preco: 85.00, 
      desc: 'BACON, QUEIJO E BATATA' 
    },
    { 
      nome: 'TURBO CLÁSICO', 
      preco: 85.00, 
      desc: 'STROGONOFF, QUEIJO E BATATA' 
    },
    { 
      nome: 'TURBO', 
      preco: 85.00, 
      desc: 'FRANGO, QUEIJO E BATATA' 
    },
    { 
      nome: 'TURBO CHEDDAR', 
      preco: 85.00, 
      desc: 'CALABRESA, CHEDDAR E BATATA' 
    },
    { 
      nome: 'MAX TURBO', 
      preco: 100.00, 
      desc: 'CALABRESA, FRANGO, BACON, TIRAS DE CARNE, CORAÇÃO, QUEIJO E BATATA' 
    },
  ];

  return (
    <div className="p-2 animate-in slide-in-from-right duration-300 space-y-3">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {torres.map((item, index) => (
          <button
            key={index}
            onClick={() => adicionarAoCarrinho('TORRE ' + item.nome, item.preco)}
            className="w-full bg-zinc-900 p-5 rounded-2xl border-l-8 border-amber-500 flex flex-col justify-between text-left active:scale-95 transition-all shadow-lg group h-full"
          >
            <div>
              <p className="font-black text-[16px] text-white italic uppercase group-active:text-amber-400">
                {item.nome}
              </p>
              <p className="text-[10px] font-bold text-zinc-500 mt-2 leading-tight uppercase italic font-sans">
                {item.desc}
              </p>
            </div>
            <div className="mt-4 flex justify-between items-end">
              <p className="text-amber-500 font-black text-2xl italic tracking-tighter">
                R$ {item.preco.toFixed(2)}
              </p>
              <span className="text-[9px] text-zinc-400 font-black uppercase italic border border-zinc-700 px-2 py-1 rounded">
                G9 TORRE
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}