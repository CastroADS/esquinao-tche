"use client"

interface Props {
  adicionarAoCarrinho: (nome: string, preco: number) => void;
}

export default function ComboG2({ adicionarAoCarrinho }: Props) {
  const combos = [
    { nome: 'COMBO TURBO CLÁSSICO', preco: 38.00, cor: 'border-pink-600' },
    { nome: 'COMBO TURBULÊNCIA', preco: 40.00, cor: 'border-pink-600' },
    { nome: 'COMBO TURBO CHEDDAR', preco: 45.00, cor: 'border-pink-600' },
    { nome: "COMBO KID'S JUNIOR", preco: 35.00, cor: 'border-blue-400' }
  ]

  return (
    <div className="p-2 animate-in slide-in-from-right duration-300">
      <div className="grid grid-cols-1 gap-3">
        {combos.map((combo, index) => (
          <button
            key={index}
            // Envia o nome limpo. A lógica de remover Batata/Refri agora é no Carrinho!
            onClick={() => adicionarAoCarrinho(combo.nome, combo.preco)}
            className={`bg-zinc-900 p-5 rounded-2xl border-l-8 ${combo.cor} flex justify-between items-center active:scale-95 transition-all shadow-lg group`}
          >
            <div className="text-left">
              <p className="font-black text-sm uppercase leading-tight text-white group-active:text-yellow-400">
                {combo.nome}
              </p>
              <div className="flex gap-2 mt-1">
                 <span className="text-[10px] font-bold text-zinc-500 uppercase italic">
                   + Batata + Bebida
                 </span>
              </div>
            </div>
            <div className="flex flex-col items-end">
              <p className="text-yellow-400 font-black text-xl leading-none italic">
                R$ {combo.preco.toFixed(2)}
              </p>
              <span className="text-[10px] text-green-500 font-black mt-1 italic">
                LANÇAR NO PEDIDO →
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}