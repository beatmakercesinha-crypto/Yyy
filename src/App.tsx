import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { ProfessionalWorkstation } from './components/ProfessionalWorkstation';
import { TechDocumentation } from './components/TechDocumentation';
import { PresetSelector } from './components/PresetSelector';
import { HistoryViewer } from './components/HistoryViewer';
import { ExamplePreset, HistoryItem } from './types';
import { getStoredHistory } from './utils/historyStorage';
import { BookOpen, Sparkles, Terminal, History, ArrowRight, ShieldCheck } from 'lucide-react';

export default function App() {
  const [activeView, setActiveView] = useState<'workstation' | 'presets' | 'history' | 'docs'>('workstation');
  const [isOnline, setIsOnline] = useState<boolean>(true);
  const [historyCount, setHistoryCount] = useState<number>(0);
  const [prefillItem, setPrefillItem] = useState<HistoryItem | ExamplePreset | null>(null);

  const refreshHistoryCount = () => {
    const list = getStoredHistory();
    setHistoryCount(list.length);
  };

  // Check backend server status & initialize history count
  useEffect(() => {
    fetch('/api/health')
      .then((r) => r.json())
      .then(() => setIsOnline(true))
      .catch(() => setIsOnline(false));

    refreshHistoryCount();
  }, []);

  const handleSelectPreset = (preset: ExamplePreset) => {
    setPrefillItem(preset);
    setActiveView('workstation');
  };

  const handleLoadHistoryItem = (item: HistoryItem) => {
    setPrefillItem(item);
    setActiveView('workstation');
  };

  return (
    <div className="min-h-screen bg-[#0F0F0F] text-[#E5E5E5] font-body py-6 px-4 sm:px-6 lg:px-10 selection:bg-[#FF3E00] selection:text-white brutalist-grid">
      <div className="max-w-6xl mx-auto border-x-0 sm:border-x-2 border-[#222222] px-0 sm:px-4">
        {/* Main Header Rail */}
        <Header 
          activeView={activeView} 
          setActiveView={setActiveView} 
          isOnline={isOnline} 
          historyCount={historyCount}
        />

        {/* Dynamic Views */}
        <main className="mt-6" id="main-content">
          {activeView === 'workstation' && (
            <div className="space-y-8 animate-in fade-in duration-200">
              <ProfessionalWorkstation 
                onSelectPreset={handleSelectPreset}
                prefillItem={prefillItem}
                onHistoryUpdated={refreshHistoryCount}
                onNavigateToHistory={() => setActiveView('history')}
              />

              {/* Bottom Quick Rails */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Quick Jump to Test Presets */}
                <div className="bg-[#1A1A1A] border-2 border-[#333333] p-5 flex flex-col justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-[#FF3E00] mb-1">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>BANCO DE AMOSTRAS PERICIAIS</span>
                    </div>
                    <h4 className="font-display text-base font-black text-[#E5E5E5] uppercase tracking-tight">
                      Casos de Teste & Presets
                    </h4>
                    <p className="font-body text-xs text-[#999999] mt-0.5 leading-relaxed">
                      Carregue casos clássicos de desinformação médica, golpes via Pix, áudios sintéticos e notícias oficiais.
                    </p>
                  </div>
                  <button
                    id="btn-goto-presets"
                    onClick={() => setActiveView('presets')}
                    className="px-4 py-2.5 bg-[#0F0F0F] hover:bg-[#222222] border-2 border-[#444444] hover:border-[#E5E5E5] text-[#E5E5E5] font-mono text-xs font-bold uppercase tracking-wider flex items-center justify-between transition-all cursor-pointer"
                  >
                    <span>EXPLORAR CASOS DE TESTE</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#FF3E00]" />
                  </button>
                </div>

                {/* Quick Jump to History */}
                <div className="bg-[#1A1A1A] border-2 border-[#333333] p-5 flex flex-col justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-[#00FF41] mb-1">
                      <History className="w-3.5 h-3.5" />
                      <span>REGISTRO DE LAUDOS E AUDITORIAS</span>
                    </div>
                    <h4 className="font-display text-base font-black text-[#E5E5E5] uppercase tracking-tight">
                      Dossiês & Cadeia de Custódia
                    </h4>
                    <p className="font-body text-xs text-[#999999] mt-0.5 leading-relaxed">
                      Consulte todas as perícias salvas com hashes SHA-256, filtros e emissão de laudos oficiais.
                    </p>
                  </div>
                  <button
                    id="btn-goto-history"
                    onClick={() => setActiveView('history')}
                    className="px-4 py-2.5 bg-[#0F0F0F] hover:bg-[#222222] border-2 border-[#444444] hover:border-[#E5E5E5] text-[#E5E5E5] font-mono text-xs font-bold uppercase tracking-wider flex items-center justify-between transition-all cursor-pointer"
                  >
                    <span>VER HISTÓRICO ({historyCount} LAUDOS)</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#00FF41]" />
                  </button>
                </div>

                {/* Quick Jump to Docs Brutalist Banner */}
                <div className="bg-[#1A1A1A] border-2 border-[#333333] p-5 flex flex-col justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-[#FF3E00] mb-1">
                      <Terminal className="w-3.5 h-3.5" />
                      <span>INTEGRAÇÃO API // KODULAR BLOCKS</span>
                    </div>
                    <h4 className="font-display text-base font-black text-[#E5E5E5] uppercase tracking-tight">
                      Exportar para Kodular APK
                    </h4>
                    <p className="font-body text-xs text-[#999999] mt-0.5 leading-relaxed">
                      Diagramas de blocos, chamadas REST prontas e parsing de JSON para compilar seu app mobile.
                    </p>
                  </div>
                  <button
                    id="btn-goto-docs"
                    onClick={() => setActiveView('docs')}
                    className="px-4 py-2.5 bg-[#0F0F0F] hover:bg-[#222222] border-2 border-[#444444] hover:border-[#E5E5E5] text-[#E5E5E5] font-mono text-xs font-bold uppercase tracking-wider flex items-center justify-between transition-all cursor-pointer"
                  >
                    <span>VER ESPECIFICAÇÃO TÉCNICA</span>
                    <BookOpen className="w-3.5 h-3.5 text-[#FF3E00]" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeView === 'history' && (
            <div className="animate-in fade-in duration-200">
              <HistoryViewer onLoadIntoSimulator={handleLoadHistoryItem} />
            </div>
          )}

          {activeView === 'docs' && (
            <div className="animate-in fade-in duration-200">
              <TechDocumentation />
            </div>
          )}

          {activeView === 'presets' && (
            <div className="animate-in fade-in duration-200">
              <PresetSelector onSelectPreset={handleSelectPreset} />
            </div>
          )}
        </main>

        {/* Technical Brutalist Footer */}
        <footer className="mt-12 py-5 border-t-2 border-[#333333] bg-[#0A0A0A] px-4 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-[10px] text-[#777777] uppercase tracking-widest">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-[#00FF41]" />
            <span>FATO OU FAKE PRO // ESTAÇÃO FORENSE MULTIMODAL & ENGENHARIA KODULAR</span>
          </div>
          <div className="flex items-center gap-4 text-[#666666]">
            <span>IFCN FACT-CHECK</span>
            <span>•</span>
            <span>C2PA STANDARD</span>
            <span>•</span>
            <span>SHA-256 VAULT</span>
            <span>•</span>
            <span>GEMINI 2.5 API</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
