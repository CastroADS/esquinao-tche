"use client"

import React, { useState } from 'react'
import { createClient } from '@supabase/supabase-js'

export default function LoginPage() {
  const [identificacao, setIdentificacao] = useState('')
  const [senha, setSenha] = useState('')
  
  // Inicialização estável do Supabase
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  const supabase = createClient(supabaseUrl, supabaseAnonKey)

  // Função para Login Social (Gmail) - AJUSTADA PARA CODESPACES NO CHROMEBOOK
  const loginComGmail = async () => {
    // No Codespaces, window.location.origin pega a URL do GitHub Preview
    const baseUrl = window.location.origin

    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        // Redireciona para o callback na sua URL do GitHub
        redirectTo: `${baseUrl}/auth/callback`,
        // Garante o link limpo (?code=) em vez do link gigante (#access_token)
        queryParams: {
          access_type: 'offline',
          prompt: 'consent',
        },
      },
    })
    if (error) console.error('Erro no login Gmail:', error.message)
  }

  // Função para Login Tradicional
  const handleLoginTradicional = async (e: React.FormEvent) => {
    e.preventDefault()
    
    const { data, error } = await supabase.auth.signInWithPassword({
      email: identificacao,
      password: senha,
    })

    if (error) {
      alert("ERRO NO LOGIN: " + error.message)
    } else {
      window.location.href = '/'
    }
  }

  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center font-sans">
      
      {/* --- LOGOA E CABEÇALHO --- */}
      <div className="w-full p-12 flex flex-col items-center border-b border-zinc-800 bg-zinc-900/40 backdrop-blur-md">
        <h1 className="text-6xl font-black italic tracking-tighter text-red-600 uppercase">
          ESQUINÃO <span className="text-white text-4xl">DO TCHÊ</span>
        </h1>
        <p className="text-zinc-500 text-[10px] font-black tracking-[0.5em] uppercase mt-4">
          Sistema de Gestão Integrada
        </p>
      </div>

      <div className="flex-1 flex flex-col justify-center w-full max-w-[500px] px-6 py-10">
        <div className="bg-zinc-900/40 p-10 md:p-14 rounded-[32px] border border-zinc-800/50 shadow-2xl backdrop-blur-sm">
          
          <div className="mb-10">
            <h2 className="text-3xl font-medium mb-2 text-zinc-100 tracking-tight">Sign in</h2>
            <p className="text-zinc-400 text-lg">Use sua conta do Esquinão</p>
          </div>

          <form onSubmit={handleLoginTradicional} className="flex flex-col gap-10">
            
            {/* IDENTIFICAÇÃO */}
            <div className="relative group">
              <input 
                type="text" 
                value={identificacao}
                onChange={(e) => setIdentificacao(e.target.value)}
                required 
                className="w-full bg-transparent border-b border-zinc-700 py-2 focus:outline-none focus:border-red-600 peer transition-all text-white text-xl font-light"
              />
              <label 
                className={`absolute left-0 transition-all duration-300 pointer-events-none 
                ${identificacao ? '-translate-y-8 text-sm text-red-500' : 'bottom-2 text-zinc-500'} 
                peer-focus:-translate-y-8 peer-focus:text-sm peer-focus:text-red-500`}
              >
                E-mail ou usuário
              </label>
              <div className="absolute bottom-0 left-1/2 w-0 h-[2px] bg-red-600 transition-all duration-300 group-focus-within:w-full group-focus-within:left-0"></div>
            </div>

            {/* SENHA */}
            <div className="relative group">
              <input 
                type="password" 
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                required 
                className="w-full bg-transparent border-b border-zinc-700 py-2 focus:outline-none focus:border-red-600 peer transition-all text-white text-xl font-light"
              />
              <label 
                className={`absolute left-0 transition-all duration-300 pointer-events-none 
                ${senha ? '-translate-y-8 text-sm text-red-500' : 'bottom-2 text-zinc-500'} 
                peer-focus:-translate-y-8 peer-focus:text-sm peer-focus:text-red-500`}
              >
                Sua senha
              </label>
              <div className="absolute bottom-0 left-1/2 w-0 h-[2px] bg-red-600 transition-all duration-300 group-focus-within:w-full group-focus-within:left-0"></div>
            </div>

            <div className="flex items-center justify-between mt-4">
              <button type="button" className="text-red-500 text-sm font-bold hover:text-red-400 transition-colors">
                Esqueceu a senha?
              </button>
              <button 
                type="submit"
                className="bg-red-600 hover:bg-red-700 text-white px-12 py-4 rounded-xl font-bold tracking-widest text-xs transition-all active:scale-95 shadow-lg shadow-red-900/40"
              >
                PRÓXIMO
              </button>
            </div>
          </form>

          {/* ACESSO SOCIAL */}
          <div className="mt-16 space-y-8">
            <div className="relative">
               <div className="absolute inset-0 flex items-center">
                 <div className="w-full border-t border-zinc-800"></div>
               </div>
               <div className="relative flex justify-center text-[10px] uppercase font-black tracking-[0.2em]">
                 <span className="bg-[#0c0c0c] px-4 text-zinc-600">Ou acesse rápido via</span>
               </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <button 
                type="button"
                onClick={loginComGmail}
                className="flex items-center justify-center gap-3 bg-white text-black h-14 rounded-2xl font-black text-[11px] hover:bg-zinc-200 transition-all uppercase shadow-md active:scale-95"
              >
                <img 
                  src="https://www.gstatic.com/images/branding/product/1x/googleg_48dp.png" 
                  alt="Google" 
                  className="w-5 h-5"
                />
                Gmail
              </button>

              <button 
                type="button"
                className="flex items-center justify-center gap-3 bg-zinc-800 text-white h-14 rounded-2xl font-black text-[11px] hover:bg-zinc-700 transition-all uppercase shadow-md active:scale-95"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 384 512">
                  <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/>
                </svg>
                iCloud
              </button>
            </div>
          </div>
        </div>
        
        <div className="text-center mt-12">
          <p className="text-zinc-600 text-[11px] font-bold uppercase tracking-widest">
            Novo no time? <a href="/cadastro" className="text-red-600 hover:underline decoration-2 underline-offset-4 font-black">Faça seu Cadastro</a>
          </p>
        </div>
      </div>
    </main>
  )
}