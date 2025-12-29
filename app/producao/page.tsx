'use client';
import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';

export default function ProducaoPage() {
  const [pedidos, setPedidos] = useState<any[]>([]);
  const [filtroSetor, setFiltroSetor] = useState('TODOS');
  const [pedidoSelecionado, setPedidoSelecionado] = useState<any | null>(null);
  const [agora, setAgora] = useState(new Date());

  // Função Tela Cheia para Chromebook
  const alternarFullScren = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
    } else {
      if (document.exitFullscreen) document.exitFullscreen();
    }
  };

  useEffect(() => {
    const timer = setInterval(() => setAgora(new Date()), 10000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const buscarPedidos = async () => {
      const { data } = await supabase.from('pedidos').select('*')
        .neq('status', 'FINALIZADO').order('created_at', { ascending: true });
      if (data) setPedidos(data);
    };
    buscarPedidos();

    const canal = supabase.channel('cozinha').on('postgres_changes', 
      { event: '*', schema: 'public', table: 'pedidos' }, () => buscarPedidos()
    ).subscribe();
    return () => { supabase.removeChannel(canal); };
  }, []);

  const calcularTempo = (dataCriacao: string) => {
    const inicio = new Date(dataCriacao).getTime();
    const atual = agora.getTime();
    return Math.floor((atual - inicio) / 60000);
  };

  const atualizarStatusItem = async (pedidoId: string, indexItem: number, novoStatus: 'PREPARANDO' | 'PRONTO') => {
    const pedido = pedidos.find(p => p.id === pedidoId);
    if (!pedido) return;

    const novosItens = [...pedido.itens];
    novosItens[indexItem].statusItem = novoStatus;
    const todosProntos = novosItens.every(item => item.statusItem === 'PRONTO');

    await supabase.from('pedidos').update({ 
      itens: novosItens, 
      status: todosProntos ? 'FINALIZADO' : 'EM_PRODUCAO' 
    }).eq('id', pedidoId);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white p-4 uppercase font-sans tracking-tighter">
      
      {/* CABEÇALHO DE NAVEGAÇÃO E LOGOA PADRÃO */}
      <div className="flex flex-col items-center mb-8">
        <h1 className="text-4xl font-black italic tracking-tighter text-red-600">
          ESQUINÃO <span className="text-white text-2xl uppercase">do tchê</span>
        </h1>
        <p className="text-zinc-500 font-bold tracking-[0.3em] text-[10px] mt-2 leading-none uppercase">
          SISTEMA DE GESTÃO E PRODUÇÃO V1.0
        </p>
      </div>

      <div className="flex flex-wrap justify-between items-center mb-6 gap-3">
        <div className="flex gap-2">
          <button 
            onClick={() => window.location.href = '/'} 
            className="bg-zinc-800 hover:bg-zinc-700 text-white px-5 py-2 rounded-xl font-black text-[10px] border-b-4 border-zinc-950 transition-all active:border-0"
          >
            ← MENU
          </button>
          <button 
            onClick={() => window.location.href = '/concluidos'} 
            className="bg-zinc-700 hover:bg-zinc-600 text-white px-5 py-2 rounded-xl font-black text-[10px] border-b-4 border-zinc-900 transition-all active:border-0"
          >
            ✅ CONCLUÍDOS
          </button>
        </div>

        <button 
          onClick={alternarFullScren}
          className="bg-zinc-900 text-zinc-500 px-4 py-2 rounded-xl font-black text-[10px] border border-white/5 uppercase"
        >
          🔲 MODO MONITOR
        </button>
      </div>

      {/* MODAL DE CONFERÊNCIA (COMANDA GRANDE) */}
      {pedidoSelecionado && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/95 backdrop-blur-md" onClick={() => setPedidoSelecionado(null)}>
          <div className="bg-white text-black w-full max-w-lg rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-zinc-800" onClick={e => e.stopPropagation()}>
            <div className="bg-zinc-900 p-6 text-white flex justify-between items-center">
              <div>
                <p className="text-[10px] font-black text-red-600 italic">DETALHES DA PRODUÇÃO</p>
                <h2 className="text-4xl font-black italic uppercase">MESA {pedidoSelecionado.mesa}</h2>
              </div>
              <button onClick={() => setPedidoSelecionado(null)} className="bg-red-600 text-white px-6 py-2 rounded-xl font-black text-xs">FECHAR</button>
            </div>
            <div className="p-6 space-y-4 overflow-y-auto max-h-[60vh] bg-zinc-50 text-left">
              {pedidoSelecionado.itens.map((it: any, i: number) => (
                <div key={i} className="bg-white p-5 rounded-2xl border-2 border-zinc-100 shadow-sm">
                  <p className="text-2xl font-black leading-none uppercase">{it.nome}</p>
                  <p className="text-[12px] font-bold text-red-600 mt-2 italic border-l-4 border-red-600 pl-3 py-1">
                    {it.detalhes}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* FILTROS DE SETOR */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4 border-b-2 border-zinc-800 pb-6">
        <div className="text-center md:text-left">
           <h2 className="text-xl font-black italic text-zinc-400 leading-none">PEDIDOS ATIVOS</h2>
        </div>
        
        <div className="flex gap-1 bg-zinc-900 p-1 rounded-2xl border border-white/5">
          {['TODOS', 'CHAPA', 'COPA', 'CARDOG'].map(setor => (
            <button key={setor} onClick={() => setFiltroSetor(setor)} 
              className={`px-5 py-3 rounded-xl font-black text-[10px] transition-all ${filtroSetor === setor ? 'bg-red-600 text-white shadow-lg' : 'text-zinc-500 hover:text-zinc-300'}`}>
              {setor}
            </button>
          ))}
        </div>
      </div>

      {/* GRID DE CARDS DOS PEDIDOS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {pedidos
          .filter(p => filtroSetor === 'TODOS' || p.itens.some((i: any) => i.destino.includes(filtroSetor)))
          .map((p, index) => {
            const minutos = calcularTempo(p.created_at);
            const isUrgente = minutos >= 20;

            return (
              <div key={p.id} className={`bg-white text-black rounded-[2.5rem] overflow-hidden flex flex-col shadow-2xl border-t-[10px] transition-all ${isUrgente ? 'border-red-600' : 'border-zinc-300'}`}>
                
                {/* TOPO CLICÁVEL - ABRE MODAL */}
                <div className="p-4 flex justify-between items-center bg-zinc-50 border-b cursor-pointer hover:bg-zinc-100 transition-colors" onClick={() => setPedidoSelecionado(p)}>
                  <div>
                    <span className="text-[9px] font-black text-zinc-400 block leading-none">PEDIDO</span>
                    <span className="text-3xl font-black italic tracking-tighter uppercase">#{index + 1}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[9px] font-black text-zinc-400 block leading-none">LOCAL</span>
                    <span className="text-4xl font-black italic text-red-600 leading-none uppercase">{p.mesa}</span>
                  </div>
                </div>

                {/* RELÓGIO DE ESPERA */}
                <div className={`py-2 px-4 text-center font-black text-[10px] tracking-widest ${isUrgente ? 'bg-red-600 text-white animate-pulse' : 'bg-zinc-200 text-zinc-500'}`}>
                   ⏳ ESPERA: {minutos} MINUTOS
                </div>

                {/* LISTA DE ITENS NO CARD */}
                <div className="p-4 flex-1 space-y-4 bg-white">
                  {p.itens.map((item: any, idx: number) => {
                    if (filtroSetor !== 'TODOS' && !item.destino.includes(filtroSetor)) return null;

                    return (
                      <div key={idx} className={`p-4 rounded-3xl border-2 transition-all ${item.statusItem === 'PRONTO' ? 'bg-zinc-50 border-zinc-100 opacity-20 scale-95' : 'bg-white border-zinc-100 shadow-sm'}`}>
                        <div onClick={() => setPedidoSelecionado(p)} className="cursor-pointer">
                           <p className="font-black text-lg leading-tight uppercase">{item.nome}</p>
                        </div>
                        
                        {item.statusItem !== 'PRONTO' && (
                          <div className="mt-3">
                            <p className="text-[11px] font-bold text-red-600 italic mb-4 leading-tight">{item.detalhes}</p>
                            <div className="flex gap-2">
                              <button 
                                onClick={(e) => { e.stopPropagation(); atualizarStatusItem(p.id, idx, 'PREPARANDO'); }}
                                className={`flex-1 py-3 rounded-xl font-black text-[10px] border-b-4 active:border-0 transition-all ${item.statusItem === 'PREPARANDO' ? 'bg-yellow-400 border-yellow-600' : 'bg-zinc-100 border-zinc-300 text-zinc-400'}`}
                              >
                                {item.statusItem === 'PREPARANDO' ? 'PREPARANDO' : 'INICIAR'}
                              </button>
                              <button 
                                onClick={(e) => { e.stopPropagation(); atualizarStatusItem(p.id, idx, 'PRONTO'); }}
                                className="flex-1 bg-green-600 text-white py-3 rounded-xl font-black text-[10px] border-b-4 border-green-800 active:border-0 transition-all"
                              >
                                PRONTO ✅
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
}