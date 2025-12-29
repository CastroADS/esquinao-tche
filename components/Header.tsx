'use client';

export function HeaderEsquinao({ titulo }: { titulo: string }) {
  return (
    <div className="flex flex-col items-center mb-10 text-center">
      <h1 className="text-5xl font-black italic tracking-tighter text-red-600 leading-none">
        ESQUINÃO <span className="text-white text-3xl uppercase font-black">DO TCHÊ</span>
      </h1>
      <p className="text-zinc-500 font-bold tracking-[0.4em] text-[10px] mt-2 leading-none uppercase italic">
        {titulo}
      </p>
    </div>
  );
}