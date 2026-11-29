# Canal Dark — Pipeline Automatizado com Gemini + Antigravity

Estrutura base para pesquisar temas, roteirizar, gerar imagens/thumbnails, narrar e editar vídeos programaticamente usando **Antigravity (Gemini)** + **HyperFrames** (`heygen-com/hyperframes`).

## Estrutura de Pastas

```text
canal-dark/
├── GEMINI.md                     # Memória permanente e regras do canal (o agente sempre lê)
├── config/
│   └── canal-blueprint.md        # Ficha do canal (nicho, voz, paleta, estilo de thumb)
├── .agents/skills/               # "Habilidades" ensinadas ao agente
│   ├── pesquisa-e-roteiro/
│   ├── midia-e-thumbnail/
│   └── edicao-hyperframes/
├── scripts/
│   └── gerar_narracao.py         # Gera narração + legenda (.mp3 + .srt) com edge-tts
├── templates/
│   └── composicao-base/          # Template HTML/GSAP para HyperFrames (zoom, seta, círculo)
└── episodios/
    └── 001-exemplo/              # Modelo de episódio completo
```

## O que falta instalar na máquina antes do primeiro render

No ambiente atual já existem **Node.js v24+** e **Python 3.14+**. Para fechar o ciclo de renderização e automação, instale apenas o que for usar:

1. **FFmpeg** (obrigatório para o `npx hyperframes render` gerar `.mp4`):
   ```powershell
   winget install Gyan.FFmpeg
   ```
   *(Depois de instalar, reabra o terminal e confira com `ffmpeg -version`.)*

2. **Skill oficial do HyperFrames** (recomendado instalar dentro desta pasta `canal-dark/`):
   ```powershell
   npx skills add heygen-com/hyperframes
   ```
   *(Opcional para clonar ritmo de Shorts/Reels: `npx skills add hypit-ai/hypit`.)*

3. **Edge-TTS** (opcional, para narração gratuita em PT-BR quando não gravar com sua voz):
   ```powershell
   python -m pip install edge-tts
   ```

4. **yt-dlp** (opcional, apenas se precisar baixar clipes de domínio público/Creative Commons):
   ```powershell
   winget install yt-dlp.yt-dlp
   ```

## Como usar no dia a dia

1. Abra esta pasta (`canal-dark/`) diretamente como workspace no Antigravity (ou suba ela para um repositório próprio no GitHub).
2. Preencha o arquivo [config/canal-blueprint.md](./config/canal-blueprint.md) com o estilo exato do seu canal.
3. Peça ao agente:
   > *"Crie o episódio 002 sobre [tema], seguindo a blueprint do canal, com roteiro, prompts de cena, 3 variações de thumbnail e composição HyperFrames."*
4. Quando precisar de ajustes finos de edição (*"coloca uma seta vermelha apontando para a janela aos 14s"*), o agente ajusta o HTML/GSAP e você visualiza com:
   ```powershell
   npx hyperframes preview ./episodios/002-meu-tema/composicao/index.html
   ```
5. Para exportar o vídeo final em MP4:
   ```powershell
   npx hyperframes render ./episodios/002-meu-tema/composicao/index.html
   ```
