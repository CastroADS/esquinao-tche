"use client"

interface Props {
  adicionarAoCarrinho: (nome: string, preco: number) => void;
}

export default function XisG3({ adicionarAoCarrinho }: Props) {
  const listaXis = [
    { nome: 'X-CARNE', preco: 25.00 },
    { nome: 'X-FRANGO', preco: 28.00 },
    { nome: 'X-CALABRESA', preco: 28.00 },
    { nome: 'X-CORAÇÃO', preco: 32.00 },
    { nome: 'X-STROGONOFF', preco: 35.00 },
    { nome: 'X-TUDO', preco: 38.00 },
  ];

  return (
    <div className="p-2 animate-in slide-in-from-right duration-300">
      <div className="grid grid-cols-2 gap-2">
        {listaXis.map((xis, index) => (
          <button
            key={index}
            // AGORA SÓ ENVIA O NOME E PREÇO. 
            // O Page.tsx identifica que é G3 e carrega a receita e adicionais certos!
            onClick={() => adicionarAoCarrinho(xis.nome, xis.preco)}
            className="bg-zinc-900 p-4 rounded-xl border-b-4 border-orange-600 active:scale-95 transition-all text-left flex flex-col justify-between h-24"
          >
            <span className="font-black text-[12px] leading-tight uppercase italic text-white">
              {xis.nome}
            </span>
            <span className="text-yellow-400 font-black text-lg italic leading-none">
              R$ {xis.preco.toFixed(2)}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}