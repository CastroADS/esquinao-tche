export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-900 text-white p-6 text-center">
      <h1 className="text-5xl font-black text-yellow-400 mb-2 italic">LANCHES CHAVE</h1>
      <p className="text-slate-400 mb-12 font-bold tracking-widest uppercase">Sistema de Gestão</p>
      
      <div className="flex flex-col gap-6 w-full max-w-sm">
        <button className="bg-red-600 hover:bg-red
        -700 p-8 rounded-2xl text-2xl font-black shadow-xl transition-transform active:scale-95">
          🛒 NOVO PEDIDO
        </button>
        
        <button className="bg-blue-600 hover:bg-blue-700 p-8 rounded-2xl text-2xl font-black shadow-xl transition-transform active:scale-95">
          🔥 VER CHAPA
        </button>
      </div>
    </div>
  )
}