import React, { useState } from 'react';
import { Sparkles, ArrowRight, CheckCircle2, XCircle, AlertTriangle, FileText, Video, Volume2, Image as ImageIcon, Cpu, Terminal } from 'lucide-react';
import { PRESET_EXAMPLES } from '../data/presets';
import { ContentType, ExamplePreset } from '../types';
import { sounds } from '../utils/audioFeedback';

interface PresetSelectorProps {
  onSelectPreset: (preset: ExamplePreset) => void;
}

export const PresetSelector: React.FC<PresetSelectorProps> = ({ onSelectPreset }) => {
  const [filterType, setFilterType] = useState<ContentType | 'all'>('all');

  const filtered = filterType === 'all' 
    ? PRESET_EXAMPLES 
    : PRESET_EXAMPLES.filter((p) => p.type === filterType);

  const getVerdictBadge = (verdict: ExamplePreset['expectedVerdict']) => {
    switch (verdict) {
      case 'falso':
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold px-2 py-0.5 bg-[#FF3E00]/15 border border-[#FF3E00] text-[#FF3E00] uppercase tracking-wider">
            <XCircle className="w-3 h-3" />
            <span>FALSO / DESINFORMAÇÃO</span>
          </span>
        );
      case 'verdadeiro':
      case 'autentico':
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold px-2 py-0.5 bg-[#00FF41]/15 border border-[#00FF41] text-[#00FF41] uppercase tracking-wider">
            <CheckCircle2 className="w-3 h-3" />
            <span>AUTÊNTICO / OFICIAL</span>
          </span>
        );
      case 'gerado_ia':
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold px-2 py-0.5 bg-[#FF3E00]/15 border border-[#FF3E00] text-[#FF3E00] uppercase tracking-wider">
            <AlertTriangle className="w-3 h-3" />
            <span>GERADO POR IA (GENAI)</span>
          </span>
        );
      case 'incerto':
      default:
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold px-2 py-0.5 bg-[#FFB800]/15 border border-[#FFB800] text-[#FFB800] uppercase tracking-wider">
            <AlertTriangle className="w-3 h-3" />
            <span>SUSPEITO / INCERTO</span>
          </span>
        );
    }
  };

  const getIcon = (type: ContentType) => {
    switch (type) {
      case 'texto': return <FileText className="w-4 h-4 text-[#CCCCCC]" />;
      case 'video': return <Video className="w-4 h-4 text-[#FF3E00]" />;
      case 'audio': return <Volume2 className="w-4 h-4 text-[#00FF41]" />;
      case 'imagem': return <ImageIcon className="w-4 h-4 text-[#FFB800]" />;
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto" id="preset-selector-container">
      {/* Header Banner */}
      <div className="bg-[#1A1A1A] border-2 border-[#333333] p-6 sm:p-7 text-[#E5E5E5]">
        <div className="flex items-center gap-2 font-mono text-xs text-[#00FF41] uppercase tracking-widest mb-2">
          <Terminal className="w-4 h-4 text-[#00FF41]" />
          <span>[BANCO DE CASOS & AMOSTRAS DE CALIBRAÇÃO]</span>
        </div>
        <h2 className="font-display text-3xl sm:text-4xl font-black text-[#E5E5E5] uppercase tracking-tight mb-2">
          Amostras Pré-Configuradas
        </h2>
        <p className="font-body text-xs sm:text-sm text-[#AAAAAA] leading-relaxed">
          Selecione qualquer cenário para carregar automaticamente no bureau de checagem e testar as rotinas de verificação do Kodular Creator.
        </p>

        {/* Filter Buttons */}
        <div className="flex flex-wrap gap-2 mt-5 pt-4 border-t border-[#333333]">
          {(['all', 'texto', 'video', 'audio', 'imagem'] as const).map((type) => (
            <button
              key={type}
              onClick={() => {
                sounds.playKeyClack();
                setFilterType(type);
              }}
              className={`font-mono text-xs uppercase tracking-wider px-4 py-2 border transition-all cursor-pointer ${
                filterType === type
                  ? 'bg-[#E5E5E5] text-[#0F0F0F] font-black border-[#E5E5E5]'
                  : 'bg-[#0F0F0F] text-[#888888] border-[#333333] hover:text-[#E5E5E5] hover:bg-[#222222]'
              }`}
            >
              {type === 'all' ? 'TODAS AS AMOSTRAS' : `FORMATO: ${type}`}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Brutalist Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filtered.map((preset) => (
          <div
            key={preset.id}
            id={`preset-card-${preset.id}`}
            onClick={() => {
              sounds.playKeyClack();
              onSelectPreset(preset);
            }}
            className="bg-[#1A1A1A] hover:bg-[#222222] border-2 border-[#333333] hover:border-[#E5E5E5] p-5 cursor-pointer transition-all duration-150 group flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3 border-b border-[#2A2A2A] pb-2.5">
                <div className="flex items-center gap-2">
                  <div className="p-1 bg-black border border-[#333333]">
                    {getIcon(preset.type)}
                  </div>
                  <span className="font-mono text-[11px] uppercase tracking-widest font-bold text-[#AAAAAA]">
                    {preset.type}
                  </span>
                </div>
                {getVerdictBadge(preset.expectedVerdict)}
              </div>

              <h3 className="font-display text-lg font-black text-[#E5E5E5] group-hover:text-white transition-colors mb-1 uppercase tracking-tight">
                {preset.title}
              </h3>
              <p className="font-mono text-xs text-[#00FF41] mb-3">
                // {preset.summary}
              </p>

              <div className="bg-black border border-[#333333] p-3 mb-3 font-mono text-xs">
                <p className="text-[#CCCCCC] leading-relaxed line-clamp-3">
                  "{preset.content}"
                </p>
                {preset.mockFileName && (
                  <div className="mt-2 pt-2 border-t border-[#222222] font-mono text-[10px] text-[#777777]">
                    ARQUIVO VINCULADO: <span className="text-[#00FF41]">{preset.mockFileName}</span>
                  </div>
                )}
              </div>

              <p className="font-body text-xs text-[#888888] leading-relaxed">
                {preset.description}
              </p>
            </div>

            <div className="mt-5 pt-3 border-t border-[#2A2A2A] flex items-center justify-between text-xs font-mono font-bold text-[#E5E5E5] group-hover:text-[#FF3E00]">
              <span className="uppercase tracking-wider">CARREGAR NO BUREAU</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
