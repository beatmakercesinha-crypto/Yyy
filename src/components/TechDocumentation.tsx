import React, { useState } from 'react';
import { 
  BookOpen, 
  Copy, 
  Check, 
  Code, 
  ExternalLink, 
  AlertCircle, 
  ShieldAlert, 
  Sparkles,
  Layers,
  Terminal,
  Cpu
} from 'lucide-react';
import { KODULAR_SECTIONS } from '../data/kodularGuides';
import { sounds } from '../utils/audioFeedback';

export const TechDocumentation: React.FC = () => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copyToClipboard = (text: string, id: string) => {
    sounds.playKeyClack();
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto" id="tech-docs-container">
      {/* Header Info */}
      <div className="bg-[#1A1A1A] border-2 border-[#333333] p-6 sm:p-7 text-[#E5E5E5] relative">
        <div className="flex items-center gap-2 font-mono text-xs text-[#00FF41] uppercase tracking-widest mb-2">
          <Terminal className="w-4 h-4 text-[#00FF41]" />
          <span>[MANUAL DE ENGENHARIA KODULAR CREATOR // REST & BLOCKS]</span>
        </div>
        <h2 className="font-display text-3xl sm:text-4xl font-black text-[#E5E5E5] uppercase tracking-tight mb-2">
          Ficha Técnica de Integração
        </h2>
        <p className="font-body text-xs sm:text-sm text-[#AAAAAA] leading-relaxed max-w-3xl">
          Parâmetros, rotas HTTP e arquitetura de blocos prontos dos componentes <strong>Web</strong>, <strong>TinyDB</strong> e <strong>Notifier</strong> para compilar o APK no Kodular Creator.
        </p>
      </div>

      {/* Integration Cards */}
      <div className="space-y-6">
        {KODULAR_SECTIONS.map((section) => (
          <div
            key={section.id}
            id={`card-${section.id}`}
            className="bg-[#1A1A1A] border-2 border-[#333333] p-6 text-[#E5E5E5] transition-all hover:border-[#555555]"
          >
            {/* Title & Badge */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-3 border-b border-[#2A2A2A] pb-3">
              <h3 className="font-mono text-base font-bold text-[#E5E5E5] uppercase tracking-wider flex items-center gap-2">
                <Code className="w-4 h-4 text-[#FF3E00]" />
                <span>{section.title}</span>
              </h3>
              <span className="text-[11px] font-mono font-bold px-3 py-1 bg-[#0F0F0F] border border-[#444444] text-[#00FF41] uppercase tracking-wider">
                {section.badge}
              </span>
            </div>

            <p className="font-body text-xs sm:text-sm text-[#BBBBBB] mb-4 leading-relaxed">
              {section.description}
            </p>

            {/* Warning Note if exists */}
            {section.warningNote && (
              <div className="mb-4 p-3 bg-[#FF3E00]/10 border-2 border-[#FF3E00] text-xs font-mono text-[#E5E5E5] flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-[#FF3E00] shrink-0 mt-0.5" />
                <div className="leading-relaxed">
                  <strong className="text-[#FF3E00] block font-bold uppercase mb-0.5">AVISO DE COMPATIBILIDADE / PLANO:</strong>
                  {section.warningNote}
                </div>
              </div>
            )}

            {/* Endpoint / Parameters Box */}
            {section.endpointUrl !== 'N/A (Estrutura Local)' && (
              <div className="mb-4 bg-black border border-[#333333] p-4 font-mono text-xs">
                <div className="flex justify-between items-center text-[10px] text-[#777777] uppercase tracking-wider mb-2 border-b border-[#222222] pb-1">
                  <span>ENDPOINT [{section.method}]</span>
                  <button
                    onClick={() => copyToClipboard(section.endpointUrl, `url-${section.id}`)}
                    className="flex items-center gap-1 text-[#CCCCCC] hover:text-[#00FF41] cursor-pointer"
                  >
                    {copiedId === `url-${section.id}` ? <Check className="w-3 h-3 text-[#00FF41]" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedId === `url-${section.id}` ? 'COPIADO!' : 'COPIAR URL'}</span>
                  </button>
                </div>
                <div className="overflow-x-auto text-[#00FF41] select-all font-mono py-1 break-all">
                  {section.endpointUrl}
                </div>

                {section.paramsOrBody && (
                  <div className="mt-3 pt-2 border-t border-[#222222] text-[11px] text-[#AAAAAA]">
                    <span className="text-[#666666] block text-[10px] uppercase mb-1">PARÂMETROS / BODY:</span>
                    <pre className="whitespace-pre-wrap font-mono text-xs text-[#E5E5E5] bg-[#0A0A0A] p-2.5 border border-[#222222]">
                      {section.paramsOrBody}
                    </pre>
                  </div>
                )}
              </div>
            )}

            {/* Kodular Blocks Examples */}
            {section.kodularBlocks && section.kodularBlocks.length > 0 && (
              <div className="space-y-3 mt-4">
                <div className="font-mono text-xs text-[#888888] uppercase tracking-wider flex items-center gap-2">
                  <Layers className="w-3.5 h-3.5 text-[#FF3E00]" />
                  <span>ESTRUTURA DE BLOCOS KODULAR:</span>
                </div>

                {section.kodularBlocks.map((block, idx) => {
                  const blockKey = `${section.id}-block-${idx}`;
                  return (
                    <div key={idx} className="bg-black border border-[#333333] overflow-hidden">
                      <div className="flex items-center justify-between px-3 py-2 bg-[#141414] border-b border-[#333333] text-xs font-mono text-[#AAAAAA]">
                        <span className="font-bold text-[#E5E5E5]">{block.title}</span>
                        <button
                          onClick={() => copyToClipboard(block.code, blockKey)}
                          className="flex items-center gap-1 text-[10px] uppercase px-2.5 py-1 bg-[#222222] hover:bg-[#333333] text-[#E5E5E5] border border-[#444444] transition-colors cursor-pointer"
                        >
                          {copiedId === blockKey ? <Check className="w-3 h-3 text-[#00FF41]" /> : <Copy className="w-3 h-3" />}
                          <span>{copiedId === blockKey ? 'COPIADO' : 'COPIAR BLOCO'}</span>
                        </button>
                      </div>

                      <pre className="p-4 font-mono text-xs text-[#00FF41] overflow-x-auto leading-relaxed bg-[#050505]">
                        <code>{block.code}</code>
                      </pre>

                      <div className="px-3.5 py-2.5 bg-[#0F0F0F] border-t border-[#222222] text-[11px] font-mono text-[#888888]">
                        <strong className="text-[#E5E5E5] uppercase">EXECUÇÃO:</strong> {block.explanation}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Security & Production Checklist */}
      <div className="bg-[#1A1A1A] border-2 border-[#333333] p-6 text-[#E5E5E5]">
        <h3 className="font-display text-2xl font-black text-[#E5E5E5] uppercase tracking-tight mb-4 flex items-center gap-2.5">
          <ShieldAlert className="w-6 h-6 text-[#FF3E00]" />
          <span>CHECKLIST DE SEGURANÇA E DEPLOY NO KODULAR</span>
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
          <div className="bg-[#0F0F0F] p-4 border border-[#333333]">
            <h4 className="font-bold text-[#FF3E00] uppercase mb-1.5 flex items-center gap-2">
              <span>01. PROTEÇÃO DE API KEYS</span>
            </h4>
            <p className="leading-relaxed text-[#999999]">
              Nunca insira chaves secretas de API em blocos de texto estáticos no Kodular. O APK pode ser facilmente descompilado via jadx/apktool. Centralize as chamadas em um Cloud Run / Proxy Seguro.
            </p>
          </div>

          <div className="bg-[#0F0F0F] p-4 border border-[#333333]">
            <h4 className="font-bold text-[#00FF41] uppercase mb-1.5 flex items-center gap-2">
              <span>02. SCORE PROBABILÍSTICO</span>
            </h4>
            <p className="leading-relaxed text-[#999999]">
              Exiba sempre a barra de confiança (0 a 100%). Modelos de IA e visores heurísticos exigem contexto de probabilidade para evitar conclusões precipitadas em investigações.
            </p>
          </div>

          <div className="bg-[#0F0F0F] p-4 border border-[#333333]">
            <h4 className="font-bold text-[#E5E5E5] uppercase mb-1.5 flex items-center gap-2">
              <span>03. CONTROLE DE TIMEOUTS</span>
            </h4>
            <p className="leading-relaxed text-[#999999]">
              Ajuste o <code>Web1.Timeout</code> para 15.000 ms. Verificações síncronas de vídeo e áudio via Sightengine levam alguns segundos para o scan dos quadros.
            </p>
          </div>

          <div className="bg-[#0F0F0F] p-4 border border-[#333333]">
            <h4 className="font-bold text-[#E5E5E5] uppercase mb-1.5 flex items-center gap-2">
              <span>04. GESTÃO DE TAMANHO DE UPLOAD</span>
            </h4>
            <p className="leading-relaxed text-[#999999]">
              Limite arquivos de mídia no Kodular a menos de 15MB antes do upload multipart para economizar memória do dispositivo e respeitar limites de cota da API.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
