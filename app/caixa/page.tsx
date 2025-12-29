'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabase';

// IMPORTAÇÕES DOS TEUS COMPONENTES
import HamburguerG1 from '@/components/hamburguerG1';
import ComboG2 from '@/components/comboG2';
import XisG3 from '@/components/xisG3';
import DogG4 from '@/components/dogG4';
import AlaMinutaG5 from '@/components/alaMinutaG5';
import PastelG6 from '@/components/pastelG6';
import PicadaoG7 from '@/components/picadaoG7'; 
import FilesG8 from '@/components/filesG8'; 
import TorreG9 from '@/components/torreG9'; 
import AcaiG10 from '@/components/AcaiG10';
import Bebidas from '@/components/Bebidas'; 
import SobremesasG12 from '@/components/SobremesasG12';

// COMPONENTES DE LÓGICA
import { processarDestino, tocarAlerta, type PedidoFinalizado, type ItemPedido } from '@/components/finalizar';
import { RECEITAS_SISTEMA, traduzirParaChapa } from '@/components/comanda';
import { ADICIONAIS_POR_CATEGORIA, PRECOS_ADICIONAIS } from '@/components/adicionais';

interface ItemComStatus extends ItemPedido {
  statusItem?: 'PENDENTE' | 'PREPARANDO' | 'PRONTO';
}

export default function CaixaPage() {
  const [carrinho, setCarrinho] = useState<ItemComStatus[]>([]);
  const [categoriaAtiva, setCategoriaAtiva] = useState<string | null>('G1');
  const [formaPagamento, setFormaPagamento] = useState('DINHEIRO');
  const [mesa, setMesa] = useState('');
  const [mapaAberto, setMapaAberto] = useState(false);

  // ESTADOS DE GESTÃO
  const [listaPedidosAberta, setListaPedidosAberta] = useState(false);
  const [pedidosRecentes, setPedidosRecentes] = useState<any[]>([]);
  const [abaGestao, setAbaGestao] = useState<'ATIVOS' | 'HISTORICO'>('ATIVOS');
  const [editandoId, setEditandoId] = useState<string | null>(null);
  const [valorOriginal, setValorOriginal] = useState(0);

  // ESTADO DA CALCULADORA DE TROCO
  const [valorEntregue, setValorEntregue] = useState<string>('');

  const alternarCategoria = (id: string) => setCategoriaAtiva(categoriaAtiva === id ? null : id);

  const adicionarAoCarrinho = (nome: string, preco: number) => {
    const cat = categoriaAtiva || 'G1';
    setCarrinho(prev => [
      ...prev,
      { 
        id: Date.now(), 
        nome: nome.toUpperCase(), 
        preco, 
        categoria: cat, 
        destino: processarDestino(nome, cat), 
        removidos: [], 
        adicionais: [], 
        observacao: '',
        statusItem: 'PENDENTE'
      },
    ]);
  };

  const definirMesa = (setor: string) => {
    const num = prompt(`SETOR ${setor} SELECIONADO. QUAL O NÚMERO DA MESA?`);
    if (num) {
      setMesa(`${setor}-${num}`);
      setMapaAberto(false);
    }
  };

  const abrirGestaoPedidos = async (aba: 'ATIVOS' | 'HISTORICO' = 'ATIVOS') => {
    setAbaGestao(aba);
    let query = supabase.from('pedidos').select('*').order('created_at', { ascending: false }).limit(25);
    
    if (aba === 'ATIVOS') {
      query = query.neq('status', 'FINALIZADO');
    } else {
      query = query.eq('status', 'FINALIZADO');
    }

    const { data, error } = await query;
    if (!error) {
      setPedidosRecentes(data);
      setListaPedidosAberta(true);
    }
  };

  const carregarPedidoParaEditar = (pedido: any) => {
    if (pedido.status === 'FINALIZADO') return;
    const itensFormatados = pedido.itens.map((it: any) => ({
      id: Math.random(), 
      nome: it.nome,
      preco: it.preco,
      destino: it.destino,
      observacao: it.detalhes.replace('--- COMPLETO ---', '').replace('OBS: ', ''), 
      removidos: [],
      adicionais: [],
      categoria: 'G1',
      statusItem: it.statusItem || 'PENDENTE'
    }));

    setCarrinho(itensFormatados);
    setMesa(pedido.mesa);
    setEditandoId(pedido.id);
    setValorOriginal(pedido.total || 0);
    setListaPedidosAberta(false);
  };

  const concluirPedido = async () => {
    if (carrinho.length === 0) return;
    if (!mesa) {
      alert("⚠️ SELECIONE A MESA!");
      setMapaAberto(true);
      return;
    }

    const valorTotal = totalAtual;
    const itensParaBanco = carrinho.map(item => ({
      nome: item.nome,
      destino: item.destino,
      detalhes: formatarParaChapa(item),
      preco: item.preco,
      statusItem: item.statusItem
    }));

    if (editandoId) {
      const { error } = await supabase
        .from('pedidos')
        .update({ mesa, itens: itensParaBanco, total: valorTotal, status: 'ALTERADO' })
        .eq('id', editandoId);

      if (!error) {
        alert("✅ ATUALIZADO!");
        setEditandoId(null);
        setValorOriginal(0);
      }
    } else {
      const { error } = await supabase
        .from('pedidos')
        .insert([{ mesa, itens: itensParaBanco, total: valorTotal, status: 'LANÇADO', forma_pagamento: formaPagamento }]);

      if (!error) alert(`🚀 ENVIADO!`);
    }

    tocarAlerta(); 
    setCarrinho([]); 
    setMesa('');
    setValorEntregue('');
  };

  const formatarParaChapa = (item: ItemPedido) => {
    const avisosEspeciais = traduzirParaChapa(item.removidos, item.adicionais, item.nome);
    const outrosAvisos: string[] = [];
    item.removidos.forEach(r => {
      if (avisosEspeciais.includes('SEM SALADA') && (r === 'alface' || r === 'tomate')) return;
      if (avisosEspeciais.includes('SEM GRÃOS') && (r === 'milho' || r === 'ervilha')) return;
      outrosAvisos.push(`S/ ${r.toUpperCase()}`);
    });
    const contagem: Record<string, number> = {};
    item.adicionais.forEach(a => { contagem[a] = (contagem[a] || 0) + 1; });
    const adicionaisTexto = Object.entries(contagem).map(([k, v]) => `+${v} ${k.toUpperCase()}`);
    let modificacoes = [...avisosEspeciais, ...outrosAvisos, ...adicionaisTexto].join(' | ');
    if (!modificacoes) return item.observacao ? `OBS: ${item.observacao}` : '--- COMPLETO ---';
    return item.observacao ? `${modificacoes} | OBS: ${item.observacao}` : modificacoes;
  };

  const totalAtual = carrinho.reduce((acc, item) => {
    let precoBase = item.preco;
    let precoAdicionais = item.adicionais.reduce((totalAdj, ing) => totalAdj + (PRECOS_ADICIONAIS[ing] || 0), 0);
    return acc + precoBase + precoAdicionais;
  }, 0);
  
  const diferenca = totalAtual - valorOriginal;
  const trocoCalculado = parseFloat(valorEntregue) - totalAtual;

  const categorias = [
    { id: 'G1', nome: 'BURGERS', icon: '🍔' }, { id: 'G2', nome: 'COMBOS', icon: '🍟' },
    { id: 'G3', nome: 'OS XIS', icon: '🥪' }, { id: 'G4', nome: 'DOG', icon: '🌭' },
    { id: 'G5', nome: 'À LA MINUTA', icon: '🍽️' }, { id: 'G6', nome: 'PASTEL', icon: '🥟' },
    { id: 'G7', nome: 'PICADÃO', icon: '🍱' }, { id: 'G8', nome: 'FILÉS', icon: '🐟' },
    { id: 'G9', nome: 'TORRE', icon: '🗼' }, { id: 'G10', nome: 'AÇAÍ', icon: '🍧' },
    { id: 'BEB', nome: 'BEBIDAS', icon: '🥤' }, { id: 'G12', nome: 'SOBREMESA', icon: '🍦' },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex flex-col lg:flex-row text-white p-4 lg:p-6 gap-6 font-sans uppercase relative">
      
      {/* MODAL DE GESTÃO E CONFERÊNCIA (SEM FATURAMENTO TOTAL PARA O CAIXA) */}
      {listaPedidosAberta && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/95 backdrop-blur-md">
          <div className="bg-zinc-900 w-full max-w-2xl rounded-[2rem] border border-zinc-800 p-8 shadow-2xl">
            <div className="flex gap-4 mb-8">
              <button onClick={() => abrirGestaoPedidos('ATIVOS')} className={`flex-1 py-4 rounded-xl font-black italic ${abaGestao === 'ATIVOS' ? 'bg-red-600' : 'bg-zinc-800 text-zinc-500'}`}>PEDIDOS ATIVOS</button>
              <button onClick={() => abrirGestaoPedidos('HISTORICO')} className={`flex-1 py-4 rounded-xl font-black italic ${abaGestao === 'HISTORICO' ? 'bg-blue-600' : 'bg-zinc-800 text-zinc-500'}`}>CONFERIR (PAGOS)</button>
            </div>
            <div className="space-y-4 overflow-y-auto max-h-[50vh] pr-2">
              {pedidosRecentes.map(p => (
                <div key={p.id} className="bg-zinc-800 p-5 rounded-2xl border-l-8 border-zinc-700">
                   <div className="flex justify-between items-start">
                      <div>
                        <p className="font-black text-2xl italic tracking-tighter">MESA {p.mesa}</p>
                        <div className="mt-3 space-y-1">
                           {p.itens.map((it:any, idx:number) => (
                             <p key={idx} className="text-[10px] text-zinc-400 font-bold leading-tight">
                               • {it.nome}: <span className="text-zinc-200">{it.detalhes}</span>
                             </p>
                           ))}
                        </div>
                      </div>
                      {abaGestao === 'ATIVOS' && (
                        <button onClick={() => carregarPedidoParaEditar(p)} className="bg-white text-black px-6 py-2 rounded-xl font-black text-xs uppercase shadow-lg">EDITAR</button>
                      )}
                   </div>
                </div>
              ))}
            </div>
            <button onClick={() => setListaPedidosAberta(false)} className="w-full mt-8 bg-white text-black py-5 rounded-2xl font-black italic uppercase">VOLTAR AO CAIXA</button>
          </div>
        </div>
      )}

      {/* MODAL DO MAPA (MANTIDO) */}
      {mapaAberto && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/95 backdrop-blur-md">
          <div className="bg-zinc-900 w-full max-w-5xl rounded-[3rem] border border-zinc-800 p-8 shadow-2xl overflow-y-auto max-h-[90vh]">
            <div className="flex justify-between items-center mb-10">
              <h2 className="text-4xl font-black italic text-red-600 tracking-tighter uppercase">MAPA DE GIRO</h2>
              <button onClick={() => setMapaAberto(false)} className="bg-white text-black px-8 py-2 rounded-xl font-black text-xs uppercase">FECHAR</button>
            </div>
            <div className="flex flex-col md:flex-row gap-16 justify-center">
              <div className="flex flex-col items-center">
                <span className="text-6xl mb-2 animate-bounce">🌭</span>
                <p className="text-yellow-500 font-black text-[10px] mb-6 italic text-center uppercase">SETOR<br/>CAR DOG</p>
                <div className="flex flex-col gap-4">
                  {['R1', 'R2', 'R3'].map(r => (
                    <button key={r} onClick={() => definirMesa(r)} className="w-20 h-20 bg-yellow-500 border-b-8 border-yellow-700 rounded-[2rem] text-black font-black text-xl flex items-center justify-center">{r}</button>
                  ))}
                </div>
              </div>
              <div className="flex-1 border-l border-zinc-800 pl-12">
                <p className="text-green-500 font-black text-[10px] mb-6 tracking-widest uppercase">SALÃO INTERNO</p>
                <div className="flex gap-10">
                  <div className="flex flex-col gap-2">
                    {Array.from({ length: 6 }).map((_, i) => (
                      <button key={i} onClick={() => definirMesa(`F1`)} className="w-16 h-14 bg-green-600 border-b-4 border-green-900 rounded-xl text-white font-black text-xs">🪑</button>
                    ))}
                  </div>
                  <div className="grid grid-cols-4 gap-3">
                    {Array.from({ length: 20 }).map((_, i) => (
                      <button key={i} onClick={() => definirMesa(`M`)} className="w-16 h-14 bg-zinc-800 border-b-4 border-zinc-950 rounded-xl text-zinc-500 font-black text-xs">🪑</button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* LADO ESQUERDO: MENU */}
      <div className="flex-1 space-y-4">
        <div className="flex justify-between items-center mb-2">
           <button onClick={() => window.history.back()} className="bg-zinc-800 px-6 py-2 rounded-xl font-black text-[10px] hover:bg-zinc-700 transition-all uppercase">← VOLTAR</button>
           <button onClick={() => abrirGestaoPedidos('ATIVOS')} className="bg-blue-600 px-8 py-2 rounded-xl font-black text-[10px] shadow-lg animate-pulse uppercase">📋 PEDIDOS / HISTÓRICO</button>
        </div>

        {/* LOGOA E CABEÇALHO PADRÃO ESQUINÃO */}
        <div className="text-center mb-8 border-b-2 border-red-600/20 pb-4">
            <h1 className="text-6xl font-black italic tracking-tighter text-red-600">ESQUINÃO <span className="text-white text-4xl">DO TCHÊ</span></h1>
            <p className="text-zinc-500 font-bold tracking-[0.3em] text-[10px] mt-2 uppercase">SISTEMA DE GESTÃO V1.0</p>
        </div>
        
        <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2 mb-8">
          {categorias.map(cat => (
            <button key={cat.id} onClick={() => alternarCategoria(cat.id)} className={`p-3 rounded-xl border-2 transition-all flex flex-col items-center gap-1 ${categoriaAtiva === cat.id ? 'border-red-600 bg-red-600/10' : 'border-neutral-800 bg-[#141414]'}`}>
              <span className="text-2xl">{cat.icon}</span>
              <span className="font-black text-[9px] text-center">{cat.nome}</span>
            </button>
          ))}
        </div>

        <div className="transition-all duration-500">
          {categoriaAtiva === 'G1' && <HamburguerG1 onAdicionar={adicionarAoCarrinho} />}
          {categoriaAtiva === 'G2' && <ComboG2 adicionarAoCarrinho={adicionarAoCarrinho} />}
          {categoriaAtiva === 'G3' && <XisG3 adicionarAoCarrinho={adicionarAoCarrinho} />}
          {categoriaAtiva === 'G4' && <DogG4 adicionarAoCarrinho={adicionarAoCarrinho} />}
          {categoriaAtiva === 'G5' && <AlaMinutaG5 adicionarAoCarrinho={adicionarAoCarrinho} />}
          {categoriaAtiva === 'G6' && <PastelG6 adicionarAoCarrinho={adicionarAoCarrinho} />}
          {categoriaAtiva === 'G7' && <PicadaoG7 adicionarAoCarrinho={adicionarAoCarrinho} />}
          {categoriaAtiva === 'G8' && <FilesG8 adicionarAoCarrinho={adicionarAoCarrinho} />}
          {categoriaAtiva === 'G9' && <TorreG9 adicionarAoCarrinho={adicionarAoCarrinho} />}
          {categoriaAtiva === 'G10' && <AcaiG10 adicionarAoCarrinho={adicionarAoCarrinho} />}
          {categoriaAtiva === 'BEB' && <Bebidas adicionarAoCarrinho={adicionarAoCarrinho} />}
          {categoriaAtiva === 'G12' && <SobremesasG12 adicionarAoCarrinho={adicionarAoCarrinho} />}
        </div>
      </div>

      {/* LADO DIREITO: CARRINHO E SEGURANÇA */}
      <div className="w-full lg:w-[480px] bg-white text-black flex flex-col rounded-xl shadow-2xl border-l-8 border-red-600 overflow-hidden">
        <div className="bg-black text-white p-4 font-black italic text-center text-xl uppercase tracking-tighter">
          {editandoId ? `⚠️ EDITANDO MESA ${mesa}` : "NOVO PEDIDO"}
        </div>
        
        <div className="p-4 bg-zinc-100 border-b-2 border-zinc-200">
           <button onClick={() => setMapaAberto(true)} className={`w-full p-6 rounded-2xl border-b-[8px] font-black text-3xl italic transition-all ${mesa ? 'bg-green-600 border-green-800 text-white' : 'bg-red-600 border-red-900 text-white animate-pulse'}`}>
             {mesa || "SETOR / MESA"}
           </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-8">
          {carrinho.map(item => (
            <div key={item.id} className="border-b-4 border-gray-100 pb-8 last:border-0">
              <div className="flex justify-between items-center mb-3 font-black italic text-2xl uppercase tracking-tighter">
                <div className="flex flex-col">
                  <span>{item.nome}</span>
                  <span className="text-[9px] text-zinc-400 italic">SETOR: {item.destino}</span>
                </div>
                {item.statusItem === 'PREPARANDO' || item.statusItem === 'PRONTO' ? (
                  <span className="bg-orange-100 text-orange-600 text-[10px] font-black px-3 py-1 rounded animate-pulse">NA CHAPA</span>
                ) : (
                  <button onClick={() => setCarrinho(carrinho.filter(i => i.id !== item.id))} className="text-red-600 text-[10px] font-black border-2 border-red-100 px-3 py-1 rounded">REMOVER</button>
                )}
              </div>

              <div className="bg-yellow-400 p-3 text-[12px] font-black text-center border border-black/20 mb-4 italic leading-tight uppercase">
                {formatarParaChapa(item)}
              </div>

              <input type="text" value={item.observacao} onChange={(e) => setCarrinho(carrinho.map(i => i.id === item.id ? { ...i, observacao: e.target.value.toUpperCase() } : i))} placeholder="OBSERVAÇÕES..." className="w-full border-2 border-gray-200 p-3 rounded-xl text-[11px] font-bold focus:border-red-600 outline-none uppercase mb-4" />

              {/* RESTAURAÇÃO DOS BOTÕES DE INGREDIENTES E ADICIONAIS */}
              {item.statusItem === 'PENDENTE' && !['BEB', 'G12'].includes(item.categoria) && (
                <div className="space-y-4">
                  {RECEITAS_SISTEMA[item.nome] && (
                    <div className="flex flex-wrap gap-1">
                      {RECEITAS_SISTEMA[item.nome].map(ing => (
                        <button key={ing} onClick={() => setCarrinho(carrinho.map(i => i.id === item.id ? { ...i, removidos: i.removidos.includes(ing) ? i.removidos.filter(r => r !== ing) : [...i.removidos, ing] } : i))} className={`text-[9px] font-black px-3 py-2 rounded border-b-4 ${item.removidos.includes(ing) ? 'bg-red-600 border-red-800 text-white' : 'bg-gray-100 border-gray-300 text-gray-500'}`}>
                          {ing.toUpperCase()}
                        </button>
                      ))}
                    </div>
                  )}
                  {ADICIONAIS_POR_CATEGORIA[item.categoria] && (
                    <div className="grid grid-cols-2 gap-1.5">
                      {ADICIONAIS_POR_CATEGORIA[item.categoria].map(ad => {
                        const qtd = item.adicionais.filter(a => a === ad.key).length;
                        return (
                          <button key={ad.key} onClick={() => setCarrinho(carrinho.map(i => i.id === item.id ? { ...i, adicionais: [...i.adicionais, ad.key] } : i))} className="bg-white border-2 border-black text-[9px] font-black p-2 flex justify-between items-center uppercase">
                            <span>+{ad.nome}</span>
                            {qtd > 0 && <span className="bg-red-600 text-white px-2 py-0.5 rounded-full text-[8px]">{qtd}</span>}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* PAGAMENTO E CÁLCULO DE TROCO (ESTILO MERCADO) */}
        <div className="p-4 bg-zinc-50 border-t-2 border-zinc-100 space-y-4">
            <div className="grid grid-cols-3 gap-2">
                {['DINHEIRO', 'PIX', 'CARTÃO'].map(f => (
                    <button key={f} onClick={() => setFormaPagamento(f)} className={`py-3 rounded-xl font-black text-[10px] border-2 transition-all ${formaPagamento === f ? 'bg-black text-white border-black scale-105 shadow-md' : 'bg-white border-zinc-200 text-zinc-400'}`}>{f}</button>
                ))}
            </div>
            
            {formaPagamento === 'DINHEIRO' && (
                <div className="bg-white p-4 rounded-2xl border-2 border-zinc-200 shadow-inner flex items-center justify-between gap-4">
                   <div className="flex-1">
                      <p className="text-[9px] font-black text-zinc-400 uppercase">Valor Recebido</p>
                      <input type="number" value={valorEntregue} onChange={(e) => setValorEntregue(e.target.value)} placeholder="0.00" className="w-full text-4xl font-black italic outline-none tracking-tighter" />
                   </div>
                   {trocoCalculado > 0 && (
                      <div className="bg-green-600 text-white p-4 rounded-xl text-right min-w-[140px] shadow-lg animate-in fade-in zoom-in">
                         <p className="text-[9px] font-black uppercase">Troco ao Cliente</p>
                         <p className="text-3xl font-black italic leading-none tracking-tighter">R$ {trocoCalculado.toFixed(2)}</p>
                      </div>
                   )}
                </div>
            )}
        </div>

        {/* RODAPÉ FINAL */}
        <div className="p-6 bg-zinc-900 border-t-4 border-zinc-800 text-white">
          {editandoId && (
            <div className="flex justify-between items-center mb-4 border-b border-white/10 pb-4">
              <div><p className="text-[9px] font-bold text-zinc-500 uppercase leading-none">Anterior</p><p className="text-xl font-black italic tracking-tighter">R$ {valorOriginal.toFixed(2)}</p></div>
              <div className="text-right">
                <p className="text-[9px] font-bold text-zinc-500 uppercase leading-none">{diferenca < 0 ? "TROCO (DEVOLVER)" : "DIFERENÇA"}</p>
                <p className={`text-3xl font-black italic tracking-tighter ${diferenca >= 0 ? 'text-green-500' : 'text-cyan-400 animate-pulse'}`}>
                  {diferenca >= 0 ? `+ R$ ${diferenca.toFixed(2)}` : `- R$ ${Math.abs(diferenca).toFixed(2)}`}
                </p>
              </div>
            </div>
          )}
          <div className="flex justify-between items-center">
            <div className="flex flex-col"><span className="text-[10px] font-bold text-red-600 uppercase leading-none">Total Atual</span><span className="text-5xl font-black italic tracking-tighter">R$ {totalAtual.toFixed(2)}</span></div>
            <button onClick={concluirPedido} disabled={carrinho.length === 0} className="px-12 py-6 text-2xl bg-green-600 rounded-2xl font-black italic shadow-lg border-b-8 border-green-800 uppercase active:translate-y-1 transition-all">FINALIZAR</button>
          </div>
        </div>
      </div>
    </div>
  );
}