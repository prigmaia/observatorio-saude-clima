# Observatório Saúde & Clima — Brasil Municipal (2007–mai/2026)

Aplicação autocontida (`index.html`) com os 5.570 municípios brasileiros, mapas estadual e municipal, analisador estatístico (Estado × Capital × Brasil) e assistente IA com RAG via Groq.

## Como publicar na Vercel (com Groq habilitado no servidor)
1. Acesse [vercel.com](https://vercel.com) e importe esta pasta/repositório.
2. Em **Settings → Environment Variables**, adicione `GROQ_API_KEY` com sua chave da Groq (`gsk_...`).
3. A função `api/groq.js` responderá automaticamente pelo endpoint `/api/groq` sem expor sua chave no navegador (ou o usuário pode colar a própria chave direto na interface).

## Como publicar no Render (Static Site)
1. Acesse [dashboard.render.com](https://dashboard.render.com) → **New → Static Site**.
2. Deixe **Build Command** vazio e defina **Publish Directory** como `.`.
3. Cole sua Groq API Key diretamente no campo da aba **Analisador & IA (RAG)**.
