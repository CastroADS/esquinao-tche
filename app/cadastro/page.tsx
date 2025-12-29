'use client';

import React, { useState } from 'react';
import { createClient } from '@supabase/supabase-js';

const HeaderEsquinao = () => (
  <div className="w-full p-12 flex flex-col items-center border-b border-zinc-800 bg-zinc-900/40 backdrop-blur-md mb-8">
    <h1 className="text-6xl font-black italic tracking-tighter text-red-600 uppercase">
      ESQUINÃO <span className="text-white text-4xl">DO TCHÊ</span>
    </h1>
    <p className="text-zinc-500 text-[10px] font-black tracking-[0.5em] uppercase mt-4">
      Solicitar Acesso à Equipe
    </p>
  </div>
);

export default function CadastroPage() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');
  const [cargo, setCargo] = useState('COZINHA');
  const [loading, setLoading] = useState(false);

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
  const supabase = createClient(supabaseUrl, supabaseAnonKey);

  // Função para Cadastro via Google
  const cadastroComGmail = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
        // Opcional: Você pode passar o cargo via query params se quiser salvar depois
      },
    })
    if (error) alert('Erro ao conectar com Google: ' + error.message)
  };

  const limparEmail = (valor: string) => {
    const limpo = valor.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s/g, "").toLowerCase();
    setEmail(limpo);
  };

  const handleCadastroManual = async (e: React.FormEvent) => {
    e.preventDefault();
    if (senha !== confirmarSenha) {
      alert('AS SENHAS NÃO CONFEREM!');
      return;
    }
    setLoading(true);

    const { data: authData, error: authError } = await supabase.auth.signUp({
      email,
      password: senha,
      options: { data: { display_name: nome } }
    });

    if (authError) {
      alert('Erro: ' + authError.message);
      setLoading(false);
      return;
    }

    if (authData.user) {
      const { error: perfilError } = await supabase.from('perfis_usuarios').insert([{ 
        id: authData.user.id, 
        nome, 
        email_interno: email, 
        cargo_pretendido: cargo,
        status: 'PENDENTE' 
      }]);

      if (perfilError) alert('Erro no perfil: ' + perfilError.message);
      else {
        alert('SOLICITAÇÃO ENVIADA! AGUARDE APROVAÇÃO DO ADMIN.');
        window.location.href = '/login';
      }
    }
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center font-sans uppercase tracking-tighter">
      <HeaderEsquinao />

      <div className="flex-1 flex flex-col justify-center w-full max-w-[500px] px-6 py-10">
        <div className="bg-zinc-900/40 p-10 md:p-14 rounded-[32px] border-4 border-zinc-800 shadow-2xl backdrop-blur-sm">
          
          {/* BOTÃO GOOGLE NO TOPO DO CADASTRO */}
          <button 
            type="button"
            onClick={cadastroComGmail}
            className="w-full flex items-center justify-center gap-3 bg-white text-black h-16 rounded-2xl font-black text-sm hover:bg-zinc-200 transition-all uppercase shadow-md active:scale-95 mb-10"
          >
            <img src="https://www.gstatic.com/images/branding/product/1x/googleg_48dp.png" alt="Google" className="w-6 h-6" />
            Cadastrar com Gmail
          </button>

          <div className="relative mb-10">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-zinc-800"></div></div>
            <div className="relative flex justify-center text-[10px] uppercase font-black"><span className="bg-[#0c0c0c] px-4 text-zinc-600">Ou preencha manualmente</span></div>
          </div>

          <form onSubmit={handleCadastroManual} className="flex flex-col gap-6">
            <div className="flex flex-col gap-1">
              <span className="text-[10px] font-black text-red-500 ml-4 italic">NOME COMPLETO</span>
              <input type="text" placeholder="EX: JOÃO SILVA" value={nome} onChange={(e) => setNome(e.target.value)}
                className="bg-black border-4 border-zinc-800 p-4 rounded-2xl text-lg font-black outline-none focus:border-red-600 transition-all uppercase" required />
            </div>

            <div className="flex flex-col gap-1">
              <span className="text-[10px] font-black text-red-500 ml-4 italic">E-MAIL DO ESQUINÃO</span>
              <input type="email" placeholder="nome@esquinaodotche.com.br" value={email} onChange={(e) => limparEmail(e.target.value)}
                className="bg-black border-4 border-zinc-800 p-4 rounded-2xl text-lg font-black outline-none focus:border-red-600 transition-all lowercase font-mono" required />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <span className="text-[10px] font-black text-red-500 ml-2 italic">SENHA</span>
                <input type="password" placeholder="***" value={senha} onChange={(e) => setSenha(e.target.value)}
                  className="bg-black border-4 border-zinc-800 p-4 rounded-2xl text-lg font-black outline-none focus:border-red-600 transition-all" required />
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[10px] font-black text-red-500 ml-2 italic">CONFIRMAR</span>
                <input type="password" placeholder="***" value={confirmarSenha} onChange={(e) => setConfirmarSenha(e.target.value)}
                  className="bg-black border-4 border-zinc-800 p-4 rounded-2xl text-lg font-black outline-none focus:border-red-600 transition-all" required />
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <span className="text-[10px] font-black text-red-500 ml-4 italic">ÁREA DE ATUAÇÃO</span>
              <select value={cargo} onChange={(e) => setCargo(e.target.value)}
                className="bg-black border-4 border-zinc-800 p-4 rounded-2xl text-lg font-black outline-none focus:border-red-600 transition-all text-white cursor-pointer uppercase">
                <option value="COZINHA">COZINHA (CHAPA)</option>
                <option value="COPA">COPA (GARÇOM)</option>
                <option value="CAIXA">CAIXA (ATENDENTE)</option>
              </select>
            </div>

            <button disabled={loading} className="w-full bg-red-600 text-white py-5 rounded-2xl font-black text-xl border-b-8 border-red-900 active:border-0 transition-all mt-4 uppercase italic shadow-lg">
              {loading ? 'ENVIANDO...' : 'SOLICITAR ACESSO'}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}