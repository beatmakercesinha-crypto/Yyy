import { HistoryItem, VerificationFeedback, VerificationResult, ContentType } from '../types';

const STORAGE_KEY = 'fato_ou_fake_history_v1';

// Initial pre-populated history sample records for instant user exploration
const DEFAULT_INITIAL_HISTORY: HistoryItem[] = [
  {
    id: 'hist_seed_001',
    timestamp: Date.now() - 1000 * 60 * 42,
    formattedDate: '24/08/2026 18:45',
    type: 'texto',
    content: 'A vacina contra gripe contém microchips programados para monitoramento remoto.',
    result: {
      verdict: 'falso',
      label: 'FALSO',
      confidence: 97,
      signals: 'Teoria da conspiração amplamente desmentida por autoridades sanitárias mundiais (OMS, Anvisa, CDC).',
      detailedAnalysis: [
        'Componentes vacinais são inspecionados por lotes públicos com composição química divulgada.',
        'Alegações de implantes nanotecnológicos em vacinas não possuem base científica real.'
      ],
      sources: [
        { title: 'Ministério da Saúde - Saúde Sem Fake News', publisher: 'Governo Federal' },
        { title: 'Agência Lupa', publisher: 'Checagem' }
      ],
      technicalNotes: 'Validação cruzada com base IFCN.'
    },
    feedback: {
      rating: 'util',
      comment: 'Análise direta e com fontes confiáveis citadas.',
      submittedAt: new Date(Date.now() - 1000 * 60 * 35).toISOString(),
    }
  },
  {
    id: 'hist_seed_002',
    timestamp: Date.now() - 1000 * 60 * 125,
    formattedDate: '24/08/2026 17:22',
    type: 'audio',
    content: 'Áudio vazado atribuído ao Ministro da Fazenda anunciando congelamento de ativos.',
    fileName: 'audio_ministro_vazado.mp3',
    result: {
      verdict: 'gerado_ia',
      label: 'GERADO POR IA',
      confidence: 93,
      signals: 'Detecção de voz clonada sinteticamente com quebras de modulação vocal e ruído residual de inferência.',
      detailedAnalysis: [
        'Espectrograma indica ausência de respiração natural e frequência harmônica plana.',
        'Padrão idêntico a bibliotecas de TTS neural ElevenLabs v3.'
      ],
      sources: [
        { title: 'Sightengine Deepfake Voice API', publisher: 'Forense Digital' },
        { title: 'G1 Fato ou Fake', publisher: 'Rede Globo' }
      ],
      technicalNotes: 'Classificação por modelo acústico Sightengine.'
    }
  },
  {
    id: 'hist_seed_003',
    timestamp: Date.now() - 1000 * 60 * 240,
    formattedDate: '24/08/2026 15:30',
    type: 'texto',
    content: 'Inscrições para o Exame Nacional do Ensino Médio (ENEM) abrem no portal oficial do INEP.',
    result: {
      verdict: 'verdadeiro',
      label: 'VERDADEIRO',
      confidence: 95,
      signals: 'Informação compatível com o edital publicado no Diário Oficial da União pelo INEP.',
      detailedAnalysis: [
        'Cronograma confirmado nos canais do MEC.',
        'Endereço eletrônico oficial coincide com enem.inep.gov.br.'
      ],
      sources: [
        { title: 'Portal INEP / Diário Oficial da União', publisher: 'Governo Federal' }
      ],
      technicalNotes: 'Conferência contra base de editais federais.'
    },
    feedback: {
      rating: 'util',
      submittedAt: new Date(Date.now() - 1000 * 60 * 220).toISOString(),
    }
  }
];

export function getStoredHistory(): HistoryItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_INITIAL_HISTORY));
      return DEFAULT_INITIAL_HISTORY;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : DEFAULT_INITIAL_HISTORY;
  } catch (err) {
    console.error('Falha ao ler histórico do localStorage:', err);
    return DEFAULT_INITIAL_HISTORY;
  }
}

export function saveHistoryEntry(entry: {
  type: ContentType;
  content: string;
  fileName?: string;
  result: VerificationResult;
}): HistoryItem {
  const history = getStoredHistory();
  const now = new Date();
  
  const newItem: HistoryItem = {
    id: 'hist_' + Date.now() + '_' + Math.random().toString(36).substring(2, 6),
    timestamp: Date.now(),
    formattedDate: now.toLocaleDateString('pt-BR') + ' ' + now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
    type: entry.type,
    content: entry.content,
    fileName: entry.fileName,
    result: entry.result,
  };

  const updated = [newItem, ...history];
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated.slice(0, 100))); // keep latest 100
  } catch (err) {
    console.error('Falha ao gravar histórico:', err);
  }

  return newItem;
}

export function updateFeedbackInStorage(
  historyId: string, 
  feedback: VerificationFeedback
): HistoryItem[] {
  const history = getStoredHistory();
  const updated = history.map((item) => {
    if (item.id === historyId) {
      return { ...item, feedback };
    }
    return item;
  });

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (err) {
    console.error('Erro ao atualizar feedback no localStorage:', err);
  }

  return updated;
}

export function deleteHistoryItem(id: string): HistoryItem[] {
  const history = getStoredHistory();
  const updated = history.filter((item) => item.id !== id);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (err) {
    console.error('Erro ao deletar item do histórico:', err);
  }
  return updated;
}

export function clearAllHistory(): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([]));
  } catch (err) {
    console.error('Erro ao limpar histórico:', err);
  }
}

export async function sendFeedbackToServer(
  historyId: string,
  rating: 'util' | 'impreciso',
  comment: string,
  item?: HistoryItem | { content: string; type: ContentType; result: VerificationResult }
): Promise<boolean> {
  try {
    const res = await fetch('/api/feedback', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        historyId,
        rating,
        comment,
        contentSnippet: item ? item.content : '',
        type: item ? item.type : 'texto',
        verdict: item ? item.result.verdict : '',
        confidence: item ? item.result.confidence : 0,
      }),
    });
    return res.ok;
  } catch (err) {
    console.warn('Não foi possível sincronizar feedback com o servidor:', err);
    return false;
  }
}
