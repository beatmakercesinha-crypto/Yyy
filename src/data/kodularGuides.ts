import { KodularGuideSection } from '../types';

export const KODULAR_SECTIONS: KodularGuideSection[] = [
  {
    id: 'texto-factcheck',
    title: 'Texto / Notícia',
    badge: 'Google Fact Check Tools API',
    badgeColor: 'bg-[#3a6664]',
    description: 'Permite buscar alegações verificadas por agências certificadas pelo IFCN (como Lupa, Aos Fatos, G1 Fato ou Fake, AFP Checamos). Gratuita com cota da Google Cloud.',
    endpointUrl: 'https://factchecktools.googleapis.com/v1alpha1/claims:search?query={texto}&languageCode=pt-BR&key={API_KEY}',
    method: 'GET',
    paramsOrBody: 'query: Texto ou manchete a ser pesquisada (usar URI Encode)\nlanguageCode: pt-BR\nkey: Chave de API do Google Cloud Console',
    kodularBlocks: [
      {
        title: '1. Configurar Chamada Web no Botão Verificar',
        code: `when Button_Verificar.Click do
  set Label_Status.Text to "Consultando agências de checagem..."
  set Web1.Url to join(
    "https://factchecktools.googleapis.com/v1alpha1/claims:search?query=",
    call Web1.UriEncode(TextBox_Texto.Text),
    "&languageCode=pt-BR&key=",
    call TinyDB1.GetValue("google_api_key", "SUA_CHAVE_AQUI")
  )
  call Web1.Get`,
        explanation: 'Codifica o texto digitado pelo usuário e dispara a requisição GET para o endpoint da Google Fact Check Tools.'
      },
      {
        title: '2. Tratar a Resposta no Web1.GotText',
        code: `when Web1.GotText(url, responseCode, responseType, responseContent) do
  if responseCode = 200 then
    set global json_data to call Web1.JsonTextDecode(responseContent)
    set global claims_list to lookup in pairs("claims", global json_data)
    if is empty?(global claims_list) then
      call ExibirResultado("INCERTO", 50, "Nenhuma checagem direta encontrada para essa alegação específica.")
    else
      set global first_claim to select list item(global claims_list, 1)
      set global review to select list item(lookup in pairs("claimReview", global first_claim), 1)
      set global rating to lookup in pairs("textualRating", global review)
      set global publisher to lookup in pairs("name", lookup in pairs("publisher", global review))
      call ExibirResultado(global rating, 95, join("Verificado por: ", global publisher))
    end if
  else
    call Notifier1.ShowAlert("Erro ao consultar servidor: " + responseCode)
  end if`,
        explanation: 'Faz o parse do JSON retornado, extrai o rating ("Falso", "Verdadeiro", etc.) e a agência responsável.'
      }
    ]
  },
  {
    id: 'video-sightengine',
    title: 'Vídeo / Deepfake',
    badge: 'Sightengine · genai + deepfake',
    badgeColor: 'bg-[#8a2e22]',
    description: 'Analisa vídeos curtos (< 1 min) frame a frame para detectar rostos manipulados (face swap) e conteúdo gerado por modelos generativos (Sora, Kling, Runway, etc.).',
    endpointUrl: 'https://api.sightengine.com/1.0/video/check-sync.json',
    method: 'POST',
    paramsOrBody: 'media: Arquivo de vídeo (.mp4)\nmodels: genai,deepfake\napi_user: SEU_API_USER\napi_secret: SEU_API_SECRET',
    kodularBlocks: [
      {
        title: '1. Enviar Arquivo de Vídeo no Kodular',
        code: `when Button_VerificarVideo.Click do
  set Web_Video.Url to "https://api.sightengine.com/1.0/video/check-sync.json"
  set Web_Video.RequestHeaders to make a list(
    make a list("Accept", "application/json")
  )
  call Web_Video.PostFile(
    global caminho_video_escolhido,
    make a list(
      make a list("models", "genai,deepfake"),
      make a list("api_user", "999835159"),
      make a list("api_secret", call TinyDB1.GetValue("se_secret", ""))
    )
  )`,
        explanation: 'Envia o vídeo como multipart form-data síncrono para processamento da inteligência artificial da Sightengine.'
      },
      {
        title: '2. Processar Score de Manipulação por Quadro',
        code: `when Web_Video.GotText(url, responseCode, responseType, responseContent) do
  if responseCode = 200 then
    set global res to call Web1.JsonTextDecode(responseContent)
    set global frames to lookup in pairs("frames", lookup in pairs("data", global res))
    set global max_score to 0
    for each frame in global frames do
      set global ai_score to lookup in pairs("ai_generated", lookup in pairs("type", frame))
      if global ai_score > global max_score then
        set global max_score to global ai_score
      end if
    end for
    if global max_score > 0.5 then
      call ExibirSelo("GERADO POR IA", round(global max_score * 100), "Alto índice de síntese neural nos quadros faciais.")
    else
      call ExibirSelo("PARECE AUTÊNTICO", round((1 - global max_score) * 100), "Movimento ocular e iluminação consistentes.")
    end if
  end if`,
        explanation: 'Itera pelos quadros analisados e calcula a probabilidade máxima de deepfake encontrada no clipe.'
      }
    ]
  },
  {
    id: 'audio-sightengine',
    title: 'Áudio / Música Sintética',
    badge: 'Sightengine · genai',
    badgeColor: 'bg-[#a97a20]',
    description: 'Detecção de faixas de áudio geradas por ferramentas como Suno, Udio e geradores de instrumentais.',
    endpointUrl: 'https://api.sightengine.com/1.0/audio/check.json',
    method: 'POST',
    paramsOrBody: 'audio: Arquivo de áudio (.mp3, .wav)\nmodels: genai\napi_user: SEU_API_USER\napi_secret: SEU_API_SECRET',
    warningNote: 'Atenção ao nome do campo: no endpoint de áudio o parâmetro de arquivo se chama "audio", não "media".',
    kodularBlocks: [
      {
        title: '1. Envio de Áudio para Análise',
        code: `when Button_VerificarAudio.Click do
  set Web_Audio.Url to "https://api.sightengine.com/1.0/audio/check.json"
  call Web_Audio.PostFile(
    global caminho_audio_escolhido,
    make a list(
      make a list("models", "genai"),
      make a list("api_user", "999835159"),
      make a list("api_secret", call TinyDB1.GetValue("se_secret", ""))
    )
  )`,
        explanation: 'Envia o arquivo sonoro com o parâmetro models=genai.'
      }
    ]
  },
  {
    id: 'audio-voz-clonada',
    title: 'Áudio — Voz Clonada / TTS',
    badge: 'Requer Plano Enterprise ou Provedor Alternativo',
    badgeColor: 'bg-[#4a3b2c]',
    description: 'O modelo de voz sintética ("ai_speech") que detecta clonagem vocal (ElevenLabs, OpenAI Voice, VALL-E) é restrito a contas Enterprise na Sightengine.',
    endpointUrl: 'https://api.resemble.ai/v2/detect ou Gemini Multimodal Audio',
    method: 'POST',
    paramsOrBody: 'Alternativas recomendadas:\n1. Resemble AI Detect API\n2. ElevenLabs Speech Classifier\n3. Google Gemini 2.5/3.7 com análise de espectrograma',
    warningNote: 'Se chamar models=ai_speech no plano padrão da Sightengine, a API retornará código 403 (unauthorized model).'
  },
  {
    id: 'historico-feedback-kodular',
    title: 'Histórico (TinyDB) & Coleta de Feedback',
    badge: 'Armazenamento Local & Telemetria',
    badgeColor: 'bg-[#1b4332]',
    description: 'Armazena verificações anteriores do usuário localmente via TinyDB e envia classificações de precisão (Útil vs Impreciso) para calibração contínua.',
    endpointUrl: 'https://seu-servidor.app/api/feedback',
    method: 'POST',
    paramsOrBody: 'JSON Body:\n{\n  "historyId": "hist_123",\n  "rating": "util" | "impreciso",\n  "comment": "Texto explicativo",\n  "verdict": "falso",\n  "confidence": 95\n}',
    kodularBlocks: [
      {
        title: '1. Salvar Verificação no TinyDB (Histórico Local)',
        code: `procedure SalvarHistorico(texto, veredito, confianca, dataHora)
  set global lista_historico to call TinyDB1.GetValue("historico_verificacoes", make a list)
  set global novo_item to make a dictionary with pairs:
    "texto": get texto,
    "veredito": get veredito,
    "confianca": get confianca,
    "dataHora": get dataHora
  add items to list(global lista_historico, global novo_item)
  call TinyDB1.StoreValue("historico_verificacoes", global lista_historico)
  call Notifier1.ShowAlert("Verificação gravada no Histórico.")`,
        explanation: 'Grava cada checagem realizada em uma lista persistente no armazenamento interno do celular via TinyDB.'
      },
      {
        title: '2. Enviar Feedback de Precisão para o Servidor',
        code: `when Button_Feedback_Util.Click do
  set Web_Feedback.Url to "https://seu-servidor.app/api/feedback"
  set Web_Feedback.RequestHeaders to make a list(
    make a list("Content-Type", "application/json")
  )
  call Web_Feedback.PostText(
    call Web1.JsonEncode(make a dictionary with pairs:
      "rating": "util",
      "verdict": Label_Veredito.Text,
      "confidence": Label_Confianca.Text,
      "contentSnippet": TextBox_Texto.Text
    )
  )
  call Notifier1.ShowAlert("Obrigado! Feedback de precisão registrado.")`,
        explanation: 'Envia a classificação de qualidade do usuário para refinar os critérios do modelo e das regras heurísticas.'
      }
    ]
  },
  {
    id: 'kodular-best-practices',
    title: 'Boas Práticas de Engenharia no Kodular',
    badge: 'Segurança & Performance',
    badgeColor: 'bg-[#2b3a2a]',
    description: 'Recomendações fundamentais para publicar um APK seguro e estável no Kodular Creator.',
    endpointUrl: 'N/A (Estrutura Local)',
    method: 'GET',
    paramsOrBody: 'Diretrizes de arquitetura de blocos',
    kodularBlocks: [
      {
        title: 'Proteção de Chaves de API',
        code: `// ❌ NUNCA faça:
set Web1.Url to "https://api.site.com/?key=123456minhaChaveSecreta"

//  Faça:
// Carregue a chave via TinyDB, Firebase Remote Config ou passe por um Cloud Run / Proxy Seguro`,
        explanation: 'APKs compilados no Kodular podem ser descompilados via jadx/apktool. Sempre oculte secrets ou use um proxy intermediário.'
      },
      {
        title: 'Tratamento de Erros e Conexão Offline',
        code: `when Network.OnDisconnect do
  set Button_Verificar.Enabled to false
  set Label_Status.Text to "Sem conexão com a internet"

when Web1.TimedOut do
  set Button_Verificar.Enabled to true
  call Notifier1.ShowAlert("Tempo limite esgotado. Verifique sua conexão e tente novamente.")`,
        explanation: 'Evita travamentos e exibe mensagens compreensíveis caso o servidor demore a responder.'
      }
    ]
  }
];
