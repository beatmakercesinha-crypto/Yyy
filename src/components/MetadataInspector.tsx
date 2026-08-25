import React, { useState } from 'react';
import {
  Scan,
  Binary,
  Camera,
  ShieldCheck,
  ShieldAlert,
  AlertTriangle,
  FileCode,
  Activity,
  CheckCircle2,
  XCircle,
  Copy,
  Check,
  Download,
  Terminal,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Cpu,
  Layers,
  Search,
  Sliders
} from 'lucide-react';
import { MetadataScanResult, ContentType, RawExifTag } from '../types';
import { sounds } from '../utils/audioFeedback';

interface MetadataInspectorProps {
  metadata: MetadataScanResult;
  contentType: ContentType;
  fileName?: string;
  isCompact?: boolean;
}

type InspectorTab = 'overview' | 'exif' | 'c2pa' | 'frequency' | 'hex';

export const MetadataInspector: React.FC<MetadataInspectorProps> = ({
  metadata,
  contentType,
  fileName,
  isCompact = false,
}) => {
  const [activeTab, setActiveTab] = useState<InspectorTab>('overview');
  const [tagFilter, setTagFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedReport, setCopiedReport] = useState<boolean>(false);
  const [isExpanded, setIsExpanded] = useState<boolean>(!isCompact);

  const isAi = metadata.verdictAiProbability >= 50;

  const handleCopyForensicReport = () => {
    const reportText = `🔬 LAUDO TÉCNICO FORENSE DE METADADOS & SÍNTESE IA
--------------------------------------------------
Arquivo/Alvo: ${fileName || `${contentType.toUpperCase()} Mídia`}
Canal: ${contentType.toUpperCase()}
Probabilidade de Geração por IA: ${metadata.verdictAiProbability}%
Veredito de Proveniência: ${isAi ? 'SINTÉTICO / GERADO POR IA' : 'AUTÊNTICO / SENSOR FÍSICO'}

RESUMO FORENSE:
${metadata.forensicSummary}

DETECÇÃO DE HARDWARE E SOFTWARE:
• Software/Modelo: ${metadata.softwareOrToolDetected || 'N/A'}
• Sensor/Codificador: ${metadata.cameraOrEncoder || 'N/A'}
• Carimbo Temporal: ${metadata.creationTimestamp || 'N/A'}
• Marca C2PA/SynthID: ${metadata.aiWatermarkOrC2PA?.standard || 'N/A'} (${metadata.aiWatermarkOrC2PA?.details || ''})

INDICADORES DE SÍNTESE NEURAL:
${metadata.synthesisIndicators.map(ind => `[${ind.level.toUpperCase()}] ${ind.name}: ${ind.description}`).join('\n')}

${metadata.rawExifTags ? `TAGS BRUTAS EXIF/CONTAINER:\n` + metadata.rawExifTags.map(t => `• ${t.tag} = "${t.value}" (${t.status.toUpperCase()}) - ${t.explanation || ''}`).join('\n') : ''}

Emitido por: Central de Verificação Fato ou Fake`;

    navigator.clipboard.writeText(reportText);
    setCopiedReport(true);
    sounds.playKeyClack();
    setTimeout(() => setCopiedReport(false), 2200);
  };

  const filteredTags = (metadata.rawExifTags || []).filter((tag) => {
    const matchesCategory = tagFilter === 'all' || tag.category === tagFilter;
    const matchesSearch =
      tag.tag.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tag.value.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (tag.explanation && tag.explanation.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const getStatusBadge = (status: RawExifTag['status']) => {
    switch (status) {
      case 'valid':
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#33502f]/15 text-[#33502f] font-bold border border-[#33502f]/30">
            <CheckCircle2 className="w-3 h-3" /> Físico / Válido
          </span>
        );
      case 'synthetic':
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#8a2e22]/15 text-[#8a2e22] font-bold border border-[#8a2e22]/30">
            <Cpu className="w-3 h-3" /> Sintético / IA
          </span>
        );
      case 'suspicious':
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#a97a20]/15 text-[#a97a20] font-bold border border-[#a97a20]/30">
            <AlertTriangle className="w-3 h-3" /> Suspeito / Inconsistente
          </span>
        );
      case 'missing':
      default:
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#222]/10 text-[#777] font-bold border border-[#444]/30">
            <XCircle className="w-3 h-3" /> Omitido / Ausente
          </span>
        );
    }
  };

  return (
    <div className="w-full border-2 border-[#b8a67e] rounded-[12px] bg-[rgba(255,255,255,0.4)] overflow-hidden shadow-sm text-[#15130f]">
      
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between p-3 bg-[rgba(255,255,255,0.6)] border-b border-[#b8a67e] gap-2">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded bg-[#15130f] text-[#f2ead4]">
            <Scan className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2 font-display text-xs sm:text-sm font-black uppercase tracking-wider text-[#15130f]">
              <span>INSPECTOR DE METADADOS & ARTEFATOS DE IA</span>
              <span className="font-mono text-[10px] px-1.5 py-0.2 rounded bg-[#b8a67e]/40 text-[#5a5237]">
                {contentType.toUpperCase()}
              </span>
            </div>
            <p className="text-[10px] font-mono text-[#5a5237]">
              Varredura profunda de cabeçalhos EXIF, proveniência C2PA e análise de ruído
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleCopyForensicReport}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-[rgba(255,255,255,0.5)] hover:bg-[rgba(255,255,255,0.9)] border border-[#b8a67e] font-mono text-[10.5px] font-bold uppercase transition-all cursor-pointer"
            title="Copiar laudo técnico"
          >
            {copiedReport ? (
              <>
                <Check className="w-3 h-3 text-[#33502f]" />
                <span className="text-[#33502f]">Copiado!</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3 text-[#5a5237]" />
                <span>Copiar Laudo</span>
              </>
            )}
          </button>

          {isCompact && (
            <button
              onClick={() => {
                sounds.playKeyClack();
                setIsExpanded(!isExpanded);
              }}
              className="p-1 rounded hover:bg-[rgba(255,255,255,0.8)] border border-[#b8a67e] text-[#5a5237] cursor-pointer"
            >
              {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          )}
        </div>
      </div>

      {/* Expanded Granular Body */}
      {isExpanded && (
        <div className="p-3 sm:p-4 space-y-4">
          
          {/* Top Probability Gauge & Summary Banner */}
          <div className="p-3 rounded-[10px] bg-[rgba(255,255,255,0.7)] border border-[#b8a67e] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold uppercase text-[#5a5237]">
                  PROBABILIDADE DE GERAÇÃO SINTÉTICA (IA):
                </span>
                <span className={`font-mono text-sm font-black px-2 py-0.5 rounded ${
                  isAi ? 'bg-[#8a2e22]/15 text-[#8a2e22]' : 'bg-[#33502f]/15 text-[#33502f]'
                }`}>
                  {metadata.verdictAiProbability}%
                </span>
              </div>
              <p className="text-xs text-[#2a241b] leading-relaxed font-body">
                {metadata.forensicSummary}
              </p>
            </div>

            {/* AI Watermark / C2PA Pill */}
            <div className="shrink-0 font-mono text-[11px]">
              <div className="text-[9.5px] uppercase text-[#8a7f5f] mb-0.5">Assinatura C2PA / SynthID:</div>
              <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded font-bold border ${
                metadata.aiWatermarkOrC2PA?.detected
                  ? 'bg-[#8a2e22]/10 text-[#8a2e22] border-[#8a2e22]/40'
                  : 'bg-[#33502f]/10 text-[#33502f] border-[#33502f]/40'
              }`}>
                {metadata.aiWatermarkOrC2PA?.detected ? (
                  <ShieldAlert className="w-3.5 h-3.5" />
                ) : (
                  <ShieldCheck className="w-3.5 h-3.5" />
                )}
                <span>{metadata.aiWatermarkOrC2PA?.standard || 'C2PA Padrão'}</span>
              </div>
            </div>
          </div>

          {/* Granular Inspection Tabs */}
          <div className="flex items-center gap-1 border-b border-[#b8a67e] pb-1 overflow-x-auto">
            <button
              onClick={() => {
                sounds.playKeyClack();
                setActiveTab('overview');
              }}
              className={`px-3 py-1.5 rounded-t text-xs font-mono font-bold uppercase transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                activeTab === 'overview'
                  ? 'bg-[#15130f] text-[#f2ead4] shadow-sm'
                  : 'bg-[rgba(255,255,255,0.3)] text-[#5a5237] hover:bg-[rgba(255,255,255,0.6)]'
              }`}
            >
              <Scan className="w-3.5 h-3.5" />
              <span>Visão Geral</span>
            </button>

            <button
              onClick={() => {
                sounds.playKeyClack();
                setActiveTab('exif');
              }}
              className={`px-3 py-1.5 rounded-t text-xs font-mono font-bold uppercase transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                activeTab === 'exif'
                  ? 'bg-[#15130f] text-[#f2ead4] shadow-sm'
                  : 'bg-[rgba(255,255,255,0.3)] text-[#5a5237] hover:bg-[rgba(255,255,255,0.6)]'
              }`}
            >
              <FileCode className="w-3.5 h-3.5" />
              <span>Tags EXIF / ID3 ({metadata.rawExifTags?.length || 0})</span>
            </button>

            <button
              onClick={() => {
                sounds.playKeyClack();
                setActiveTab('c2pa');
              }}
              className={`px-3 py-1.5 rounded-t text-xs font-mono font-bold uppercase transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                activeTab === 'c2pa'
                  ? 'bg-[#15130f] text-[#f2ead4] shadow-sm'
                  : 'bg-[rgba(255,255,255,0.3)] text-[#5a5237] hover:bg-[rgba(255,255,255,0.6)]'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Proveniência C2PA</span>
            </button>

            <button
              onClick={() => {
                sounds.playKeyClack();
                setActiveTab('frequency');
              }}
              className={`px-3 py-1.5 rounded-t text-xs font-mono font-bold uppercase transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                activeTab === 'frequency'
                  ? 'bg-[#15130f] text-[#f2ead4] shadow-sm'
                  : 'bg-[rgba(255,255,255,0.3)] text-[#5a5237] hover:bg-[rgba(255,255,255,0.6)]'
              }`}
            >
              <Activity className="w-3.5 h-3.5" />
              <span>Ruído & DCT</span>
            </button>

            <button
              onClick={() => {
                sounds.playKeyClack();
                setActiveTab('hex');
              }}
              className={`px-3 py-1.5 rounded-t text-xs font-mono font-bold uppercase transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                activeTab === 'hex'
                  ? 'bg-[#15130f] text-[#f2ead4] shadow-sm'
                  : 'bg-[rgba(255,255,255,0.3)] text-[#5a5237] hover:bg-[rgba(255,255,255,0.6)]'
              }`}
            >
              <Binary className="w-3.5 h-3.5" />
              <span>Dump Hex</span>
            </button>
          </div>

          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div className="bg-[rgba(255,255,255,0.6)] p-3 rounded-[8px] border border-[#b8a67e]/60 space-y-1">
                  <span className="font-mono text-[10px] uppercase text-[#8a7f5f] font-bold block">
                    Software / Pipeline Gerador
                  </span>
                  <div className="font-mono text-xs font-bold text-[#15130f] break-all">
                    {metadata.softwareOrToolDetected || 'Não informado no contêiner'}
                  </div>
                  <p className="text-[10.5px] text-[#5a5237]">
                    {isAi
                      ? 'Assinatura consistente com difusão latente ou sintetizador vocal neural.'
                      : 'Software de captura de câmera física ou estúdio registrado.'}
                  </p>
                </div>

                <div className="bg-[rgba(255,255,255,0.6)] p-3 rounded-[8px] border border-[#b8a67e]/60 space-y-1">
                  <span className="font-mono text-[10px] uppercase text-[#8a7f5f] font-bold block">
                    Sensor Físico / Dispositivo Óptico
                  </span>
                  <div className="font-mono text-xs font-bold text-[#15130f] break-all">
                    {metadata.cameraOrEncoder || 'Sem sensor de hardware associado'}
                  </div>
                  <p className="text-[10.5px] text-[#5a5237]">
                    {isAi
                      ? 'Nenhum carimbo de sensor CMOS/CCD ou lente óptica real detectado.'
                      : 'Dados de exposição e calibração de lente condizentes com gravação real.'}
                  </p>
                </div>

                <div className="bg-[rgba(255,255,255,0.6)] p-3 rounded-[8px] border border-[#b8a67e]/60 space-y-1">
                  <span className="font-mono text-[10px] uppercase text-[#8a7f5f] font-bold block">
                    Carimbo Temporal & Fuso EXIF
                  </span>
                  <div className="font-mono text-xs font-bold text-[#15130f]">
                    {metadata.creationTimestamp || 'Sincronizado'}
                  </div>
                  <p className="text-[10.5px] text-[#5a5237]">
                    Verificação de integridade entre criação de arquivo e carimbo atômico.
                  </p>
                </div>

                <div className="bg-[rgba(255,255,255,0.6)] p-3 rounded-[8px] border border-[#b8a67e]/60 space-y-1">
                  <span className="font-mono text-[10px] uppercase text-[#8a7f5f] font-bold block">
                    Assinaturas de Compressão
                  </span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {(metadata.compressionSignatures || ['Análise padrão']).map((sig, i) => (
                      <span key={i} className="px-1.5 py-0.5 rounded bg-[rgba(255,255,255,0.7)] text-[#33291d] border border-[#b8a67e] font-mono text-[10px]">
                        {sig}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Synthesis Indicators Breakdown */}
              <div className="bg-[rgba(255,255,255,0.6)] p-3 rounded-[8px] border border-[#b8a67e]/60 space-y-2">
                <div className="font-mono text-[11px] font-bold text-[#15130f] uppercase">
                  Bateria de Testes Forenses Automatizados:
                </div>
                <div className="space-y-1.5">
                  {metadata.synthesisIndicators.map((ind, idx) => (
                    <div key={idx} className="flex items-start justify-between gap-2 p-2 rounded bg-[rgba(255,255,255,0.5)] border border-[#b8a67e]/40 text-xs">
                      <div className="space-y-0.5">
                        <div className="font-mono font-bold text-[#15130f]">{ind.name}</div>
                        <p className="text-[11px] text-[#4a4326]">{ind.description}</p>
                      </div>
                      <span className={`shrink-0 font-mono text-[10.5px] font-bold px-2 py-0.5 rounded uppercase ${
                        ind.level === 'anomalia_detectada'
                          ? 'bg-[#8a2e22]/15 text-[#8a2e22] border border-[#8a2e22]/40'
                          : ind.level === 'suspeito'
                          ? 'bg-[#a97a20]/15 text-[#a97a20] border border-[#a97a20]/40'
                          : 'bg-[#33502f]/15 text-[#33502f] border border-[#33502f]/40'
                      }`}>
                        {ind.level === 'anomalia_detectada' ? '✕ Anomalia' : ind.level === 'suspeito' ? '⚠ Suspeito' : '✓ Conforme'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: RAW EXIF / ID3 TAGS */}
          {activeTab === 'exif' && (
            <div className="space-y-3">
              {/* Filter & Search Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 bg-[rgba(255,255,255,0.6)] p-2 rounded-[8px] border border-[#b8a67e]/60">
                <div className="flex items-center gap-1.5 flex-1 min-w-[160px]">
                  <Search className="w-3.5 h-3.5 text-[#8a7f5f]" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Filtrar tag ou valor..."
                    className="w-full bg-transparent font-mono text-xs text-[#15130f] focus:outline-none placeholder:text-[#8a7f5f]"
                  />
                </div>

                <div className="flex items-center gap-1 text-[10.5px] font-mono">
                  <span className="text-[#8a7f5f] uppercase">Categoria:</span>
                  <select
                    value={tagFilter}
                    onChange={(e) => setTagFilter(e.target.value)}
                    className="bg-[rgba(255,255,255,0.8)] border border-[#b8a67e] rounded px-1.5 py-0.5 text-[#15130f] font-mono text-[11px] focus:outline-none"
                  >
                    <option value="all">Todas as Tags</option>
                    <option value="camera">Câmera / Sensor</option>
                    <option value="software">Software / IA</option>
                    <option value="exposure">Exposição Óptica</option>
                    <option value="audio">Áudio / ID3</option>
                    <option value="video">Vídeo / Codec</option>
                    <option value="image">Espaço de Cor</option>
                  </select>
                </div>
              </div>

              {/* Tag Table */}
              <div className="overflow-x-auto rounded-[8px] border border-[#b8a67e] bg-[rgba(255,255,255,0.7)]">
                <table className="w-full text-left font-mono text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-[#b8a67e] bg-[rgba(255,255,255,0.8)] text-[#5a5237] text-[10px] uppercase">
                      <th className="p-2 font-bold">Identificador / Tag</th>
                      <th className="p-2 font-bold">Valor Extraído</th>
                      <th className="p-2 font-bold">Avaliação Forense</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#b8a67e]/40">
                    {filteredTags.length > 0 ? (
                      filteredTags.map((tag, idx) => (
                        <tr key={idx} className="hover:bg-[rgba(255,255,255,0.4)] transition-colors">
                          <td className="p-2 align-top">
                            <div className="font-bold text-[#15130f] text-[11.5px]">{tag.tag}</div>
                            <span className="text-[9.5px] text-[#8a7f5f] uppercase tracking-wider">{tag.category}</span>
                          </td>
                          <td className="p-2 align-top text-[#2a241b]">
                            <div className="font-bold text-[11.5px] break-all">{tag.value}</div>
                            {tag.explanation && (
                              <div className="text-[10px] text-[#6b6149] mt-0.5 font-body">
                                {tag.explanation}
                              </div>
                            )}
                          </td>
                          <td className="p-2 align-top shrink-0">
                            {getStatusBadge(tag.status)}
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={3} className="p-4 text-center text-[#8a7f5f] font-mono text-xs">
                          Nenhuma tag EXIF encontrada para os filtros selecionados.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: C2PA MANIFEST */}
          {activeTab === 'c2pa' && (
            <div className="space-y-3">
              <div className="p-3 rounded-[8px] bg-[rgba(255,255,255,0.6)] border border-[#b8a67e]/60 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#33502f]" />
                    <span className="font-mono text-xs font-bold uppercase text-[#15130f]">
                      Manifesto Coalition for Content Provenance and Authenticity (C2PA)
                    </span>
                  </div>
                  <span className={`font-mono text-[10.5px] font-bold px-2 py-0.5 rounded ${
                    metadata.c2paManifest?.signatureValid
                      ? 'bg-[#33502f]/15 text-[#33502f]'
                      : 'bg-[#8a2e22]/15 text-[#8a2e22]'
                  }`}>
                    {metadata.c2paManifest?.signatureValid ? 'Assinatura Criptográfica Válida' : 'Manifesto Sintético / Sem Assinatura'}
                  </span>
                </div>

                <p className="text-xs text-[#4a4326] font-body leading-relaxed">
                  O padrão C2PA registra a proveniência criptográfica (autoria, modificações por software e ferramentas de IA generativa) em uma árvore imutável de declarações.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono pt-2 border-t border-[#b8a67e]/40">
                  <div className="p-2 rounded bg-[rgba(255,255,255,0.5)] border border-[#b8a67e]/30">
                    <span className="text-[10px] text-[#8a7f5f] uppercase block">Emissor do Certificado:</span>
                    <span className="font-bold text-[#15130f]">{metadata.c2paManifest?.issuer || 'Content Authenticity Initiative'}</span>
                  </div>
                  <div className="p-2 rounded bg-[rgba(255,255,255,0.5)] border border-[#b8a67e]/30">
                    <span className="text-[10px] text-[#8a7f5f] uppercase block">Gerador da Declaração (Claim):</span>
                    <span className="font-bold text-[#15130f]">{metadata.c2paManifest?.claimGenerator || 'Não assinado'}</span>
                  </div>
                </div>

                {/* Assertions Tree */}
                {metadata.c2paManifest?.assertions && (
                  <div className="mt-3 space-y-1.5">
                    <span className="font-mono text-[10.5px] uppercase font-bold text-[#5a5237]">
                      Asserções Registradas no Manifesto:
                    </span>
                    {metadata.c2paManifest.assertions.map((assertion, idx) => (
                      <div key={idx} className="flex items-start justify-between p-2 rounded bg-[rgba(255,255,255,0.4)] border border-[#b8a67e]/40 font-mono text-xs">
                        <div>
                          <div className="font-bold text-[#15130f]">{assertion.label}</div>
                          <div className="text-[11px] text-[#554c33]">{assertion.value}</div>
                        </div>
                        <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                          assertion.verified ? 'text-[#33502f] bg-[#33502f]/10' : 'text-[#8a2e22] bg-[#8a2e22]/10'
                        }`}>
                          {assertion.verified ? 'Verificado' : 'Mismatch'}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 4: FREQUENCY & NOISE (DCT/PRNU) */}
          {activeTab === 'frequency' && (
            <div className="space-y-3">
              <div className="p-3 rounded-[8px] bg-[rgba(255,255,255,0.6)] border border-[#b8a67e]/60 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Activity className="w-4 h-4 text-[#8a2e22]" />
                    <span className="font-mono text-xs font-bold uppercase text-[#15130f]">
                      Análise Espectral & Coeficientes DCT (Discrete Cosine Transform)
                    </span>
                  </div>
                  <span className="font-mono text-xs font-bold text-[#5a5237]">
                    Coerência: {metadata.frequencyAnalysis?.spectralCoherenceScore || 50}%
                  </span>
                </div>

                <p className="text-xs text-[#4a4326] font-body leading-relaxed">
                  {metadata.frequencyAnalysis?.details || 'Análise de coerência espacial e ruído fotoelétrico.'}
                </p>

                {/* Technical Gauges */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-[#b8a67e]/40">
                  <div className="p-2.5 rounded bg-[rgba(255,255,255,0.5)] border border-[#b8a67e]/30 space-y-1">
                    <span className="font-mono text-[10px] text-[#8a7f5f] uppercase block font-bold">
                      Piso de Ruído PRNU (Photo-Response Non-Uniformity):
                    </span>
                    <div className="font-mono text-xs font-bold text-[#15130f]">
                      {metadata.frequencyAnalysis?.prnuNoiseFloor === 'ausente_gpu' ? (
                        <span className="text-[#8a2e22]">Ausente (Renderização Sintética GPU)</span>
                      ) : (
                        <span className="text-[#33502f]">Presente (Sensor Físico Óptico)</span>
                      )}
                    </div>
                  </div>

                  <div className="p-2.5 rounded bg-[rgba(255,255,255,0.5)] border border-[#b8a67e]/30 space-y-1">
                    <span className="font-mono text-[10px] text-[#8a7f5f] uppercase block font-bold">
                      Distribuição de Coeficientes DCT:
                    </span>
                    <div className="font-mono text-xs font-bold text-[#15130f]">
                      {metadata.frequencyAnalysis?.dctCoefficientsStatus === 'homogeneo_sintetico' ? (
                        <span className="text-[#8a2e22]">Quantização Homogênea (Típica de IA)</span>
                      ) : (
                        <span className="text-[#33502f]">Distribuição Orgânica Natural</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: HEX DUMP */}
          {activeTab === 'hex' && (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-mono text-[#5a5237]">
                <span>INSPEÇÃO DE BYTES DO CABEÇALHO (MAGIC BYTES):</span>
                <span className="text-[10px]">OFFSET 0x00000000 - 0x00000050</span>
              </div>

              <div className="bg-[#0A0A0A] p-3 rounded-[8px] border-2 border-[#333333] font-mono text-[11px] text-[#00FF41] overflow-x-auto leading-relaxed selection:bg-[#00FF41] selection:text-[#000]">
                <pre className="m-0 whitespace-pre">
                  {metadata.hexPreview || '00000000: ff d8 ff e0 00 10 4a 46  49 46 00 01 01 00 00 01  ......JFIF......'}
                </pre>
              </div>

              <p className="text-[10.5px] font-mono text-[#666] leading-relaxed">
                Decodificação direta dos primeiros blocos binários para verificação de marcadores de formato (JFIF, EXIF, ID3v2, MP4 FTYP) e comentários de geração por prompts.
              </p>
            </div>
          )}

        </div>
      )}

    </div>
  );
};
