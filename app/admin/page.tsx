'use client';
// Importação corrigida para bater com o nome da função no arquivo Header.tsx
import { HeaderEsquinao } from '@/components/Header';

export default function AdminDashboard() {
  const menus = [
    { nome: 'Vendas & Histórico', rota: '/historico', icon: '💰', desc: 'Conferir faturamento do dia' },
    { nome: 'Equipe & Acessos', rota: '/admin/solicitacoes', icon: '👥', desc: 'Aprovar ou remover funcionários' },
    { nome: 'Ranking de Lanches', rota: '/admin/estatisticas', icon: '📊', desc: 'Ver o que mais sai na chapa' },
    { nome: 'Configurar Cardápio', rota: '/admin/produtos', icon: '🍔', desc: 'Alterar preços e itens' },
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-white p-6 uppercase font-sans tracking-tighter">
      
      {/* Aqui chamamos a função correta */}
      <HeaderEsquinao titulo="PAINEL DO DONO • GERÊNCIA GERAL" />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
        {menus.map(item => (
          <button 
            key={item.nome}
            onClick={() => window.location.href = item.rota}
            className="bg-zinc-900 border-4 border-zinc-800 p-8 rounded-[3rem] hover:border-red-600 transition-all group text-left flex items-center gap-6 shadow-xl active:scale-95"
          >
            <span className="text-6xl group-hover:scale-110 transition-transform">{item.icon}</span>
            <div>
                <span className="text-2xl font-black italic group-hover:text-red-500 block leading-none">
                    {item.nome}
                </span>
                <span className="text-[10px] font-bold text-zinc-500 tracking-widest mt-2 block uppercase">
                    {item.desc}
                </span>
            </div>
          </button>
        ))}
      </div>

      <div className="mt-12 text-center">
        <button 
          onClick={() => window.history.back()}
          className="bg-zinc-800 px-10 py-5 rounded-2xl font-black text-xs border-b-8 border-zinc-950 hover:bg-zinc-700 transition-all uppercase tracking-widest"
        >
          ← VOLTAR AO SISTEMA
        </button>
      </div>
    </div>
  );
}