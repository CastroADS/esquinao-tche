"use client"

interface Props {
  adicionarAoCarrinho: (nome: string, preco: number) => void;
}

export default function DogG4({ adicionarAoCarrinho }: Props) {
  const dogsPrensados = [
    { nome: 'PRENSADO SIMPLES', preco: 15.00 },
    { nome: 'PRENSADO DUPLO', preco: 18.00 },
    { nome: 'PRENSADO LINGUIÇA', preco: 20.00 },
  ];

  const dogsAbertos = [
    { nome: 'ABERTO SIMPLES', preco: 15.00 },
    { nome: 'ABERTO DUPLO', preco: 18.00 },
    { nome: 'ABERTO LINGUIÇA', preco: 20.00 },
  ];

  return (
    <div className="p-2 animate-in slide-in-from-right duration-300 space-y-6">
      <div>
        <h3 className="text-orange-500 font-black italic text-xs mb-3 border-l-4 border-orange-500 pl-2 uppercase">🌭 Dogs Prensados</h3>
        <div className="grid grid-cols-1 gap-2">
          {dogsPrensados.map((dog, index) => (
            <button
              key={index}
              onClick={() => adicionarAoCarrinho(dog.nome, dog.preco)}
              className="bg-zinc-900 p-4 rounded-xl border-l-4 border-orange-600 flex justify-between items-center active:scale-95 transition-all shadow-lg"
            >
              <span className="font-black text-[12px] text-white italic uppercase">{dog.nome}</span>
              <span className="text-yellow-400 font-black text-lg italic">R$ {dog.preco.toFixed(2)}</span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-yellow-500 font-black italic text-xs mb-3 border-l-4 border-yellow-500 pl-2 uppercase">📖 Dogs Abertos</h3>
        <div className="grid grid-cols-1 gap-2">
          {dogsAbertos.map((dog, index) => (
            <button
              key={index}
              onClick={() => adicionarAoCarrinho(dog.nome, dog.preco)}
              className="bg-zinc-900 p-4 rounded-xl border-l-4 border-yellow-500 flex justify-between items-center active:scale-95 transition-all shadow-lg"
            >
              <span className="font-black text-[12px] text-white italic uppercase">{dog.nome}</span>
              <span className="text-yellow-400 font-black text-lg italic">R$ {dog.preco.toFixed(2)}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}