# Regras do Projeto — Canal Dark (Antigravity + Gemini)

Este diretório é um **workspace independente de produção audiovisual** para canal no YouTube, inspirado em canais atmosféricos de mistério e suspense (como `@ChillingScares` e `@Mr.Assombrado`).

> Nota de escopo: As regras de desenvolvimento do site de portfólio no diretório pai **não** se aplicam às composições de vídeo (`composicao/*.html`) deste diretório. Aqui o HTML/CSS/GSAP serve exclusivamente como timeline determinística para o motor **HyperFrames**.

## 1. Identidade e Padrão de Produção

Antes de iniciar qualquer episódio, leia [canal-blueprint.md](./config/canal-blueprint.md) para respeitar o subnicho, idioma, voz escolhida, paleta visual e formato (16:9 longo ou 9:16 Shorts).

### Direção Editorial (Estilo Documental / Terror Atmosférico)
- **Sem enrolação no início:** Comece direto na cena, fato ou gancho principal nos primeiros 5 segundos. Evite "Fala galera, se inscreve no canal".
- **Tom narrativo:** Sério, calmo, investigativo e imersivo (estilo relato documental em volta da fogueira).
- **Ritmo visual:** Troca constante de estímulo visual a cada 4–8 segundos (imagens atmosféricas, B-roll, zoom lento, recortes de tela, setas e círculos de destaque).

## 2. Pipeline Padrão por Episódio

Cada vídeo novo deve ser criado em `episodios/<NNN-slug>/` com a estrutura:
- `brief.md` — tema, ângulo, referências e 3 opções de título + conceito de thumbnail.
- `pesquisa/` — fontes, links reais verificados e anotações factuais.
- `roteiro.md` — texto da narração separado por blocos com marcações `[CENA]`, `[SETA]`, `[CIRCULO]`, `[SFX]`.
- `audio/` — narração gravada pelo criador OU gerada via TTS + arquivo `.srt`/`.vtt` de sincronia.
- `assets/` — imagens geradas (`image-generator`), B-rolls licenciados/livres e efeitos sonoros.
- `thumbnails/` — 2 a 3 variações de thumbnail para teste de CTR.
- `composicao/` — código HTML/CSS/GSAP compatível com HyperFrames (`index.html`).
- `render/` — saída `.mp4` final (ignorada pelo Git).

## 3. Direitos Autorais e Fontes Seguras

- **Proibido prometer proteção por espelhamento:** Inverter, espelhar ou dar zoom em vídeo/imagem de terceiros **não remove direitos autorais** nem garante monetização segura contra Content ID.
- Priorize nesta ordem:
  1. Imagens geradas por IA (`image-generator` / Gemini) para ilustrar cenas, thumbnails e recriações.
  2. B-rolls e fotos livres de royalties (Pexels, Pixabay, Wikimedia Commons, Domínio Público).
  3. Clipes de referência apenas em contexto documental/analítico curto, com crédito e transformação real (narração analítica + overlays explicativos).

## 4. Segurança e Versionamento (GitHub)

- **Nunca** commitar `.env`, chaves de API (`GEMINI_API_KEY`, `PEXELS_API_KEY`, etc.) ou arquivos `.mp4`/`.wav`/`.mp3` pesados.
- Versione apenas roteiros, prompts, skills, templates, scripts e `GEMINI.md` — é isso que preserva a "memória treinada" do canal no GitHub.
