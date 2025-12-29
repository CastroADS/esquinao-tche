'use client';
import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';

export default function ConcluidosPage() {
  const [pedidos, setPedidos] = useState<any[]>([]);
  const [pedidoSelecionado, setPedidoSelecionado] = useState<any | null>(null);
  
  // ESTADOS DOS FILTROS
  const [busca, setBusca] = useState('');
  const [dataFiltro, setDataFiltro] = useState(new Date().toISOString().split('T')[0]);
  const [setorFiltro, setSetorFiltro] = useState('TODOS');

  useEffect(() => {
    const buscarConcluidos = async () => {
      const { data } = await supabase
        .from('pedidos')
        .select('*')
        .eq('status', 'FINALIZADO')
        .gte('created_at', `${dataFiltro}T00:00:00`)
        .lte('created_at', `${dataFiltro}T23:59:59`)
        .order('created_at', { ascending: false });
      if (data) setPedidos(data);
    };
    buscarConcluidos();
  }, [dataFiltro]);

  // LÓGICA DE FILTRAGEM PROTEGIDA (Fontes grandes na busca)
  const pedidosFiltrados = pedidos.filter(p => {
    const mesaTexto = p.mesa ? String(p.mesa).toUpperCase() : "";
    const idTexto = p.id ? String(p.id) : "";
    const buscaTexto = busca.toUpperCase();

    const matchesBusca = mesaTexto.includes(buscaTexto) || idTexto.includes(buscaTexto);
    
    const matchesSetor = setorFiltro === 'TODOS' || 
                         (p.itens && p.itens.some((i: any) => i.destino && i.destino.includes(setorFiltro)));
    
    return matchesBusca && matchesSetor;
  });

  return (
    <div className="min-h-screen bg-[#050505] text-white p-4 uppercase font-sans tracking-tighter">
      
      {/* LOGOA E CABEÇALHO PADRÃO ESQUINÃO */}
      <div className="flex flex-col items-center mb-8 text-center">
        <h1 className="text-4xl font-black italic tracking-tighter text-red-600 leading-none">
          ESQUINÃO <span className="text-white text-2xl uppercase">do tchê</span>
        </h1>
        <p className="text-zinc-500 font-bold tracking-[0.3em] text-[10px] mt-2 leading-none uppercase">
          CONTROLE DE ENTREGAS (HISTÓRICO)
        </p>
      </div>

      {/* BARRA DE FILTROS - FONTES GIGANTES PARA CHROMEBOOK */}
      <div className="bg-zinc-900/50 p-6 rounded-[2.5rem] border border-white/5 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* BUSCA POR MESA */}
          <div className="flex flex-col gap-2">
            <span className="text-[10px] font-black text-zinc-400 ml-4 italic tracking-widest">BUSCAR MESA OU Nº</span>
            <input 
              type="text" 
              placeholder="EX: R1..."
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              className="bg-black border-2 border-zinc-800 rounded-2xl p-5 text-2xl font-black outline-none focus:border-red-600 transition-all uppercase placeholder:text-zinc-800 shadow-inner"
            />
          </div>

          {/* FILTRO DE DATA COM CALENDÁRIO GIGANTE */}
          <div className="flex flex-col gap-2">
            <span className="text-[10px] font-black text-zinc-400 ml-4 italic tracking-widest">SELECIONAR DIA</span>
            <div className="relative group">
              <input 
                type="date" 
                value={dataFiltro}
                onChange={(e) => setDataFiltro(e.target.value)}
                className="w-full bg-black border-2 border-zinc-800 rounded-2xl p-5 text-2xl font-black outline-none focus:border-red-600 transition-all cursor-pointer appearance-none"
                style={{ colorScheme: 'dark' }}
              />
              <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-2xl">
                📅
              </div>
            </div>
          </div>

          {/* FILTRO DE SETOR */}
          <div className="flex flex-col gap-2">
            <span className="text-[10px] font-black text-zinc-400 ml-4 italic tracking-widest">FILTRAR SETOR</span>
            <div className="flex gap-1 bg-black p-2 rounded-2xl border-2 border-zinc-800 h-full">
              {['TODOS', 'CHAPA', 'COPA', 'CARDOG'].map(s => (
                <button 
                  key={s} 
                  onClick={() => setSetorFiltro(s)}
                  className={`flex-1 rounded-xl font-black text-[11px] transition-all ${setorFiltro === s ? 'bg-red-600 text-white shadow-lg' : 'text-zinc-600 hover:text-zinc-400'}`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex justify-between items-center mt-8 pt-6 border-t border-zinc-800">
           <button onClick={() => window.history.back()} className="bg-zinc-800 px-8 py-3 rounded-2xl text-[11px] font-black hover:bg-zinc-700 transition-all border-b-4 border-zinc-950 active:border-0 uppercase tracking-widest">
             ← VOLTAR AO MONITOR
           </button>
           <div className="text-right">
              <span className="text-[11px] font-black text-zinc-500 italic block leading-none">LISTAGEM ENCONTRADA</span>
              <span className="text-2xl font-black text-red-600 uppercase">{pedidosFiltrados.length} PEDIDOS</span>
           </div>
        </div>
      </div>

      {/* GRID DE CARDS RESULTANTES */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {pedidosFiltrados.map((p) => (
          <div 
            key={p.id} 
            onClick={() => setPedidoSelecionado(p)}
            className="bg-zinc-900/40 border-2 border-zinc-800 rounded-[2rem] p-5 opacity-80 cursor-pointer hover:border-red-600/30 transition-all active:scale-95"
          >
            <div className="flex justify-between items-center mb-4 border-b border-zinc-800 pb-2">
              <span className="text-2xl font-black italic uppercase">MESA {p.mesa || 'S/N'}</span>
              <span className="text-[9px] font-black text-zinc-600 italic">#{String(p.id).slice(-4)}</span>
            </div>
            <div className="space-y-1">
              {p.itens && p.itens.map((it: any, idx: number) => (
                <p key={idx} className="font-black text-[11px] text-zinc-400 leading-tight uppercase">• {it.nome}</p>
              ))}
            </div>
            <div className="mt-4 pt-3 border-t border-zinc-800 flex justify-between items-center text-[9px] font-black text-zinc-600">
               <span>ENTREGUE ÀS: {new Date(p.created_at).toLocaleTimeString('pt-BR', {hour:'2-digit', minute:'2-digit'})}</span>
               <span className="text-green-600 uppercase">FINALIZADO ✅</span>
            </div>
          </div>
        ))}
      </div>

      {/* MODAL DETALHES (COMANDA GRANDE) */}
      {pedidoSelecionado && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/95 backdrop-blur-md" onClick={() => setPedidoSelecionado(null)}>
          <div className="bg-white text-black w-full max-w-lg rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-zinc-800" onClick={e => e.stopPropagation()}>
            <div className="bg-zinc-900 p-6 text-white flex justify-between items-center">
              <div>
                <p className="text-[10px] font-black text-red-600 italic uppercase tracking-widest">Conferência de Entrega</p>
                <h2 className="text-4xl font-black italic uppercase leading-none mt-1">MESA {pedidoSelecionado.mesa}</h2>
              </div>
              <button onClick={() => setPedidoSelecionado(null)} className="bg-red-600 text-white px-6 py-2 rounded-xl font-black text-xs">FECHAR</button>
            </div>
            <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto bg-zinc-50">
              {pedidoSelecionado.itens.map((it: any, i: number) => (
                <div key={i} className="bg-white p-5 rounded-2xl border-2 border-zinc-100 shadow-sm opacity-60">
                  <p className="text-2xl font-black uppercase leading-none">{it.nome}</p>
                  <p className="text-[12px] font-bold text-red-600 mt-2 italic border-l-4 border-red-600 pl-3 py-1">
                    {it.detalhes}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}