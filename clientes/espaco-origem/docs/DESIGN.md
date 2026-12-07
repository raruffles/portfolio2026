# Direção visual — Estúdio Espaço Origem (V6)

- Posicionamento: urbano + premium editorial (referência Monolith / C23), sem copiar identidade ou layout.
- Paleta 60-30-10 com contraste WCAG AA/AAA verificado:
  - Obsidian `#10100F` / superfícies `#171715` e `#1F1F1C`
  - Marfim editorial `#EEEAE2` / variação `#E4DFD4`
  - Dourado fosco `#C5A163` (sobre escuro) e `#6B4C18` (sobre marfim claro, ≥ 6,8:1)
- Tipografia: `Barlow Condensed` (700/800, display condensado em caixa alta) + `Plus Jakarta Sans` (400–800, corpo legível e `tabular-nums` em tabelas/contadores), com fallback local de sistema.
- Estabilidade absoluta de slides:
  - Hero travado em altura responsiva fixa + `.hero-copy-stack` em CSS Grid (`grid-area: 1 / 1`), eliminando qualquer deslocamento vertical entre Tatuagem, Barbearia e Body Piercing.
  - Portfólio unificado com `.media-frame { aspect-ratio: 3 / 4 }` idêntico para fotos e vídeo (`barbearia-acabamento.mp4`).
- Fotografia:
  - Tratamento P&B editorial em telas com hover, revelando cores originais no hover/foco ou pelo botão "Ver em cores". Em dispositivos touch (`hover: none`), cores originais preservadas por padrão.
  - Trabalhos reais nunca são retocados; imagens conceituais/editoriais exibem selo transparente `Imagem ilustrativa`.
- Movimento e acessibilidade:
  - Transições com propriedades explícitas (sem `transition: all`).
  - Respeito integral a `prefers-reduced-motion: reduce`.
  - Lightbox nativo `<dialog closedby="any">` com fallback de clique fora para Safari.
  - Alvos táteis mínimos de 44×44 px em controles primários.
