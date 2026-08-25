import React, { useState, useEffect } from 'react';
import { 
  History, 
  Search, 
  Trash2, 
  Download, 
  ExternalLink, 
  ArrowRight, 
  Filter, 
  FileText, 
  Video, 
  Volume2, 
  Image as ImageIcon,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  RotateCcw,
  Sparkles,
  BarChart3,
  Calendar,
  MessageSquare
} from 'lucide-react';
import { HistoryItem, ContentType, VerdictType } from '../types';
import { getStoredHistory, deleteHistoryItem, clearAllHistory } from '../utils/historyStorage';
import { FeedbackWidget } from './FeedbackWidget';
import { sounds } from '../utils/audioFeedback';

interface HistoryViewerProps {
  onLoadIntoSimulator: (item: HistoryItem) => void;
}

export const HistoryViewer: React.FC<HistoryViewerProps> = ({ onLoadIntoSimulator }) => {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedVerdict, setSelectedVerdict] = useState<VerdictType | 'todos'>('todos');
  const [selectedType, setSelectedType] = useState<ContentType | 'todos'>('todos');
  const [selectedFeedbackFilter, setSelectedFeedbackFilter] = useState<'todos' | 'util' | 'impreciso' | 'pendente'>('todos');
  const [expandedItemId, setExpandedItemId] = useState<string | null>(null);

  // Load history on mount
  useEffect(() => {
    setHistory(getStoredHistory());
  }, []);

  const refreshHistory = () => {
    setHistory(getStoredHistory());
  };

  const handleDelete = (id: string) => {
    sounds.playKeyClack();
    const updated = deleteHistoryItem(id);
    setHistory(updated);
  };

  const handleClearAll = () => {
    sounds.playKeyClack();
    if (window.confirm('Tem certeza que deseja limpar todo o histórico de verificações?')) {
      clearAllHistory();
      setHistory([]);
    }
  };

  const handleExportJSON = () => {
    sounds.playKeyClack();
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(history, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `fato_ou_fake_historico_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  // Filter logic
  const filteredHistory = history.filter((item) => {
    // Search query match
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      const matchContent = item.content.toLowerCase().includes(q);
      const matchLabel = item.result.label.toLowerCase().includes(q);
      const matchSignals = item.result.signals.toLowerCase().includes(q);
      const matchFile = item.fileName?.toLowerCase().includes(q) || false;
      const matchComment = item.feedback?.comment?.toLowerCase().includes(q) || false;
      if (!matchContent && !matchLabel && !matchSignals && !matchFile && !matchComment) {
        return false;
      }
    }

    // Verdict filter
    if (selectedVerdict !== 'todos') {
      if (item.result.verdict !== selectedVerdict) {
        return false;
      }
    }

    // Type filter
    if (selectedType !== 'todos') {
      if (item.type !== selectedType) {
        return false;
      }
    }

    // Feedback filter
    if (selectedFeedbackFilter === 'util' && item.feedback?.rating !== 'util') return false;
    if (selectedFeedbackFilter === 'impreciso' && item.feedback?.rating !== 'impreciso') return false;
    if (selectedFeedbackFilter === 'pendente' && item.feedback?.rating) return false;

    return true;
  });

  // Calculate Metrics
  const totalCount = history.length;
  const fakeCount = history.filter((h) => h.result.verdict === 'falso' || h.result.verdict === 'gerado_ia').length;
  const verifiedRealCount = history.filter((h) => h.result.verdict === 'verdadeiro' || h.result.verdict === 'autentico').length;
  const ratedCount = history.filter((h) => h.feedback?.rating).length;
  const helpfulCount = history.filter((h) => h.feedback?.rating === 'util').length;
  const helpfulRate = ratedCount > 0 ? Math.round((helpfulCount / ratedCount) * 100) : 100;

  const getVerdictBadge = (verdict: VerdictType, label: string) => {
    switch (verdict) {
      case 'falso':
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold px-2 py-0.5 bg-[#FF3E00]/15 border border-[#FF3E00] text-[#FF3E00] uppercase tracking-wider">
            <XCircle className="w-3 h-3" />
            <span>{label || 'FALSO'}</span>
          </span>
        );
      case 'gerado_ia':
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold px-2 py-0.5 bg-[#FF3E00]/15 border border-[#FF3E00] text-[#FF3E00] uppercase tracking-wider">
            <AlertTriangle className="w-3 h-3" />
            <span>{label || 'GERADO POR IA'}</span>
          </span>
        );
      case 'verdadeiro':
      case 'autentico':
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold px-2 py-0.5 bg-[#00FF41]/15 border border-[#00FF41] text-[#00FF41] uppercase tracking-wider">
            <CheckCircle2 className="w-3 h-3" />
            <span>{label || 'VERDADEIRO'}</span>
          </span>
        );
      case 'incerto':
      default:
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold px-2 py-0.5 bg-[#FFB800]/15 border border-[#FFB800] text-[#FFB800] uppercase tracking-wider">
            <AlertTriangle className="w-3 h-3" />
            <span>{label || 'INCERTO'}</span>
          </span>
        );
    }
  };

  const getTypeIcon = (type: ContentType) => {
    switch (type) {
      case 'texto': return <FileText className="w-3.5 h-3.5 text-[#CCCCCC]" />;
      case 'video': return <Video className="w-3.5 h-3.5 text-[#FF3E00]" />;
      case 'audio': return <Volume2 className="w-3.5 h-3.5 text-[#00FF41]" />;
      case 'imagem': return <ImageIcon className="w-3.5 h-3.5 text-[#FFB800]" />;
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto" id="history-viewer-container">
      {/* Top Banner & Summary Metrics */}
      <div className="bg-[#1A1A1A] border-2 border-[#333333] p-6 sm:p-7 text-[#E5E5E5]">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4 border-b border-[#2A2A2A] pb-3">
          <div className="flex items-center gap-2 font-mono text-xs text-[#00FF41] uppercase tracking-widest">
            <History className="w-4 h-4 text-[#00FF41]" />
            <span>[REGISTRO DE AUDITORIA & HISTÓRICO DE VERIFICAÇÃO]</span>
          </div>

          <div className="flex items-center gap-2">
            {history.length > 0 && (
              <>
                <button
                  onClick={handleExportJSON}
                  className="px-3 py-1.5 bg-[#0F0F0F] hover:bg-[#262626] border border-[#333333] hover:border-[#E5E5E5] text-[#E5E5E5] font-mono text-[11px] uppercase tracking-wider flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Download className="w-3 h-3 text-[#00FF41]" />
                  <span>Exportar JSON</span>
                </button>

                <button
                  onClick={handleClearAll}
                  className="px-3 py-1.5 bg-[#0F0F0F] hover:bg-[#FF3E00]/20 border border-[#333333] hover:border-[#FF3E00] text-[#FF3E00] font-mono text-[11px] uppercase tracking-wider flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>Limpar Histórico</span>
                </button>
              </>
            )}
          </div>
        </div>

        <h2 className="font-display text-3xl sm:text-4xl font-black text-[#E5E5E5] uppercase tracking-tight mb-2">
          Histórico de Checagens
        </h2>
        <p className="font-body text-xs sm:text-sm text-[#AAAAAA] leading-relaxed max-w-3xl">
          Consulte todas as alegações, arquivos multimídia e diagnósticos processados pelo sistema com índice de certeza e feedback de precisão.
        </p>

        {/* Metric Badges Rail */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5 pt-4 border-t border-[#333333]">
          <div className="bg-[#0F0F0F] border border-[#333333] p-3">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#777777] block">TOTAL REGISTRADO</span>
            <span className="font-display text-2xl font-black text-[#E5E5E5]">{totalCount}</span>
          </div>

          <div className="bg-[#0F0F0F] border border-[#333333] p-3">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#777777] block">DESINFORMAÇÃO / IA</span>
            <span className="font-display text-2xl font-black text-[#FF3E00]">{fakeCount}</span>
          </div>

          <div className="bg-[#0F0F0F] border border-[#333333] p-3">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#777777] block">AUTÊNTICOS / OFICIAIS</span>
            <span className="font-display text-2xl font-black text-[#00FF41]">{verifiedRealCount}</span>
          </div>

          <div className="bg-[#0F0F0F] border border-[#333333] p-3">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#777777] block">TAXA DE PRECISÃO ÚTIL</span>
            <span className="font-display text-2xl font-black text-[#FFB800]">{helpfulRate}%</span>
          </div>
        </div>
      </div>

      {/* Filter & Search Bureau */}
      <div className="bg-[#1A1A1A] border-2 border-[#333333] p-4 sm:p-5 space-y-4">
        {/* Search Bar */}
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#777777]" />
          <input
            id="input-search-history"
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Pesquisar por conteúdo verificado, veredito, diagnóstico ou feedback..."
            className="w-full bg-[#0F0F0F] border-2 border-[#333333] focus:border-[#E5E5E5] pl-10 pr-4 py-2.5 font-mono text-xs sm:text-sm text-[#E5E5E5] placeholder:text-[#555555] outline-none transition-colors"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 font-mono text-xs text-[#888888] hover:text-[#E5E5E5]"
            >
              LIMPAR
            </button>
          )}
        </div>

        {/* Filter Rails */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          {/* Verdict Filter */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-mono text-[10px] uppercase text-[#777777] mr-1">VEREDITO:</span>
            {(['todos', 'falso', 'verdadeiro', 'gerado_ia', 'incerto'] as const).map((v) => (
              <button
                key={v}
                onClick={() => {
                  sounds.playKeyClack();
                  setSelectedVerdict(v);
                }}
                className={`font-mono text-[11px] uppercase tracking-wider px-2.5 py-1 border transition-all cursor-pointer ${
                  selectedVerdict === v
                    ? 'bg-[#E5E5E5] text-[#0F0F0F] font-bold border-[#E5E5E5]'
                    : 'bg-[#0F0F0F] text-[#888888] border-[#333333] hover:text-[#E5E5E5]'
                }`}
              >
                {v === 'todos' ? 'TODOS' : v === 'gerado_ia' ? 'IA' : v}
              </button>
            ))}
          </div>

          {/* Type Filter */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-mono text-[10px] uppercase text-[#777777] mr-1">FORMATO:</span>
            {(['todos', 'texto', 'video', 'audio', 'imagem'] as const).map((t) => (
              <button
                key={t}
                onClick={() => {
                  sounds.playKeyClack();
                  setSelectedType(t);
                }}
                className={`font-mono text-[11px] uppercase tracking-wider px-2.5 py-1 border transition-all cursor-pointer ${
                  selectedType === t
                    ? 'bg-[#E5E5E5] text-[#0F0F0F] font-bold border-[#E5E5E5]'
                    : 'bg-[#0F0F0F] text-[#888888] border-[#333333] hover:text-[#E5E5E5]'
                }`}
              >
                {t === 'todos' ? 'TODOS' : t}
              </button>
            ))}
          </div>

          {/* Feedback Filter */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-mono text-[10px] uppercase text-[#777777] mr-1">FEEDBACK:</span>
            {(['todos', 'util', 'impreciso', 'pendente'] as const).map((f) => (
              <button
                key={f}
                onClick={() => {
                  sounds.playKeyClack();
                  setSelectedFeedbackFilter(f);
                }}
                className={`font-mono text-[11px] uppercase tracking-wider px-2.5 py-1 border transition-all cursor-pointer ${
                  selectedFeedbackFilter === f
                    ? 'bg-[#00FF41]/20 text-[#00FF41] font-bold border-[#00FF41]'
                    : 'bg-[#0F0F0F] text-[#888888] border-[#333333] hover:text-[#E5E5E5]'
                }`}
              >
                {f === 'todos' ? 'TODOS' : f}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* History Items List */}
      <div className="space-y-4" id="history-items-list">
        {filteredHistory.length > 0 ? (
          filteredHistory.map((item) => {
            const isExpanded = expandedItemId === item.id;
            return (
              <div
                key={item.id}
                id={`history-card-${item.id}`}
                className="bg-[#1A1A1A] border-2 border-[#333333] hover:border-[#555555] p-5 sm:p-6 text-[#E5E5E5] transition-all space-y-4"
              >
                {/* Header info */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#2A2A2A] pb-3">
                  <div className="flex items-center gap-3">
                    <div className="p-1.5 bg-[#0F0F0F] border border-[#333333]">
                      {getTypeIcon(item.type)}
                    </div>
                    <span className="font-mono text-xs uppercase tracking-wider font-bold text-[#CCCCCC]">
                      {item.type}
                    </span>
                    <span className="text-[#444444]">|</span>
                    <span className="font-mono text-xs text-[#777777] flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{item.formattedDate}</span>
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {getVerdictBadge(item.result.verdict, item.result.label)}
                    <span className="font-mono text-xs font-bold text-[#E5E5E5] bg-[#0F0F0F] px-2 py-0.5 border border-[#333333]">
                      {item.result.confidence}% CERTEZA
                    </span>
                  </div>
                </div>

                {/* Content Verified Snippet */}
                <div className="bg-black border border-[#333333] p-3.5 font-mono text-xs">
                  <span className="text-[#666666] text-[10px] uppercase block mb-1">
                    CONTEÚDO ANALISADO:
                  </span>
                  <p className="text-[#E5E5E5] leading-relaxed">
                    "{item.content}"
                  </p>
                  {item.fileName && (
                    <div className="mt-2 pt-2 border-t border-[#222222] font-mono text-[10px] text-[#777777]">
                      ARQUIVO DE MÍDIA: <span className="text-[#00FF41]">{item.fileName}</span>
                    </div>
                  )}
                </div>

                {/* Signals Diagnostic */}
                <div className="font-body text-xs sm:text-sm text-[#BBBBBB] bg-[#0F0F0F] p-3.5 border border-[#2A2A2A]">
                  <span className="font-mono text-[10px] uppercase text-[#777777] block mb-1">
                    DIAGNÓSTICO & EVIDÊNCIAS:
                  </span>
                  <p className="leading-relaxed">{item.result.signals}</p>

                  {/* Detailed Analysis if available */}
                  {item.result.detailedAnalysis && item.result.detailedAnalysis.length > 0 && (
                    <div className="mt-2.5 pt-2 border-t border-[#222222] space-y-1">
                      {item.result.detailedAnalysis.map((detail, idx) => (
                        <div key={idx} className="font-mono text-[11px] text-[#888888] flex items-start gap-1.5">
                          <span className="text-[#FF3E00] font-bold">›</span>
                          <span>{detail}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Sources */}
                  {item.result.sources && item.result.sources.length > 0 && (
                    <div className="mt-2.5 pt-2 border-t border-[#222222] font-mono text-[10px] text-[#666666] flex flex-wrap items-center gap-1.5">
                      <span className="uppercase">FONTES:</span>
                      {item.result.sources.map((s, i) => (
                        <span key={i} className="bg-[#1A1A1A] border border-[#333333] px-2 py-0.5 text-[#CCCCCC]">
                          {s.title} {s.publisher && `(${s.publisher})`}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Feedback Widget Integrated */}
                <FeedbackWidget
                  historyId={item.id}
                  currentFeedback={item.feedback}
                  itemContext={{
                    content: item.content,
                    type: item.type,
                    result: item.result,
                  }}
                  onFeedbackSaved={refreshHistory}
                  compact={true}
                />

                {/* Actions bottom bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#2A2A2A]">
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="font-mono text-[11px] text-[#777777] hover:text-[#FF3E00] flex items-center gap-1 cursor-pointer transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Excluir do Histórico</span>
                  </button>

                  <button
                    onClick={() => {
                      sounds.playKeyClack();
                      onLoadIntoSimulator(item);
                    }}
                    className="px-4 py-2 bg-[#0F0F0F] hover:bg-[#262626] border border-[#444444] hover:border-[#E5E5E5] text-[#E5E5E5] font-mono text-xs uppercase tracking-wider flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <span>Carregar no Bureau</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#00FF41]" />
                  </button>
                </div>
              </div>
            );
          })
        ) : (
          /* Empty state */
          <div className="bg-[#1A1A1A] border-2 border-dashed border-[#333333] p-12 text-center text-[#777777] font-mono text-xs">
            <History className="w-10 h-10 mx-auto mb-3 text-[#444444]" />
            <h4 className="font-display text-lg font-bold text-[#CCCCCC] uppercase tracking-tight mb-1">
              Nenhum registro encontrado
            </h4>
            <p className="text-[#888888] max-w-md mx-auto leading-relaxed">
              {searchTerm || selectedVerdict !== 'todos' || selectedType !== 'todos'
                ? 'Nenhum resultado corresponde aos filtros selecionados. Tente limpar os termos de busca.'
                : 'Execute verificações no Bureau de Análise para alimentar seu histórico com diagnósticos e métricas.'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
