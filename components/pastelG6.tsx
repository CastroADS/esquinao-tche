"use client"

interface Props {
  adicionarAoCarrinho: (nome: string, preco: number) => void;
}

export default function PastelG6({ adicionarAoCarrinho }: Props) {
  const pasteis = [
    { nome: 'PASTEL CARNE', preco: 15.00 },
    { nome: 'PASTEL CARNE E QUEIJO', preco: 20.00 },
    { nome: 'PASTEL FRANGO', preco: 15.00 },
    { nome: 'PASTEL FRANGO C/ CATUPIRY', preco: 15.00 },
    { nome: 'PASTEL QUEIJO', preco: 15.00 },
    { nome: 'PASTEL CHOCOLATE', preco: 20.00 },
  ];

  return (
    <div className="p-2 animate-in slide-in-from-right duration-300">
      <div className="grid grid-cols-1 gap-2">
        {pasteis.map((item, index) => (
          <button
            key={index}
            onClick={() => adicionarAoCarrinho(item.nome, item.preco)}
            className="bg-zinc-900 p-5 rounded-2xl border-l-8 border-emerald-600 flex justify-between items-center active:scale-95 transition-all shadow-lg group"
          >
            <div className="text-left">
              <span className="font-black text-sm text-white italic uppercase group-active:text-yellow-400">
                {item.nome}
              </span>
              <p className="text-[10px] text-zinc-500 font-bold italic mt-1">FRITO NA HORA</p>
            </div>
            <div className="flex flex-col items-end">
              <span className="text-emerald-500 font-black text-xl italic">
                R$ {item.preco.toFixed(2)}
              </span>
              <span className="text-[10px] text-green-500 font-black mt-2 italic">LANÇAR →</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}