"use client"

interface Props {
  adicionarAoCarrinho: (nome: string, preco: number) => void;
}

export default function Bebidas({ adicionarAoCarrinho }: Props) {
  const listaBebidas = [
    { nome: 'ÁGUA MINERAL', preco: 5.00, emoji: '💧', cor: 'border-blue-400' },
    { nome: 'REFRI LATA', preco: 7.00, emoji: '🥤', cor: 'border-red-500' },
    { nome: 'REFRI 600ML', preco: 10.00, emoji: '🍼', cor: 'border-red-600' },
    { nome: 'REFRI 2 LITROS', preco: 15.00, emoji: '🍾', cor: 'border-red-700' },
    { nome: 'SUCO LATA', preco: 8.00, emoji: '🧃', cor: 'border-orange-500' },
    { nome: 'CERVEJA LATA', preco: 8.00, emoji: '🍺', cor: 'border-yellow-500' },
    { nome: 'CERVEJA GARRAFA', preco: 15.00, emoji: '🍻', cor: 'border-yellow-600' },
    { nome: 'ENERGÉTICO', preco: 12.00, emoji: '⚡', cor: 'border-purple-500' },
    { nome: 'H2O', preco: 8.00, emoji: '🍋', cor: 'border-green-400' },
    { nome: 'SCHWEPPES', preco: 8.00, emoji: '🍹', cor: 'border-yellow-400' },
    { nome: 'SMIRNOFF ICE', preco: 15.00, emoji: '🧊', cor: 'border-slate-300' },
  ];

  return (
    <div className="p-2 animate-in fade-in duration-300">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {listaBebidas.map((bebida, index) => (
          <button
            key={index}
            onClick={() => adicionarAoCarrinho(bebida.nome, bebida.preco)}
            className={`w-full bg-zinc-900 p-4 rounded-xl border-l-4 ${bebida.cor} flex flex-col justify-between text-left active:scale-95 transition-all shadow-md h-28 group`}
          >
            <div className="flex justify-between items-start w-full">
              <span className="font-black text-[18px] text-white italic leading-tight group-hover:text-yellow-400 transition-colors">
                {bebida.nome}
              </span>
              <span className="text-xl">{bebida.emoji}</span>
            </div>
            
            <span className="text-white font-black text-2xl italic tracking-tighter">
              R$ {bebida.preco.toFixed(2)}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}