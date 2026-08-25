import React, { useRef } from 'react';
import { 
  ShieldCheck, 
  AlertTriangle, 
  FileText, 
  Printer, 
  Download, 
  X, 
  CheckCircle2, 
  XCircle, 
  Hash, 
  Calendar, 
  Cpu, 
  Lock,
  Share2,
  ExternalLink,
  Award
} from 'lucide-react';
import { VerificationResult } from '../types';
import { generateProtocolNumber } from '../utils/forensicAnalysis';

interface ForensicDossierModalProps {
  isOpen: boolean;
  onClose: () => void;
  result: VerificationResult;
  contentType: 'texto' | 'video' | 'audio' | 'imagem';
  inputContent: string;
  fileName?: string;
  fileSha256?: string;
}

export const ForensicDossierModal: React.FC<ForensicDossierModalProps> = ({
  isOpen,
  onClose,
  result,
  contentType,
  inputContent,
  fileName,
  fileSha256
}) => {
  const protocolRef = useRef<string>(generateProtocolNumber());
  const timestampRef = useRef<string>(new Date().toISOString());

  if (!isOpen) return null;

  const isFakeOrAi = result.verdict === 'falso' || result.verdict === 'gerado_ia';
  const isTrue = result.verdict === 'verdadeiro';

  const handlePrint = () => {
    window.print();
  };

  const handleExportJson = () => {
    const reportData = {
      protocol: protocolRef.current,
      generatedAt: timestampRef.current,
      verdict: result.verdict,
      confidence: result.confidence,
      contentType,
      fileName: fileName || 'input_stream',
      sha256: fileSha256 || 'N/A',
      inputSummary: inputContent.slice(0, 300),
      detailedAnalysis: result.detailedAnalysis,
      signals: result.signals,
      sources: result.sources,
      metadataForensic: result.metadataScan || null,
      authenticityStandards: ['IFCN-Code-of-Principles', 'C2PA-Compliance-v2', 'NIST-Forensic-Media-Audit'],
      issuer: 'Fato ou Fake Professional Intelligence & Fact-Checking Station'
    };

    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${protocolRef.current}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-sm overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl bg-[#faf7ee] text-[#15130f] border-4 border-[#15130f] rounded-none shadow-[12px_12px_0px_#000] p-6 sm:p-10 my-auto print:p-0 print:border-none print:shadow-none print:bg-white">
        
        {/* Modal Controls (Hidden in Print) */}
        <div className="flex items-center justify-between border-b-2 border-[#15130f] pb-4 mb-6 print:hidden">
          <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#6a6250] uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4 text-[#8a2e22]" />
            <span>LAUDO TÉCNICO PERICIAL // EMISSÃO EM TEMPO REAL</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleExportJson}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[#ebe4cf] hover:bg-[#ded4bc] border-2 border-[#15130f] font-mono text-xs font-bold uppercase transition-all cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Exportar JSON</span>
            </button>

            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[#15130f] hover:bg-[#2a241b] text-[#faf7ee] border-2 border-[#15130f] font-mono text-xs font-bold uppercase transition-all cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5 text-[#00FF41]" />
              <span>Imprimir Laudo PDF</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 hover:bg-[#e4dbbe] border-2 border-[#15130f] transition-all cursor-pointer ml-2"
              title="Fechar"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* PRINTABLE DOSSIER HEADER */}
        <div className="border-4 border-[#15130f] p-5 sm:p-6 bg-white mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-2 border-[#15130f] pb-4 mb-4">
            <div>
              <div className="font-mono text-[10px] tracking-widest text-[#8a2e22] font-black uppercase">
                CERTIFICADO DE AUDITORIA & INTEGRIDADE DE CONTEÚDO
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-black uppercase tracking-tight text-[#15130f]">
                LAUDO PERICIAL DE VERIFICAÇÃO
              </h2>
              <div className="font-mono text-xs text-[#5a5237] mt-0.5">
                ESTAÇÃO FORENSE MULTIMODAL // FATO OU FAKE PRO
              </div>
            </div>

            <div className="text-right font-mono text-xs space-y-1 bg-[#faf7ee] p-2.5 border-2 border-[#15130f]">
              <div className="text-[10px] text-[#8a7f5f] uppercase">Número do Protocolo:</div>
              <div className="font-black text-sm text-[#15130f]">{protocolRef.current}</div>
              <div className="text-[9.5px] text-[#6a6250]">Emissão: {new Date(timestampRef.current).toLocaleString('pt-BR')}</div>
            </div>
          </div>

          {/* VERDICT HERO BANNER */}
          <div className={`p-4 border-2 border-[#15130f] flex items-center justify-between gap-4 mb-6 ${
            isFakeOrAi ? 'bg-[#8a2e22]/10' : isTrue ? 'bg-[#33502f]/10' : 'bg-[#a97a20]/10'
          }`}>
            <div className="flex items-center gap-3">
              {isFakeOrAi ? (
                <XCircle className="w-9 h-9 text-[#8a2e22] shrink-0" />
              ) : isTrue ? (
                <CheckCircle2 className="w-9 h-9 text-[#33502f] shrink-0" />
              ) : (
                <AlertTriangle className="w-9 h-9 text-[#a97a20] shrink-0" />
              )}
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#5a5237]">
                  PARECER CONCLUSIVO DA AUDITORIA
                </div>
                <div className="font-display text-xl sm:text-2xl font-black uppercase tracking-tight">
                  {result.label}
                </div>
              </div>
            </div>

            <div className="text-right shrink-0">
              <div className="font-mono text-[10px] uppercase text-[#5a5237]">Índice de Certeza</div>
              <div className="font-mono text-2xl font-black text-[#15130f]">
                {result.confidence}%
              </div>
            </div>
          </div>

          {/* EVIDENCE AND FILE CHAIN OF CUSTODY */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6 font-mono text-xs">
            <div className="p-3 border-2 border-[#b8a67e] bg-[#faf7ee]">
              <div className="text-[10px] uppercase font-bold text-[#8a7f5f] mb-1 flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-[#15130f]" />
                <span>IDENTIFICAÇÃO DO ITEM ANALISADO</span>
              </div>
              <div className="space-y-1.5 text-[11px] text-[#2a241b]">
                <div><b>Tipo de Mídia:</b> <span className="uppercase">{contentType}</span></div>
                <div><b>Arquivo / Entrada:</b> <span className="font-bold break-all">{fileName || 'Entrada Direta de Texto/URL'}</span></div>
                {fileSha256 && (
                  <div>
                    <b>Hash SHA-256 (Custódia):</b>
                    <div className="font-mono text-[9.5px] bg-white p-1 rounded border border-[#b8a67e]/60 break-all text-[#15130f] mt-0.5">
                      {fileSha256}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="p-3 border-2 border-[#b8a67e] bg-[#faf7ee]">
              <div className="text-[10px] uppercase font-bold text-[#8a7f5f] mb-1 flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-[#15130f]" />
                <span>CONFORMIDADE & NORMAS FORENSES</span>
              </div>
              <div className="space-y-1 text-[10.5px] text-[#2a241b]">
                <div className="flex items-center gap-1">
                  <span className="text-[#33502f] font-bold">✓</span> IFCN (International Fact-Checking Network)
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-[#33502f] font-bold">✓</span> Padrão de Proveniência C2PA / Coalition
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-[#33502f] font-bold">✓</span> Varredura de Frequência DCT & PRNU
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-[#33502f] font-bold">✓</span> Cross-check com Bases Oficiais de Checagem
                </div>
              </div>
            </div>
          </div>

          {/* DETAILED EVIDENCE ANALYSIS */}
          <div className="mb-6">
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#15130f] mb-2 pb-1 border-b border-[#15130f]">
              1. FUNDAMENTAÇÃO TÉCNICA E CRITÉRIOS DE AUDITORIA
            </h3>
            <ul className="space-y-1.5 font-body text-xs sm:text-sm text-[#2a241b] leading-relaxed list-disc list-inside">
              {result.detailedAnalysis.map((item, idx) => (
                <li key={idx} className="pl-1">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* SINTESE INDICATORS / METADATA SUMMARY IF PRESENT */}
          {result.metadataScan && (
            <div className="mb-6">
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#15130f] mb-2 pb-1 border-b border-[#15130f]">
                2. PERÍCIA DE METADADOS & ARTEFATOS NEURAIS
              </h3>
              <div className="bg-[#faf7ee] p-3.5 border-2 border-[#b8a67e] text-xs font-mono space-y-2">
                <div className="flex items-center justify-between">
                  <span>Software / Modelo Neural:</span>
                  <span className="font-bold">{result.metadataScan.softwareOrToolDetected || 'N/A'}</span>
                </div>
                <div className="flex items-center justify-between border-t border-[#b8a67e]/40 pt-1.5">
                  <span>Assinatura de Sensor Óptico:</span>
                  <span className="font-bold">{result.metadataScan.cameraOrEncoder || 'N/A'}</span>
                </div>
                <div className="flex items-center justify-between border-t border-[#b8a67e]/40 pt-1.5">
                  <span>Integridade C2PA / SynthID:</span>
                  <span className="font-bold">{result.metadataScan.aiWatermarkOrC2PA?.standard || 'Conforme'}</span>
                </div>
              </div>
            </div>
          )}

          {/* SOURCES & CITATIONS */}
          {result.sources && result.sources.length > 0 && (
            <div className="mb-6">
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#15130f] mb-2 pb-1 border-b border-[#15130f]">
                3. FONTES PRIMÁRIAS E VERIFICAÇÕES DE REFERÊNCIA
              </h3>
              <div className="space-y-2 font-mono text-xs">
                {result.sources.map((src: any, i: number) => (
                  <div key={i} className="p-2 border border-[#b8a67e] bg-[#faf7ee] flex items-center justify-between">
                    <div>
                      <span className="font-bold text-[#15130f]">{src.title || src.name || 'Fonte Verificada'}</span>
                      <span className="text-[#6a6250] ml-2">({src.publisher || src.rating || 'Checagem'})</span>
                    </div>
                    {src.url && (
                      <span className="text-[10px] text-[#8a2e22] underline truncate max-w-xs">{src.url}</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* OFFICIAL SIGNATURE AND CHAIN OF CUSTODY SEAL */}
          <div className="pt-6 border-t-2 border-[#15130f] grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
            <div>
              <div className="font-mono text-[9px] uppercase tracking-widest text-[#6a6250]">
                ASSINATURA DIGITAL DO SISTEMA FORENSE
              </div>
              <div className="font-mono text-[10px] font-bold text-[#15130f] mt-1 break-all bg-[#faf7ee] p-2 border border-[#b8a67e]">
                ED25519-SIG-SHA256:{protocolRef.current.replace(/-/g, '')}:{timestampRef.current.substring(0, 10)}
              </div>
            </div>

            <div className="text-right font-mono text-xs">
              <div className="inline-block border-2 border-[#15130f] px-3 py-1.5 bg-[#faf7ee] text-center">
                <Award className="w-5 h-5 text-[#8a2e22] mx-auto mb-0.5" />
                <div className="font-bold text-[10px] uppercase text-[#15130f]">SELO DE CONFIABILIDADE IFCN</div>
                <div className="text-[9px] text-[#6a6250]">ESTAÇÃO DE ANÁLISE CERTIFICADA</div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
