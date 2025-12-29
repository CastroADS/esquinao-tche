'use client';
import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';

export default function HistoricoPage() {
  const [pedidos, setPedidos] = useState<any[]>([]);
  const [busca, setBusca] = useState('');
  const [dataFiltro, setDataFiltro] = useState(new Date().toISOString().split('T')[0]);
  const [limite, setLimite] = useState(50);
  const [carregando, setCarregando] = useState(false);

  const buscarHistorico = async (isMore = false) => {
    setCarregando(true);
    const novoLimite = isMore ? limite + 50 : 50;
    
    let query = supabase
      .from('pedidos')
      .select('*')
      .eq('status', 'FINALIZADO')
      .order('created_at', { ascending: false })
      .limit(novoLimite);

    if (busca) query = query.ilike('mesa', `%${busca}%`); // Busca por Mesa/Nome
    if (dataFiltro) query = query.gte('created_at', `${dataFiltro}T00:00:00`).lte('created_at', `${dataFiltro}T23:59:59`);

    const { data } = await query;
    if (data) setPedidos(data);
    setLimite(novoLimite);
    setCarregando(false);
  };

  useEffect(() => { buscarHistorico(); }, [dataFiltro]);

  return (
    <div className="min-h-screen bg-black text-white p-4 font-sans uppercase">
      {/* HEADER E FILTROS */}
      <div className="bg-zinc-900 p-6 rounded-3xl border border-zinc-800 mb-6 space-y-4 shadow-2xl">
        <div className="flex justify-between items-center">
            <h1 className="text-2xl font-black italic text-blue-500 tracking-tighter">📜 RELATÓRIO DE VENDAS</h1>
            <button onClick={() => window.location.href = '/producao'} className="bg-zinc-800 px-4 py-2 rounded-lg font-black text-[10px]">VOLTAR</button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-1">
                <p className="text-[9px] font-black text-zinc-500">BUSCAR POR MESA/NOME:</p>
                <div className="flex gap-2">
                    <input type="text" value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="EX: MESA 05..." className="flex-1 bg-black border border-zinc-700 p-2 rounded-lg text-xs font-bold outline-none focus:border-blue-500" />
                    <button onClick={() => buscarHistorico()} className="bg-blue-600 px-4 py-2 rounded-lg font-black text-[10px]">FILTRAR</button>
                </div>
            </div>
            <div className="space-y-1">
                <p className="text-[9px] font-black text-zinc-500">FILTRAR POR DATA:</p>
                <input type="date" value={dataFiltro} onChange={(e) => setDataFiltro(e.target.value)} className="w-full bg-black border border-zinc-700 p-2 rounded-lg text-xs font-bold outline-none text-white invert" />
            </div>
            <div className="bg-blue-600/10 border border-blue-600/20 p-4 rounded-2xl flex flex-col justify-center items-center">
                <p className="text-[9px] font-black text-blue-500">TOTAL NO PERÍODO:</p>
                <p className="text-2xl font-black text-green-500 font-mono italic">R$ {pedidos.reduce((acc, p) => acc + p.total, 0).toFixed(2)}</p>
            </div>
        </div>
      </div>

      {/* LISTAGEM */}
      <div className="space-y-3">
        {pedidos.map(p => (
          <div key={p.id} className="bg-zinc-900/50 border border-zinc-800 p-4 rounded-2xl flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex gap-4 items-center w-full md:w-auto">
                <div className="bg-black border border-zinc-800 px-4 py-2 rounded-xl text-center">
                    <p className="text-[8px] font-black text-zinc-500">MESA</p>
                    <p className="text-xl font-black text-white italic">{p.mesa || '---'}</p>
                </div>
                <div>
                    <p className="text-[10px] font-black text-zinc-500 mb-1">{p.horario} | {p.forma_pagamento}</p>
                    <div className="flex flex-wrap gap-1">
                        {p.itens.map((i:any, idx:number) => (
                            <span key={idx} className="text-[8px] bg-zinc-800 px-2 py-0.5 rounded text-zinc-400 font-bold border border-zinc-700">{i.nome}</span>
                        ))}
                    </div>
                </div>
            </div>
            <div className="text-right w-full md:w-auto border-t md:border-t-0 md:border-l border-zinc-800 pt-3 md:pt-0 md:pl-6">
                <p className="text-xl font-black text-green-500 font-mono italic">R$ {p.total.toFixed(2)}</p>
            </div>
          </div>
        ))}

        <button 
          onClick={() => buscarHistorico(true)} 
          disabled={carregando}
          className="w-full py-6 bg-zinc-900 border-2 border-dashed border-zinc-800 rounded-2xl font-black text-zinc-500 hover:text-white hover:border-zinc-500 transition-all uppercase italic"
        >
          {carregando ? 'Carregando...' : '↓ Carregar Mais Pedidos'}
        </button>
      </div>
    </div>
  );
}