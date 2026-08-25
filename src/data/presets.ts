import { ExamplePreset } from '../types';

export const PRESET_EXAMPLES: ExamplePreset[] = [
  // Texto
  {
    id: 'txt-1',
    type: 'texto',
    title: 'Vacinas e Tecnologia 5G',
    summary: 'Boato conspiratório recorrente nas redes',
    content: 'A vacina causa 5G e o governo está escondendo nanochips magnéticos da população para rastreamento em massa.',
    expectedVerdict: 'falso',
    description: 'Teoria da conspiração amplamente desmentida pela OMS, Anvisa e agências de checagem Lupa e Aos Fatos.'
  },
  {
    id: 'txt-2',
    type: 'texto',
    title: 'Chá de Folha de Mamão para Dengue',
    summary: 'Suposta cura milagrosa para plaquetas',
    content: 'Médico no WhatsApp garante que chá concentrado de folha de mamão cura a dengue hemorrágica em 24 horas e dispensa ida ao hospital.',
    expectedVerdict: 'falso',
    description: 'Não há comprovação científica de cura de dengue por chás. Ministério da Saúde alerta para perigo de automedicação.'
  },
  {
    id: 'txt-3',
    type: 'texto',
    title: 'Campanha de Vacinação contra Poliomielite',
    summary: 'Notícia de saúde pública autêntica',
    content: 'O Ministério da Saúde iniciou a mobilização nacional de vacinação contra a poliomielite para crianças menores de 5 anos em postos de saúde de todo o Brasil.',
    expectedVerdict: 'verdadeiro',
    description: 'Fato verificado com portarias oficiais do Ministério da Saúde e cobertura das principais agências jornalísticas.'
  },
  {
    id: 'txt-4',
    type: 'texto',
    title: 'Benefício Social via Link de WhatsApp',
    summary: 'Golpe de phishing comum',
    content: 'URGENTE: Governo liberou saque extraordinário de R$ 1.850 para todos que trabalharam entre 2005 e 2024. Cadastre seu CPF no link benefício-gov-saque.online agora!',
    expectedVerdict: 'falso',
    description: 'Golpe clássico de roubo de dados. Domínios oficiais do governo brasileiro usam obrigatoriamente a terminação .gov.br.'
  },

  // Vídeo
  {
    id: 'vid-1',
    type: 'video',
    title: 'Deepfake: Autoridade anunciando confisco',
    summary: 'Manipulação com sincronia labial gerada por IA',
    content: 'Vídeo curto de 15 segundos simulando coletiva de imprensa com movimento labial assimétrico e bordas borradas ao redor do rosto.',
    mockFileName: 'coletiva_urgente_confisco_bancario_deepfake.mp4',
    mockFileSize: '4.2 MB',
    expectedVerdict: 'gerado_ia',
    description: 'Padrão clássico de deepfake com Wav2Lip ou LivePortrait, sem piscada natural e artefatos de compressão facial.'
  },
  {
    id: 'vid-2',
    type: 'video',
    title: 'Pronunciamento Oficial Autêntico',
    summary: 'Discurso transmitido pela TV Brasil',
    content: 'Gravação oficial da solenidade de abertura do ano judiciário com iluminação natural e sincronia labial perfeita.',
    mockFileName: 'transmissao_oficial_abertura_sessao.mp4',
    mockFileSize: '8.7 MB',
    expectedVerdict: 'autentico',
    description: 'Vídeo sem manipulação, metadados consistentes com câmeras de broadcast e ausência de deformações neurais.'
  },

  // Áudio
  {
    id: 'aud-1',
    type: 'audio',
    title: 'Voz Clonada de Apresentador de Notícias',
    summary: 'Clonagem vocal pedindo transferências Pix',
    content: 'Áudio vazado no WhatsApp com timbre similar a jornalista famoso divulgando oportunidade de investimento milionário.',
    mockFileName: 'audio_vazado_jornalista_investimento_ia.mp3',
    mockFileSize: '1.1 MB',
    expectedVerdict: 'gerado_ia',
    description: 'Sintetização neural via ElevenLabs/XTTS: ausência de respirações naturais, ruído de fundo sintético constante e entonação robótica.'
  },
  {
    id: 'aud-2',
    type: 'audio',
    title: 'Mensagem de Rádio Autêntica',
    summary: 'Boletim da Defesa Civil sobre chuvas',
    content: 'Gravação da rádio comunitária alertando sobre previsão de fortes chuvas e áreas de risco na região serrana.',
    mockFileName: 'alerta_defesa_civil_chuvas_oficial.mp3',
    mockFileSize: '950 KB',
    expectedVerdict: 'autentico',
    description: 'Espectrograma orgânico com ressonância acústica do ambiente e modulações fisiológicas de fala humana.'
  },

  // Imagem
  {
    id: 'img-1',
    type: 'imagem',
    title: 'Fotografia Hiper-realista de Nevasca em Copacabana',
    summary: 'Imagem sintética do Midjourney v6',
    content: 'Imagem mostrando banhistas de jaqueta pesada sobre a calçada de Copacabana coberta por 30cm de neve com placas ilegíveis.',
    mockFileName: 'nevasca_historica_rio_de_janeiro_midjourney.jpg',
    mockFileSize: '2.8 MB',
    expectedVerdict: 'gerado_ia',
    description: 'Texturas de pele polidas em excesso, geometria incorreta no calçadão e ausência de qualquer registro meteorológico correspondente.'
  },
  {
    id: 'img-2',
    type: 'imagem',
    title: 'Foto Autêntica de Resgate de Animais',
    summary: 'Fotojornalismo documentado no RS',
    content: 'Foto em alta resolução de voluntários da Defesa Civil resgatando cavalos durante inundação, com iluminação condizente.',
    mockFileName: 'fotojornalismo_resgate_enchente_rs.jpg',
    mockFileSize: '3.4 MB',
    expectedVerdict: 'autentico',
    description: 'Metadados EXIF íntegros de câmera DSLR profissional, aberrações cromáticas óticas reais e consistência de reflexo na água.'
  }
];
