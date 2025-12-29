"use client"

interface Props {
  adicionarAoCarrinho: (nome: string, preco: number) => void;
}

export default function PicadaoG7({ adicionarAoCarrinho }: Props) {
  const itens = [
    { 
      nome: 'PICADÃO (3 PESSOAS)', 
      preco: 150.00, 
      desc: '100G FRANGO, 100G CARNE, 100G CORAÇÃO, 100G CALABRESA, 350G BATATA, 350G POLENTA, 10 OVO CODORNA, 10 AZEITONA, 5 PEPINO.' 
    },
    { 
      nome: 'PICADO (2 PESSOAS)', 
      preco: 105.00, 
      desc: '50G FRANGO, 50G CARNE, 50G CORAÇÃO, 50G CALABRESA, 180G BATATA, 180G POLENTA, 5 OVO CODORNA, 5 AZEITONA, 5 PEPINO.' 
    },
    { nome: 'PORÇÃO CEBOLA (20 UN)', preco: 30.00, desc: '20 UNIDADES DE ANÉIS DE CEBOLA' },
    { nome: 'PORÇÃO POLENTA (20 UN)', preco: 30.00, desc: '20 UNIDADES DE POLENTA FRITA' },
    { nome: 'PORÇÃO BATATA (350G)', preco: 30.00, desc: '350 GRAMAS DE BATATA FRITA' },
  ];

  return (
    <div className="p-2 animate-in slide-in-from-right duration-300 space-y-3">
      {itens.map((item, index) => (
        <button
          key={index}
          onClick={() => adicionarAoCarrinho(item.nome, item.preco)}
          className="w-full bg-zinc-900 p-5 rounded-2xl border-l-8 border-orange-600 flex justify-between items-center active:scale-95 transition-all shadow-lg group"
        >
          <div className="text-left flex-1 pr-4">
            <p className="font-black text-[14px] text-white italic uppercase group-active:text-yellow-400">
              {item.nome}
            </p>
            <p className="text-[9px] font-bold text-zinc-500 mt-1 leading-tight uppercase italic">
              {item.desc}
            </p>
          </div>
          <div className="text-right">
            <p className="text-orange-500 font-black text-xl italic tracking-tighter">
              R$ {item.preco.toFixed(2)}
            </p>
            <span className="text-[9px] text-green-500 font-black uppercase italic">LANÇAR G7</span>
          </div>
        </button>
      ))}
    </div>
  );
}