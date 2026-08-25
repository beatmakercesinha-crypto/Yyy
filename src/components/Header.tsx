import React from 'react';
import { BookOpen, Sparkles, History, Activity, Shield, ShieldCheck } from 'lucide-react';

interface HeaderProps {
  activeView: 'workstation' | 'presets' | 'history' | 'docs';
  setActiveView: (view: 'workstation' | 'presets' | 'history' | 'docs') => void;
  isOnline: boolean;
  historyCount?: number;
}

export const Header: React.FC<HeaderProps> = ({ activeView, setActiveView, isOnline, historyCount = 0 }) => {
  return (
    <header className="border-b-2 border-[#333333] bg-[#0F0F0F] pb-5 mb-6" id="app-header">
      {/* Top Technical Status Rail */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-[#222222]">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[#888888]">
            <span className="w-2 h-2 rounded-full bg-[#00FF41] glow-green" />
            <span className="text-[#00FF41] font-bold">ESTAÇÃO FORENSE MULTIMODAL PRO V.5.0</span>
            <span className="text-[#444444]">|</span>
            <span className="hidden sm:inline text-[#888888]">IFCN & C2PA COMPLIANT</span>
          </div>
        </div>

        <div className="flex items-center gap-3 font-mono text-[11px]">
          <div className="flex items-center gap-2 bg-[#1A1A1A] border border-[#333333] px-2.5 py-1 text-[#E5E5E5]">
            <Activity className="w-3 h-3 text-[#00FF41]" />
            <span className="uppercase text-[10px] tracking-wider text-[#888888]">MOTOR:</span>
            <span className={isOnline ? 'text-[#00FF41] font-bold' : 'text-[#FF3E00] font-bold'}>
              {isOnline ? 'ONLINE (GEMINI 2.5 + CLAIM API)' : 'OFFLINE'}
            </span>
          </div>

          <div className="hidden md:flex items-center gap-1.5 bg-[#141414] border border-[#262626] px-2.5 py-1 text-[10px] text-[#777777] uppercase tracking-wider">
            <Shield className="w-3 h-3 text-[#00FF41]" />
            <span>CUSTÓDIA SHA-256</span>
          </div>
        </div>
      </div>

      {/* Main Title & Navigation Rail */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
        <div>
          <div className="flex items-baseline gap-3">
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black text-[#E5E5E5] tracking-[-2px] uppercase leading-none">
              FATO<span className="text-[#FF3E00]">OU</span>FAKE
            </h1>
            <span className="font-mono text-[11px] text-[#00FF41] bg-[#00FF41]/10 border border-[#00FF41]/30 px-2.5 py-0.5 uppercase tracking-wider font-bold">
              PRO FORENSIC SUITE
            </span>
          </div>
          <p className="font-body text-xs sm:text-sm text-[#999999] max-w-2xl mt-2 leading-relaxed">
            Central profissional de investigação pericial de fatos, perícia espectral de desinformação, detecção de IA/Deepfakes em áudio, vídeo e imagem, emissão de laudos técnicos e integração REST para Kodular Creator.
          </p>
        </div>

        {/* View Switcher Tabs - Brutalist Rail */}
        <div className="flex flex-wrap items-center gap-1 bg-[#1A1A1A] p-1 border-2 border-[#333333] shrink-0 self-start lg:self-auto" id="view-tabs">
          
          <button
            id="tab-btn-workstation"
            onClick={() => setActiveView('workstation')}
            className={`flex items-center gap-2 px-3 sm:px-3.5 py-2 text-xs font-mono uppercase tracking-wider transition-all duration-100 cursor-pointer ${
              activeView === 'workstation'
                ? 'bg-[#00FF41] text-black font-black border border-[#00FF41]'
                : 'text-[#888888] hover:text-[#E5E5E5] hover:bg-[#262626] bg-transparent'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>01. Estação de Perícia</span>
          </button>

          <button
            id="tab-btn-presets"
            onClick={() => setActiveView('presets')}
            className={`flex items-center gap-2 px-3 sm:px-3.5 py-2 text-xs font-mono uppercase tracking-wider transition-all duration-100 cursor-pointer ${
              activeView === 'presets'
                ? 'bg-[#E5E5E5] text-[#0F0F0F] font-black border border-[#E5E5E5]'
                : 'text-[#888888] hover:text-[#E5E5E5] hover:bg-[#262626] bg-transparent'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>02. Casos de Teste</span>
          </button>

          <button
            id="tab-btn-history"
            onClick={() => setActiveView('history')}
            className={`flex items-center gap-2 px-3 sm:px-3.5 py-2 text-xs font-mono uppercase tracking-wider transition-all duration-100 cursor-pointer ${
              activeView === 'history'
                ? 'bg-[#E5E5E5] text-[#0F0F0F] font-black border border-[#E5E5E5]'
                : 'text-[#888888] hover:text-[#E5E5E5] hover:bg-[#262626] bg-transparent'
            }`}
          >
            <History className="w-3.5 h-3.5" />
            <span>03. Histórico & Laudos</span>
            {historyCount > 0 && (
              <span className={`text-[10px] px-1.5 py-0.2 font-mono font-bold ${
                activeView === 'history' ? 'bg-black text-[#00FF41]' : 'bg-[#2A2A2A] text-[#E5E5E5]'
              }`}>
                {historyCount}
              </span>
            )}
          </button>

          <button
            id="tab-btn-docs"
            onClick={() => setActiveView('docs')}
            className={`flex items-center gap-2 px-3 sm:px-3.5 py-2 text-xs font-mono uppercase tracking-wider transition-all duration-100 cursor-pointer ${
              activeView === 'docs'
                ? 'bg-[#E5E5E5] text-[#0F0F0F] font-black border border-[#E5E5E5]'
                : 'text-[#888888] hover:text-[#E5E5E5] hover:bg-[#262626] bg-transparent'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>04. API & Kodular</span>
          </button>
        </div>
      </div>
    </header>
  );
};
