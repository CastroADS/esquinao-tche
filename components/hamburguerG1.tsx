'use client';

interface G1Props {
  onAdicionar: (nome: string, preco: number) => void;
}

// O segredo está nessas duas palavras: "export default"
export default function HamburguerG1({ onAdicionar }: G1Props) {
  const lanchesG1 = [
    { n: 'Turbo Clásico', p: 28 },
    { n: 'Turbulência', p: 30 },
    { n: 'Turbo Cheddar', p: 35 },
    { n: "Kid's Júnior", p: 20 },
  ];

  return (
    <div className="mb-8">
      <h2 className="text-2xl font-black italic text-red-600 mb-6 border-b-4 border-red-600 inline-block">
        HAMBÚRGUER'S 
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {lanchesG1.map((h) => (
          <button
            key={h.n}
            onClick={() => onAdicionar(h.n, h.p)}
            className="bg-[#141414] p-6 rounded-2xl border-2 border-neutral-800 hover:border-red-600 transition-all text-left group"
          >
            <span className="block text-xs font-bold text-gray-500 group-hover:text-red-400 transition-colors">
              {h.n}
            </span>
            <span className="text-2xl font-black italic text-white">
              R$ {h.p.toFixed(2)}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}