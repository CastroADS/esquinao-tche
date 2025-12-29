"use client"

interface Props {
  adicionarAoCarrinho: (nome: string, preco: number) => void;
}

export default function AcaiG10({ adicionarAoCarrinho }: Props) {
  // Dados extraídos diretamente do PDF 
  const acais = [
    { 
      nome: '300ML', 
      preco: 15.00, 
      desc: 'POLPA NORTE - COMPLEMENTOS GRÁTIS' 
    },
    { 
      nome: '500ML', 
      preco: 20.00, 
      desc: 'POLPA NORTE - COMPLEMENTOS GRÁTIS' 
    }
  ];

  return (
    <div className="p-2 animate-in slide-in-from-right duration-300 space-y-3">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {acais.map((item, index) => (
          <button
            key={index}
            onClick={() => adicionarAoCarrinho('AÇAÍ ' + item.nome, item.preco)}
            className="w-full bg-zinc-900 p-6 rounded-2xl border-l-8 border-purple-600 flex flex-col justify-between text-left active:scale-95 transition-all shadow-lg group"
          >
            <div>
              <div className="flex justify-between items-start">
                <p className="font-black text-[20px] text-white italic uppercase group-active:text-purple-400">
                  AÇAÍ {item.nome}
                </p>
                <span className="text-[10px] bg-purple-600 text-white font-black px-2 py-0.5 rounded italic">
                  POLPA NORTE
                </span>
              </div>
              <p className="text-[11px] font-bold text-zinc-500 mt-2 leading-tight uppercase italic">
                {item.desc} 
              </p>
            </div>
            <div className="mt-6 flex justify-between items-end">
              <p className="text-purple-500 font-black text-3xl italic tracking-tighter">
                R$ {item.preco.toFixed(2)} 
              </p>
              <span className="text-[9px] text-zinc-400 font-black uppercase italic border border-zinc-800 px-2 py-1 rounded">
                MONTE DO SEU JEITO
              </span>
            </div>
          </button>
        ))}
      </div>
      
      {/* Lista de Complementos Grátis para conferência do atendente  */}
      <div className="bg-purple-900/10 border border-purple-500/20 p-4 rounded-xl">
        <p className="text-purple-400 text-[15px] font-black uppercase italic mb-2 tracking-widest text-center">
          Complementos Disponíveis (Grátis):
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-[12px] text-zinc-400 font-bold uppercase italic text-center">
          <span>Leite Condensado</span>
          <span>Creme Ninho</span>
          <span>Creme Avelã</span>
          <span>Ovomaltine</span>
          <span>Leite em Pó</span>
          <span>Chocoball</span>
          <span>Granola</span>
          <span>Paçoca</span>
          <span>Banana</span>
          <span>Morango</span>
        </div>
      </div>
    </div>
  );
}