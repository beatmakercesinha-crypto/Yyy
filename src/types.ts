export type ContentType = 'texto' | 'video' | 'audio' | 'imagem';

export type VerdictType = 'falso' | 'verdadeiro' | 'incerto' | 'gerado_ia' | 'autentico';

export interface SourceCitation {
  title: string;
  url?: string;
  publisher?: string;
}

export interface FactComparison {
  claim: string;
  reality: string;
  status: 'fake' | 'fato' | 'incerto';
}

export interface RawExifTag {
  tag: string;
  category: 'camera' | 'exposure' | 'image' | 'gps' | 'audio' | 'video' | 'software';
  value: string;
  status: 'valid' | 'suspicious' | 'missing' | 'synthetic';
  explanation?: string;
}

export interface C2paManifest {
  issuer?: string;
  claimGenerator?: string;
  signatureValid: boolean;
  tamperDetected: boolean;
  assertions: {
    label: string;
    value: string;
    verified: boolean;
  }[];
}

export interface FrequencyAnalysis {
  dctCoefficientsStatus: 'homogeneo_sintetico' | 'natural_organico' | 'inconclusivo';
  prnuNoiseFloor: 'ausente_gpu' | 'presente_sensor_optico' | 'inconclusivo';
  chrominanceSubsampling?: string;
  spectralCoherenceScore: number; // 0 to 100
  details: string;
}

export interface MetadataScanResult {
  hasExifOrContainer: boolean;
  softwareOrToolDetected?: string;
  cameraOrEncoder?: string;
  creationTimestamp?: string;
  compressionSignatures?: string[];
  aiWatermarkOrC2PA?: {
    detected: boolean;
    standard?: string;
    details?: string;
  };
  rawExifTags?: RawExifTag[];
  c2paManifest?: C2paManifest;
  frequencyAnalysis?: FrequencyAnalysis;
  hexPreview?: string;
  synthesisIndicators: {
    name: string;
    level: 'limpo' | 'suspeito' | 'anomalia_detectada';
    description: string;
  }[];
  verdictAiProbability: number; // 0 to 100%
  forensicSummary: string;
}

export interface VerificationResult {
  verdict: VerdictType;
  label: string;
  confidence: number;
  signals: string;
  riskLevel?: 'baixo' | 'moderado' | 'alto' | 'critico';
  recommendedAction?: string;
  redFlags?: string[];
  factMatrix?: FactComparison[];
  metadataScan?: MetadataScanResult;
  categories?: string[];
  detailedAnalysis?: string[];
  sources?: SourceCitation[];
  technicalNotes: string;
  isLiveAI?: boolean;
  modelUsed?: string;
  checkedAt?: string;
}

export interface VerificationFeedback {
  rating: 'util' | 'impreciso';
  comment?: string;
  submittedAt: string;
}

export interface HistoryItem {
  id: string;
  timestamp: number;
  formattedDate: string;
  type: ContentType;
  content: string;
  fileName?: string;
  result: VerificationResult;
  feedback?: VerificationFeedback;
}

export interface ExamplePreset {
  id: string;
  type: ContentType;
  title: string;
  summary: string;
  content: string;
  expectedVerdict: VerdictType;
  mockFileName?: string;
  mockFileSize?: string;
  description: string;
}

export interface KodularGuideSection {
  id: string;
  title: string;
  badge: string;
  badgeColor?: string;
  description: string;
  endpointUrl: string;
  method: 'GET' | 'POST';
  paramsOrBody: string;
  kodularBlocks?: {
    title: string;
    code: string;
    explanation: string;
  }[];
  warningNote?: string;
}
