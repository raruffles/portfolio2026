# Suellen Figueiredo | Arquitetura de Alto Padrão

Versão adaptada e hiper-personalizada do template internacional de arquitetura editorial (`clones/bcg-building-design/`) para o escritório **Suellen Figueiredo Arquitetura** (São Paulo - SP).

---

## 🏛️ Sobre o Projeto

- **Cliente / Lead:** Suellen Figueiredo Arquitetura (`@suellen_figueiredo`)
- **Website Oficial:** [suellenfigueiredo.com.br](https://suellenfigueiredo.com.br/)
- **Página de Equipe Oficial:** [suellenfigueiredo.com.br/equipe/](https://suellenfigueiredo.com.br/equipe/)
- **Localização:** Perdizes & Região Metropolitana de São Paulo (Alphaville, Panamby, Jardins, Itaim Bibi)
- **Diferencial Competitivo:** Mais de 20 anos de experiência contínua em canteiros de obra, aliando estética contemporânea refinada, projetos executivos ultra-detalhados e acompanhamento presencial diário.
- **Portfólio Real Incluído:**
  - Residencial Alphaville (Casa Mari)
  - La Braciera Morumbi (Pizzaria Napolitana premiada)
  - Apartamento SK Itaim Bibi
  - Cobertura Duo Morumbi
  - Residencial Grand Panamby
  - Spa & Wellness Cambuí
- **Equipe Oficial:** Suellen Figueiredo (Diretora Geral), Victoria (Coordenação Executiva), Hellen (Criação & 3D), Sarah (Detalhamento Técnico).
- **Mídia & Imprensa:** Casa Vogue, Revista Kaza, Casa e Jardim, Galeria da Arquitetura, My House Idea.
- **Responsabilidade Social:** Clube de Aventureiros (oficinas de cerâmica italiana) e ONG Abrinsa.

---

## ⚡ Tecnologias & Engenharia de Animação

- **HTML5 Semântico & Webflow Runtime**
- **Lenis Smooth Scroll v1.0.45** (Rolagem suave com aceleração inercial a 60fps)
- **GSAP v3.15.0 + ScrollTrigger + SplitText** (Revelação de linhas tipográficas e pins horizontais)
- **Relógio Dinâmico em Tempo Real** sincronizado com o fuso horário de São Paulo (`America/Sao_Paulo`)
- **Imagens WebP Otimizadas de Alta Resolução** (53 ativos extraídos diretamente do site oficial)
- **Créditos 2026:** Rodapé com direitos reservados e assinatura autoral de **Raphael de Oliveira Lima** com link direto para o portfólio.

---

## 📂 Estrutura de Arquivos

```
clones/suellen-figueiredo/
├── index.html                   # Página principal adaptada e 100% funcional
├── build-suellen.cjs            # Script determinístico de montagem a partir do template base
├── verify-assets.cjs            # Validador de integridade dos 23 assets locais
├── README.md                    # Documentação técnica do clone
├── assets/
│   ├── style_1.css              # Estilos complementares e utilitários
│   ├── style_2.css              # Framework CSS Webflow
│   └── images/                  # 53 imagens originais em alta resolução (WebP)
│       ├── logo-com-coroa.webp
│       ├── sala-de-jantar.webp
│       ├── suellen-morena.webp
│       ├── Suellen-Figueiredo.webp
│       ├── victoria.webp
│       ├── hellen.webp
│       ├── sarah.webp
│       ├── Alphaville-Mari-*.webp
│       ├── comercial-*-1.webp
│       ├── Itaim-*.webp
│       ├── Duo-Morumbi-*.webp
│       ├── Grand-Panamby-*.webp
│       ├── spa-*.webp
│       └── VOGUE-*.webp
└── screenshots/                 # Capturas visuais em alta resolução
    ├── suellen-desktop-01-hero.png
    ├── suellen-desktop-02-sobre.png
    ├── suellen-desktop-03-equipe.png
    ├── suellen-desktop-04-projetos.png
    ├── suellen-desktop-05-metodologia.png
    ├── suellen-desktop-06-midia.png
    ├── suellen-desktop-07-footer.png
    ├── suellen-mobile-01-hero.png
    ├── suellen-mobile-02-equipe.png
    ├── suellen-mobile-03-projetos.png
    └── suellen-mobile-04-footer.png
```

---

## 🚀 Como Testar Localmente

1. Iniciar servidor na raiz do projeto:
   ```bash
   npx -y http-server . -p 3000
   ```
2. Acessar no navegador:
   - **Link Direto:** `http://127.0.0.1:3000/clones/suellen-figueiredo/index.html`
   - **Link de Redirecionamento Curto:** `http://127.0.0.1:3000/previa-suellen-figueiredo.html`
