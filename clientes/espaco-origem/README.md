# Estúdio Espaço Origem — V7

Site estático multi-página, responsivo, zero dependências de build, otimizado para **SEO técnico, Local GEO (São José dos Campos), AEO/AGEO (ChatGPT, Gemini, Claude, Perplexity, AI Overviews)** e **conversão direta via WhatsApp**.

## Atualizações da V7

- **Logo e Favicon oficiais:** aplicados `assets/logo-origem-emblem.png` + `assets/logo-origem-wordmark.png` no header e footer de todas as páginas, além de `favicon.ico`, `favicon-32.png`, `favicon-64.png`, `favicon-192.png`, `favicon-512.png` e `apple-touch-icon.png`.
- **Paleta oficial e contornos dourados em degradê:** `#0D0D0D`, `#000D06`, `#F2E394`, `#F0DE95`, `#D9C179`, `#B79649`, `#A6823F`, `#907228` e `#7D6328` aplicados em bordas, botões, linhas divisórias e destaques tipográficos.
- **Gradiente do Hero sem emenda visível:** `mask-image` alfa + vinheta dupla em `#0D0D0D` eliminando qualquer linha de transição entre fundo e foto/vídeo.
- **Mais animação na Hero (vídeo e slides):** aura dourada sutil, sheen metálico diagonal, motion contínuo no vídeo de barbearia, equalizador animado no selo `VÍDEO REAL · 0:06`, entrada escalonada de textos e parallax suave no ponteiro (desativados sob `prefers-reduced-motion: reduce`).
- **Remoção da faixa `RESUMO · SJC`** em todas as páginas (mantendo 100% do SEO/GEO/AEO via JSON-LD `@graph`, `llms.txt`, tabelas e FAQs).
- **Faixa completa edge-to-edge:** marquee contínuo + banda horizontal organizada com 6 pilares (`3 em 1`, `Bar & Bebidas`, `Mesa de Bilhar`, `Sala de Jogos`, `Área Kids`, `Zona Leste · SJC`).
- **Página inteira full-size (`min-height: 100svh`)** antes de "O seu estilo. A nossa casa." destacando **"Aqui você encontra a sua ORIGEM"**.
- **Galeria `#trabalhos` reorganizada (3 por grupo, sem vídeo):** 3 tatuagens reais + 3 referências de body piercing (`Ilustrativa`) + 3 cortes reais = 9 slides uniformes 3:4. Vídeo real mantido no Hero Slide 02 e em `/barbearia/`.
- **Fonte mínima global:** piso `≥ 12px` em todo o site.
- **WhatsApp flutuante:** somente ícone em círculo full (`58×58 px` desktop / `54×54 px` mobile) com degradê dourado oficial.

## Páginas incluídas

- `index.html` — Home editorial com Hero carousel de altura travada (zero shift), resumo AEO, portfólio real unificado (3:4) com vídeo no mesmo padrão, estrutura completa (bar, bebidas, bilhar, espaço interno, sala de jogos e área kids), foto editorial de tatuagem na seção "A casa" (substituindo a foto anterior do barbeiro), cobertura GEO SJC, montador rápido de WhatsApp e 8 FAQs com schema.
- `tatuagem/index.html` — Página dedicada de Tatuagem em SJC (todas as 5 fotos reais do acervo em carrossel uniforme 3:4, 6 estilos, tabela comparativa, passo a passo `HowTo`, painel de biossegurança, simulador de briefing WhatsApp e 10 FAQs).
- `barbearia/index.html` — Página dedicada de Barbearia em SJC (vídeo real no hero e na galeria 3:4, cardápio de bancada em tabela, bloco bar/bilhar/jogos/kids, montador rápido WhatsApp e 8 FAQs).
- `body-piercing/index.html` — Página dedicada de Body Piercing em SJC (curadoria auricular/facial/corporal, guia de joias biocompatíveis, tabela de cicatrização, passo a passo `HowTo`, montador rápido WhatsApp e 10 FAQs).
- `o-espaco/index.html` — Página dedicada da estrutura completa (bar, bebidas, mesa de bilhar, espaço interno, sala de jogos e área kids).
- `contato/index.html` — Página de contato, rota no Google Maps e montador de mensagem WhatsApp.
- `privacidade/index.html` — Política de Privacidade (LGPD).
- `robots.txt`, `sitemap.xml`, `llms.txt`, `favicon.svg`, `manifest.webmanifest`.

## Principais correções da V6

1. **Estabilidade total dos slides (0 px de salto):**
   - Hero com altura fixa responsiva (`clamp(660px, 94svh, 880px)` desktop / `clamp(670px, 100svh, 820px)` mobile) e textos empilhados em CSS Grid (`grid-area: 1 / 1`) para que `Tatuagem`, `Barbearia` e `Body Piercing` nunca mudem a altura ou empurrem botões.
   - Removidas as alturas alternadas (`nth-child(even)`) e `.tall` da galeria: **todos os cards e slides (fotos e vídeo) usam `aspect-ratio: 3 / 4` idêntico**.
2. **Vídeo no mesmo padrão de formatação:**
   - `assets/barbearia-acabamento.mp4` remuxado com `-movflags +faststart` e pôster extraído do próprio vídeo (`assets/barbearia-poster.webp`).
   - Integrado na Home (Hero + slider `#trabalhos`) e em `/barbearia/` (Hero + grid uniforme 3:4) com mesmo enquadramento, borda, selo `VÍDEO · 0:06`, controle inline play/pause e abertura em `<dialog closedby="any">` Lightbox.
3. **Troca da foto do Guuh barbeiro por foto editorial de tatuagem:**
   - `estudio.webp` e `bastidores.webp` removidos das páginas e substituídos por `assets/tattoo-editorial-sessao.webp` (896×1200 WebP, marcada como ilustrativa até envio de foto oficial do espaço).
4. **Correção semântica de arquivo/legenda:**
   - A foto `tattoo-lobo.webp` retrata um **leão com olho âmbar e borboleta amarela** — renomeada e descrita corretamente como `assets/tattoo-leao-borboleta.webp`.

## Rodar localmente

```bash
# Dentro de clientes/espaco-origem/
python3 -m http.server 8080
# ou na raiz do repositório
npm run dev
```

## Checklist antes de publicar em produção

- [ ] **Domínio oficial:** substituir `https://espacoorigem.com.br` nas tags `canonical`, `og:url`, `og:image`, `JSON-LD`, `robots.txt`, `sitemap.xml` e `llms.txt`.
- [ ] **WhatsApp:** confirmar se `(12) 98864-4922` (`5512988644922`) é o número oficial do estúdio (consta em `site.js` e nos links HTML).
- [ ] **Endereço e horários:** confirmar número predial na Av. Carlos Alberto de Andrade Silva, CEP `12226-150`, e adicionar `openingHoursSpecification` no JSON-LD quando os horários oficiais forem confirmados.
- [ ] **Ano de fundação:** confirmar selo `DESDE 2018` com Thiago.
- [ ] **Logo oficial:** substituir o monograma SVG provisório (`favicon.svg` e `.brand-icon`) pelo logotipo oficial do Espaço Origem.
- [ ] **Fotos reais pendentes:** substituir imagens marcadas como ilustrativas (`piercing-editorial-orelha.webp`, `piercing-joias-titanio.webp`, `espaco-lounge-bilhar-bar.webp` e `tattoo-editorial-sessao.webp`) quando houver fotos autorizadas reais do estúdio.
- [ ] **Autorizações & LGPD:** validar autorizações de uso de imagem dos clientes e revisar `privacidade/index.html`.
