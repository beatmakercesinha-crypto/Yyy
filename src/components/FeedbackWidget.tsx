import React, { useState } from 'react';
import { ThumbsUp, ThumbsDown, Send, CheckCircle2, MessageSquare, AlertCircle } from 'lucide-react';
import { VerificationFeedback, ContentType, VerificationResult } from '../types';
import { sendFeedbackToServer, updateFeedbackInStorage } from '../utils/historyStorage';
import { sounds } from '../utils/audioFeedback';

interface FeedbackWidgetProps {
  historyId?: string;
  currentFeedback?: VerificationFeedback;
  itemContext?: {
    content: string;
    type: ContentType;
    result: VerificationResult;
  };
  onFeedbackSaved?: (feedback: VerificationFeedback) => void;
  compact?: boolean;
}

export const FeedbackWidget: React.FC<FeedbackWidgetProps> = ({
  historyId,
  currentFeedback,
  itemContext,
  onFeedbackSaved,
  compact = false,
}) => {
  const [rating, setRating] = useState<'util' | 'impreciso' | null>(currentFeedback?.rating || null);
  const [comment, setComment] = useState<string>(currentFeedback?.comment || '');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(Boolean(currentFeedback));
  const [showCommentBox, setShowCommentBox] = useState(false);
  const [successNotice, setSuccessNotice] = useState(false);

  const handleSelectRating = async (selected: 'util' | 'impreciso') => {
    sounds.playKeyClack();
    setRating(selected);
    setShowCommentBox(true);

    // If user previously submitted, or if we want immediate record:
    if (!showCommentBox && !comment) {
      // Auto-save initial rating immediately
      await submitFeedback(selected, comment);
    }
  };

  const submitFeedback = async (selectedRating: 'util' | 'impreciso', commentText: string) => {
    setIsSubmitting(true);
    const newFeedback: VerificationFeedback = {
      rating: selectedRating,
      comment: commentText.trim() || undefined,
      submittedAt: new Date().toISOString(),
    };

    if (historyId) {
      updateFeedbackInStorage(historyId, newFeedback);
    }

    if (historyId && itemContext) {
      await sendFeedbackToServer(historyId, selectedRating, commentText, itemContext);
    }

    setIsSubmitting(false);
    setIsSubmitted(true);
    setSuccessNotice(true);
    if (onFeedbackSaved) {
      onFeedbackSaved(newFeedback);
    }

    setTimeout(() => {
      setSuccessNotice(false);
    }, 4000);
  };

  const handleSubmitWithComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rating) return;
    sounds.playKeyClack();
    await submitFeedback(rating, comment);
  };

  return (
    <div className={`bg-[#0F0F0F] border border-[#333333] p-3.5 ${compact ? 'text-xs' : 'text-xs sm:text-sm'}`} id={`feedback-widget-${historyId || 'active'}`}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-2 border-b border-[#222222]">
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#AAAAAA]">
          <MessageSquare className="w-3.5 h-3.5 text-[#00FF41]" />
          <span>AVALIAÇÃO DA VERIFICAÇÃO: O RESULTADO FOI ÚTIL?</span>
        </div>

        {isSubmitted && !showCommentBox && (
          <div className="flex items-center gap-1.5 font-mono text-[10px] text-[#00FF41]">
            <CheckCircle2 className="w-3 h-3" />
            <span>AVALIAÇÃO REGISTRADA</span>
          </div>
        )}
      </div>

      {/* Buttons */}
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => handleSelectRating('util')}
          className={`flex items-center gap-1.5 px-3 py-1.5 font-mono text-xs uppercase tracking-wider transition-all border cursor-pointer ${
            rating === 'util'
              ? 'bg-[#00FF41]/20 text-[#00FF41] border-[#00FF41] font-bold shadow-[0_0_8px_rgba(0,255,65,0.3)]'
              : 'bg-[#1A1A1A] text-[#888888] border-[#333333] hover:text-[#E5E5E5] hover:bg-[#262626]'
          }`}
        >
          <ThumbsUp className="w-3.5 h-3.5" />
          <span>Útil / Preciso</span>
        </button>

        <button
          type="button"
          onClick={() => handleSelectRating('impreciso')}
          className={`flex items-center gap-1.5 px-3 py-1.5 font-mono text-xs uppercase tracking-wider transition-all border cursor-pointer ${
            rating === 'impreciso'
              ? 'bg-[#FF3E00]/20 text-[#FF3E00] border-[#FF3E00] font-bold shadow-[0_0_8px_rgba(255,62,0,0.3)]'
              : 'bg-[#1A1A1A] text-[#888888] border-[#333333] hover:text-[#E5E5E5] hover:bg-[#262626]'
          }`}
        >
          <ThumbsDown className="w-3.5 h-3.5" />
          <span>Impreciso / Incorreto</span>
        </button>

        {rating && !showCommentBox && (
          <button
            type="button"
            onClick={() => setShowCommentBox(true)}
            className="font-mono text-[10px] text-[#777777] hover:text-[#CCCCCC] underline ml-auto cursor-pointer"
          >
            Adicionar justificativa / fonte
          </button>
        )}
      </div>

      {/* Expandable Comment Box */}
      {showCommentBox && (
        <form onSubmit={handleSubmitWithComment} className="mt-3 pt-3 border-t border-[#222222] space-y-2">
          <label className="block font-mono text-[10px] uppercase tracking-wider text-[#888888]">
            Detalhe o motivo ou indique o link da fonte correta (opcional):
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Ex: A agência Lupa já publicou checagem sobre isso em 2024..."
              className="flex-1 bg-[#141414] border border-[#333333] focus:border-[#00FF41] px-3 py-1.5 font-mono text-xs text-[#E5E5E5] placeholder:text-[#555555] outline-none"
            />
            <button
              type="submit"
              disabled={isSubmitting || !rating}
              className="px-3 py-1.5 bg-[#00FF41] hover:bg-[#20ff57] text-black font-mono text-xs font-bold uppercase tracking-wider flex items-center gap-1 cursor-pointer disabled:opacity-50"
            >
              <Send className="w-3 h-3" />
              <span>{isSubmitting ? '...' : 'Salvar'}</span>
            </button>
          </div>
        </form>
      )}

      {/* Confirmation banner */}
      {successNotice && (
        <div className="mt-2.5 p-2 bg-[#00FF41]/10 border border-[#00FF41]/40 text-[#00FF41] font-mono text-[11px] flex items-center gap-1.5 animate-in fade-in">
          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
          <span>Obrigado! Feedback catalogado para calibração e auditoria de precisão do modelo.</span>
        </div>
      )}
    </div>
  );
};
