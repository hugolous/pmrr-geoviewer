import React, { useState } from 'react';

export default function App() {
  const geeAppUrl = "https://pmrr-bayeux.projects.earthengine.app/view/pmrrfase1";
  
  // Estado para controlar a aba ativa na Sidebar
  const [activeTab, setActiveTab] = useState('camadas');

  return (
    <div className="flex flex-col h-screen w-screen overflow-hidden bg-gray-100 font-sans text-pmrr-text select-none">
      
      {/* 1. HEADER INSTITUCIONAL (Barra Superior) */}
      <header className="bg-pmrr-green-dark text-white h-14 px-4 flex items-center justify-between shadow-md z-20 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="bg-white text-pmrr-green-dark font-black text-xs px-2 py-1 rounded tracking-wider shadow-sm">
            SIG PMRR
          </div>
          <div>
            <h1 className="text-base font-bold tracking-wide leading-tight">
              PMRR Bayeux — Sistema de Informações Geoespaciais
            </h1>
            <p className="text-[11px] text-pmrr-green-light font-medium">
              UFPB • LAGERISCO • Fiocruz • FIOTEC • Defesa Civil Bayeux
            </p>
          </div>
        </div>

        {/* Badges de Status do Sistema */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 bg-black/20 px-3 py-1 rounded-full text-xs font-medium border border-white/10">
            <span className="w-2 h-2 rounded-full bg-pmrr-green-light animate-pulse"></span>
            <span>App GEE Fase 1 Ativo</span>
          </div>
          <a
            href={geeAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-pmrr-green-light hover:bg-green-600 text-white text-xs font-semibold px-3 py-1.5 rounded transition shadow-sm flex items-center gap-1"
            title="Abrir em tela cheia no Google Earth Engine"
          >
            <span>Expandir GEE</span>
            <span className="text-xs">↗</span>
          </a>
        </div>
      </header>

      {/* 2. CORPO DO SISTEMA (Sidebar estilo SIG + Mapa GEE) */}
      <div className="flex flex-1 overflow-hidden relative">
        
        {/* BARRA LATERAL (WebGIS Sidebar) */}
        <aside className="w-80 md:w-96 bg-white border-r border-gray-300 flex flex-col z-10 shadow-lg">
          
          {/* Navegação por Abas (Estilo SIG) */}
          <div className="flex bg-gray-100 border-b border-gray-300 text-xs font-bold text-gray-600">
            <button
              onClick={() => setActiveTab('camadas')}
              className={`flex-1 py-2.5 text-center border-b-2 transition-colors ${
                activeTab === 'camadas'
                  ? 'border-pmrr-green-dark text-pmrr-green-dark bg-white'
                  : 'border-transparent hover:bg-gray-200'
              }`}
            >
              🗺️ Camadas & Riscos
            </button>
            <button
              onClick={() => setActiveTab('defesa')}
              className={`flex-1 py-2.5 text-center border-b-2 transition-colors ${
                activeTab === 'defesa'
                  ? 'border-pmrr-green-dark text-pmrr-green-dark bg-white'
                  : 'border-transparent hover:bg-gray-200'
              }`}
            >
              🛡️ Defesa Civil
            </button>
            <button
              onClick={() => setActiveTab('sobre')}
              className={`flex-1 py-2.5 text-center border-b-2 transition-colors ${
                activeTab === 'sobre'
                  ? 'border-pmrr-green-dark text-pmrr-green-dark bg-white'
                  : 'border-transparent hover:bg-gray-200'
              }`}
            >
              ℹ️ Sobre
            </button>
          </div>

          {/* Conteúdo das Abas */}
          <div className="flex-1 overflow-y-auto p-4 space-y-5">
            
            {/* ABA 1: CAMADAS E LEGENDA DE RISCOS */}
            {activeTab === 'camadas' && (
              <div className="space-y-4">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-pmrr-green-dark mb-1">
                    Mapeamento Geoespacial (Fase 1)
                  </h3>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    Visualização das áreas de vulnerabilidade, encostas e suscetibilidade a riscos hidrológicos e geológicos no município de Bayeux.
                  </p>
                </div>

                {/* Bloco da Legenda Oficial */}
                <div className="border border-gray-200 rounded-lg p-3 bg-gray-50 space-y-2.5">
                  <h4 className="text-xs font-bold text-gray-800 uppercase border-b border-gray-200 pb-1">
                    Legenda do Mapeamento
                  </h4>

                  <div className="space-y-2 text-xs">
                    <div className="flex items-center gap-2.5">
                      <span className="w-4 h-4 rounded bg-pmrr-red shrink-0 shadow-sm"></span>
                      <div>
                        <p className="font-semibold text-gray-800 leading-tight">Risco Alto / Muito Alto</p>
                        <p className="text-[10px] text-gray-500">Áreas de alta declividade / encostas e Inundações</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <span className="w-4 h-4 rounded bg-pmrr-yellow shrink-0 shadow-sm"></span>
                      <div>
                        <p className="font-semibold text-gray-800 leading-tight">Risco Médio</p>
                        <p className="text-[10px] text-gray-500">Áreas sob monitoramento preventivo</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <span className="w-4 h-4 rounded bg-pmrr-blue shrink-0 shadow-sm"></span>
                      <div>
                        <p className="font-semibold text-gray-800 leading-tight">Recursos Hídricos</p>
                        <p className="text-[10px] text-gray-500">Rios, canais e áreas sujeitas a alagamento</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Dica técnica de uso */}
                <div className="bg-blue-50 border-l-4 border-pmrr-blue p-3 text-xs text-blue-900 rounded-r">
                  <p className="font-semibold mb-1">💡 Dica de Navegação</p>
                  <p className="text-[11px] leading-relaxed">
                    Utilize as ferramentas do próprio painel do Earth Engine (lado direito) para alternar camadas e dar zoom.
                  </p>
                </div>
              </div>
            )}

            {/* ABA 2: DEFESA CIVIL E TÉCNICOS */}
            {activeTab === 'defesa' && (
              <div className="space-y-4 text-xs">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-pmrr-green-dark mb-1">
                    Painel do Técnico / Defesa Civil
                  </h3>
                  <p className="text-gray-600">
                    Informações e diretrizes estratégicas para tomada de decisão em campo.
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="p-3 bg-red-50 border border-red-200 rounded text-red-900">
                    <p className="font-bold">Setores Prioritários</p>
                    <p className="text-[11px] mt-0.5">Atenção redobrada em períodos de alta pluviosidade nas áreas avermelhadas do mapa.</p>
                  </div>

                  <div className="p-3 bg-gray-50 border border-gray-200 rounded text-gray-800">
                    <p className="font-bold">Download de Relatórios</p>
                    <p className="text-[11px] text-gray-500 mt-0.5">Mapeamentos vetoriais e dados completos estarão disponíveis nas próximas fases.</p>
                  </div>
                </div>
              </div>
            )}

            {/* ABA 3: SOBRE O PROJETO */}
            {activeTab === 'sobre' && (
              <div className="space-y-3 text-xs text-gray-700">
                <h3 className="text-xs font-bold uppercase tracking-wider text-pmrr-green-dark">
                  Sobre o Projeto PMRR
                </h3>
                <p className="leading-relaxed">
                  O <strong>Plano Municipal de Redução de Riscos de Bayeux/PB</strong> é uma iniciativa financiada pela <strong>Fiocruz</strong> via <strong>FIOTEC</strong>, sob coordenação do Prof. Dr. Saulo Roberto Vital (UFPB/LAGERISCO).
                </p>
                <div className="p-2.5 bg-gray-100 rounded text-[11px] space-y-1">
                  <p><strong>Coordenação:</strong> LAGERISCO / UFPB</p>
                  <p><strong>Desenvolvimento:</strong> Sistema GeoViewer (UFPB Rio Tinto)</p>
                </div>
              </div>
            )}

          </div>

          {/* RODAPÉ DA SIDEBAR */}
          <footer className="p-3 border-t border-gray-200 bg-gray-50 text-[10px] text-gray-500 text-center">
            PMRR Bayeux © 2026 — Desenvolvido pela Equipe de TI e Geoprocessamento UFPB
          </footer>
        </aside>

        {/* 3. PAINEL CENTRAL (VIEWPORT DO MAPA - GEE IFRAME) */}
        <main className="flex-1 h-full bg-gray-200 relative">
          <iframe
            src={geeAppUrl}
            title="PMRR Bayeux - SIG Google Earth Engine"
            className="w-full h-full border-0"
            allow="geolocation"
            loading="lazy"
          />
        </main>

      </div>
    </div>
  );
}