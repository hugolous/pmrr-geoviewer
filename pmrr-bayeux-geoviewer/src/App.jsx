import React, { useState } from 'react';
import './index.css';
import MapaRisco from './MapaRisco';
import logoPMRR from './assets/logo.png';

export default function App() {
  const [abaAtiva, setAbaAtiva] = useState('camadas');
  const geeAppUrl = "https://pmrr-bayeux.projects.earthengine.app/view/pmrrfase1";

  return (
    <div className="h-screen w-screen overflow-hidden flex flex-col bg-zinc-900 font-sans text-zinc-100 antialiased">
      
      {/* HEADER SEMÂNTICO */}
      <header className="bg-emerald-900 text-white flex items-center justify-between px-4 sm:px-6 py-3 shrink-0 shadow-md z-20 border-b border-emerald-800/50">
        <div className="flex items-center gap-4">
          <div className="bg-white/10 p-1.5 rounded-xl backdrop-blur-sm border border-white/10 hidden sm:block shrink-0">
            <img src={logoPMRR} alt="Logo PMRR Bayeux" className="h-10 w-auto object-contain" />
          </div>
          <div>
            <h1 className="text-sm sm:text-base md:text-lg font-black tracking-wide leading-tight">
              PMRR Bayeux — Sistema de Informações Geoespaciais
            </h1>
            <p className="text-[10px] sm:text-xs text-emerald-200/80 font-medium mt-0.5">
              UFPB • LAGERISCO • Fiocruz • FIOTEC • Defesa Civil Bayeux
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden lg:flex items-center gap-2 bg-emerald-950/50 px-3 py-1.5 rounded-full text-xs font-semibold border border-emerald-500/20 shadow-inner mr-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.8)]"></span>
            <span className="text-emerald-50">App GEE Fase 1 Ativo</span>
          </div>
          
          <a 
            href={geeAppUrl} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="bg-emerald-800 hover:bg-emerald-700 text-emerald-50 px-4 py-1.5 rounded-full text-xs font-bold border border-emerald-600/50 transition-colors shadow-sm flex items-center gap-1.5 group"
          >
            <span>Expandir GEE</span>
            <span className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">↗</span>
          </a>
        </div>
      </header>

      {/* ÁREA PRINCIPAL */}
      <main className="flex-1 flex flex-col md:flex-row overflow-hidden relative z-10">
        
        {/* PAINEL LATERAL ESQUERDO */}
        <aside className="w-full md:w-80 lg:w-96 bg-zinc-900 border-r border-zinc-800 flex flex-col shrink-0 z-20 shadow-2xl">
          
          {/* MENU DE ABAS */}
          <nav className="flex border-b border-zinc-800 bg-zinc-950 shrink-0">
            <button 
              onClick={() => setAbaAtiva('camadas')} 
              className={`flex-1 py-3.5 text-[11px] uppercase tracking-wider font-bold text-center border-b-2 transition-all ${
                abaAtiva === 'camadas' 
                  ? 'border-emerald-500 text-emerald-400 bg-zinc-900' 
                  : 'border-transparent text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900/50'
              }`}
            >
              <span className="block text-base mb-1">🗺️</span>
              Camadas
            </button>
            <button 
              onClick={() => setAbaAtiva('defesa')} 
              className={`flex-1 py-3.5 text-[11px] uppercase tracking-wider font-bold text-center border-b-2 transition-all ${
                abaAtiva === 'defesa' 
                  ? 'border-emerald-500 text-emerald-400 bg-zinc-900' 
                  : 'border-transparent text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900/50'
              }`}
            >
              <span className="block text-base mb-1">🛡️</span>
              Defesa Civil
            </button>
            <button 
              onClick={() => setAbaAtiva('sobre')} 
              className={`flex-1 py-3.5 text-[11px] uppercase tracking-wider font-bold text-center border-b-2 transition-all ${
                abaAtiva === 'sobre' 
                  ? 'border-emerald-500 text-emerald-400 bg-zinc-900' 
                  : 'border-transparent text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900/50'
              }`}
            >
              <span className="block text-base mb-1">ℹ️</span>
              Sobre
            </button>
          </nav>

          {/* CONTEÚDO DAS ABAS */}
          <div className="flex-1 overflow-y-auto custom-scrollbar p-5">
            
            {/* ABA: CAMADAS E RISCOS */}
            {abaAtiva === 'camadas' && (
              <div className="space-y-6 animate-in fade-in duration-500">
                
                {/* Card 1: Guia de Navegação */}
                <section className="bg-zinc-800/50 border border-zinc-700/50 rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    <h3 className="text-sm font-bold text-zinc-100">Guia de Navegação</h3>
                  </div>
                  <p className="text-xs text-zinc-400 mb-4 leading-relaxed">
                    O Web-SIG possui camadas dinâmicas renderizadas diretamente pelo satélite. Siga as instruções:
                  </p>
                  <ol className="space-y-3 text-xs text-zinc-300 list-decimal list-inside">
                    <li className="leading-relaxed">
                      <span className="text-zinc-100 font-semibold">Selecione o Grupo Temático</span> no menu superior do mapa.
                    </li>
                    <li className="leading-relaxed">
                      <span className="text-zinc-100 font-semibold">Alterne as camadas</span> no painel <span className="italic font-medium text-emerald-400">Layers</span> no canto superior direito.
                    </li>
                    <li className="leading-relaxed">
                      A <span className="text-zinc-100 font-semibold">legenda visual</span> correspondente aparecerá no canto inferior esquerdo automaticamente.
                    </li>
                  </ol>
                </section>

                {/* Card 2: Recursos Técnicos */}
                <section className="bg-emerald-900/10 border border-emerald-500/20 rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-4">
                    <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                    <h3 className="text-sm font-bold text-emerald-100">Recursos Técnicos</h3>
                  </div>
                  <p className="text-[11px] text-zinc-400 mb-4 leading-relaxed">
                    Acesso ao acervo geoespacial para equipes técnicas de geoprocessamento.
                  </p>
                  <div className="space-y-3">
                    <a 
                      href="#" 
                      className="flex items-center justify-between w-full bg-zinc-800 hover:bg-emerald-900/50 text-zinc-200 hover:text-emerald-300 px-4 py-3 rounded-lg text-xs font-semibold transition-all border border-zinc-700/50 hover:border-emerald-500/40 group shadow-sm"
                    >
                      <span className="flex items-center gap-2">
                        <svg className="w-4 h-4 text-emerald-500/70 group-hover:text-emerald-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                        Baixar Vetores (Drive)
                      </span>
                      <svg className="w-4 h-4 text-zinc-600 group-hover:text-emerald-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                    </a>
                    
                    <a 
                      href="#" 
                      className="flex items-center justify-between w-full bg-zinc-800 hover:bg-emerald-900/50 text-zinc-200 hover:text-emerald-300 px-4 py-3 rounded-lg text-xs font-semibold transition-all border border-zinc-700/50 hover:border-emerald-500/40 group shadow-sm"
                    >
                      <span className="flex items-center gap-2">
                        <svg className="w-4 h-4 text-emerald-500/70 group-hover:text-emerald-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2" /></svg>
                        Relatórios (Drive)
                      </span>
                      <svg className="w-4 h-4 text-zinc-600 group-hover:text-emerald-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                    </a>
                  </div>
                </section>
              </div>
            )}

            {/* ABA: DEFESA CIVIL */}
            {abaAtiva === 'defesa' && (
              <div className="space-y-6 animate-in fade-in duration-500">
                
                {/* Card 1: Contatos */}
                <section className="bg-red-950/20 border border-red-900/30 rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-4">
                    <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                    <h3 className="text-sm font-bold text-red-200">Contatos de Emergência</h3>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-red-900/40 p-3 rounded-lg border border-red-800/50 text-center">
                      <span className="block text-2xl font-black text-red-400 mb-1">199</span>
                      <span className="text-[10px] uppercase tracking-wider font-bold text-red-200/80">Defesa Civil</span>
                    </div>
                    <div className="bg-red-900/40 p-3 rounded-lg border border-red-800/50 text-center">
                      <span className="block text-2xl font-black text-red-400 mb-1">193</span>
                      <span className="text-[10px] uppercase tracking-wider font-bold text-red-200/80">Bombeiros</span>
                    </div>
                  </div>
                </section>

                {/* Card 2: Protocolos de Prevenção */}
                <section className="bg-zinc-800/50 border border-zinc-700/50 rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <svg className="w-5 h-5 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                    <h3 className="text-sm font-bold text-zinc-100">Protocolos de Prevenção</h3>
                  </div>
                  <div className="text-xs text-zinc-400 leading-relaxed space-y-3">
                    <p>
                      Em períodos de <strong>chuva intensa</strong> em Bayeux, o monitoramento em áreas de encosta e barreiras (marcadas em <span className="text-red-400 font-bold">vermelho</span> no mapa) é prioritário.
                    </p>
                    <p>
                      Em caso de trincas no solo, rachaduras nas paredes ou inclinação de árvores e postes, acione imediatamente a Defesa Civil.
                    </p>
                  </div>
                </section>
              </div>
            )}

            {/* ABA: SOBRE */}
            {abaAtiva === 'sobre' && (
              <div className="space-y-6 animate-in fade-in duration-500">
                
                <section className="bg-zinc-800/50 border border-zinc-700/50 rounded-xl p-4">
                  <div className="flex justify-center mb-4 pt-2">
                    <div className="flex overflow-hidden rounded-full shadow-md shrink-0">
                      <div className="w-3 h-8 bg-[#22c55e]"></div>
                      <div className="w-3 h-8 bg-[#f59e0b]"></div>
                      <div className="w-3 h-8 bg-[#ef4444]"></div>
                      <div className="w-3 h-8 bg-[#06b6d4]"></div>
                    </div>
                  </div>
                  <h3 className="text-center text-sm font-bold text-zinc-100 mb-4">Sobre o Projeto PMRR</h3>
                  <div className="text-xs text-zinc-400 leading-relaxed space-y-3">
                    <p>
                      O <strong>Plano Municipal de Redução de Riscos (PMRR) de Bayeux</strong> é um projeto focado no mapeamento geoespacial de áreas vulneráveis e prevenção de desastres.
                    </p>
                    <p>
                      A integração deste Web-SIG com o Google Earth Engine permite análises espaciais avançadas e suporte à decisão em tempo real.
                    </p>
                  </div>
                </section>

                <section className="bg-zinc-800/50 border border-zinc-700/50 rounded-xl p-4">
                  <h3 className="text-xs font-bold text-zinc-300 uppercase tracking-wider mb-3">Parceiros & Realização</h3>
                  <ul className="space-y-3 text-xs text-zinc-400">
                    <li className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded bg-zinc-700 flex items-center justify-center shrink-0">🎓</div>
                      <div>
                        <p className="font-bold text-zinc-200">UFPB / LAGERISCO</p>
                        <p className="text-[10px]">Coordenação Científica</p>
                      </div>
                    </li>
                    <li className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded bg-zinc-700 flex items-center justify-center shrink-0">💻</div>
                      <div>
                        <p className="font-bold text-zinc-200">Equipe de Desenvolvimento</p>
                        <p className="text-[10px]">Geoprocessamento e Infraestrutura de Código</p>
                      </div>
                    </li>
                    <li className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded bg-zinc-700 flex items-center justify-center shrink-0">🏛️</div>
                      <div>
                        <p className="font-bold text-zinc-200">Prefeitura de Bayeux</p>
                        <p className="text-[10px]">Defesa Civil Municipal</p>
                      </div>
                    </li>
                  </ul>
                </section>
              </div>
            )}

          </div>
          
          <div className="p-4 border-t border-zinc-800 text-center bg-zinc-950 shrink-0">
            <p className="text-[10px] text-zinc-500 uppercase tracking-wider font-semibold">Defesa Civil • Bayeux / PB</p>
            <p className="text-[9px] text-zinc-600 mt-1">© 2026 Todos os direitos reservados</p>
          </div>
        </aside>

        {/* ÁREA DO MAPA (Google Earth Engine) */}
        <section className="flex-1 h-full bg-zinc-950 relative min-h-[50vh] md:min-h-0">
          <MapaRisco />
        </section>

      </main>
    </div>
  );
}