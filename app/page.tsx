'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@supabase/supabase-js';
import Link from 'next/link';

export default function HomePage() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  useEffect(() => {
    const checkUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);
      setLoading(false);
    };
    checkUser();
  }, []);

  if (loading) return <div className="min-h-screen bg-black flex items-center justify-center text-red-600 font-black italic">CARREGANDO...</div>;

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans uppercase flex flex-col items-center justify-center p-6">
      
      {/* LOGO E CABEÇALHO OFICIAL */}
      <div className="text-center mb-12">
        <h1 className="text-6xl font-black italic tracking-tighter text-red-600">
          ESQUINÃO <span className="text-white text-4xl">DO TCHÊ</span>
        </h1>
        <p className="text-zinc-500 font-bold tracking-[0.3em] text-[10px] mt-2 leading-none">
          SISTEMA DE GESTÃO E PRODUÇÃO V1.0
        </p>
        {user && (
          <p className="text-green-500 text-[10px] font-black mt-4 italic">
            OPERADOR: {user.user_metadata.full_name || user.email}
          </p>
        )}
      </div>

      {/* GRADE DE ACESSOS - SÓ APARECE SE ESTIVER LOGADO */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl">
        
        {/* Se o usuário não está logado, ele só vê Login e Cadastro */}
        {!user ? (
          <>
            <Link href="/login" className="group lg:col-start-2">
              <div className="bg-zinc-900 hover:bg-green-600 transition-all cursor-pointer p-8 rounded-2xl border-2 border-dashed border-zinc-800 border-b-[10px] border-black hover:border-green-800 flex flex-col items-center text-center h-full text-white">
                <span className="text-5xl mb-4">🔑</span>
                <h2 className="text-2xl font-black italic">ENTRAR NO SISTEMA</h2>
                <p className="text-zinc-500 group-hover:text-green-100 text-[10px] mt-2">LOGIN PARA EQUIPE</p>
              </div>
            </Link>
            <Link href="/cadastro" className="group lg:col-start-2">
              <div className="bg-zinc-900 hover:bg-red-600 transition-all cursor-pointer p-8 rounded-2xl border-2 border-dashed border-zinc-800 border-b-[10px] border-black hover:border-red-800 flex flex-col items-center text-center h-full text-white">
                <span className="text-5xl mb-4">📋</span>
                <h2 className="text-2xl font-black italic">CADASTRO</h2>
                <p className="text-zinc-500 group-hover:text-red-100 text-[10px] mt-2">SOLICITAR NOVO ACESSO</p>
              </div>
            </Link>
          </>
        ) : (
          /* SE LOGADO, LIBERA OS COMANDOS OPERACIONAIS */
          <>
            <Link href="/caixa" className="group">
              <div className="bg-zinc-900 hover:bg-white transition-all p-8 rounded-2xl border border-zinc-800 border-b-[10px] border-black flex flex-col items-center text-center h-full group-hover:text-black">
                <span className="text-5xl mb-4">🍔</span>
                <h2 className="text-2xl font-black italic">NOVO PEDIDO</h2>
                <p className="text-zinc-500 group-hover:text-zinc-700 text-[10px]">CAIXA OPERACIONAL</p>
              </div>
            </Link>

            <Link href="/producao" className="group">
              <div className="bg-zinc-900 hover:bg-yellow-500 transition-all p-8 rounded-2xl border border-zinc-800 border-b-[10px] border-black flex flex-col items-center text-center h-full">
                <span className="text-5xl mb-4">🖥️</span>
                <h2 className="text-2xl font-black italic">MONITORES</h2>
                <p className="text-zinc-500 group-hover:text-yellow-900 text-[10px]">CHAPA/COPA</p>
              </div>
            </Link>

            <Link href="/admin" className="group">
              <div className="bg-zinc-900 hover:bg-blue-600 transition-all p-8 rounded-2xl border border-zinc-800 border-b-[10px] border-black flex flex-col items-center text-center h-full">
                <span className="text-5xl mb-4">🔐</span>
                <h2 className="text-2xl font-black italic">PAINEL ADMIN</h2>
                <p className="text-zinc-500 group-hover:text-blue-100 text-[10px]">GESTÃO</p>
              </div>
            </Link>

            {/* BOTÃO DE SAIR - EXTRA */}
            <button 
              onClick={async () => { await supabase.auth.signOut(); window.location.reload(); }}
              className="lg:col-start-2 mt-4 text-zinc-600 hover:text-red-600 font-black text-[10px] tracking-widest"
            >
              [ DESLOGAR DO SISTEMA ]
            </button>
          </>
        )}
      </div>

      {/* FOOTER */}
      <div className="mt-16 flex gap-8 items-center text-zinc-600 font-bold text-[10px] tracking-widest">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          SISTEMA ONLINE
        </div>
        <span>ESC-TCHÊ V1.0</span>
      </div>
    </div>
  );
}