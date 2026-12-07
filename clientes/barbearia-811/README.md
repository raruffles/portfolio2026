# Barbearia 811 | Edinho Santos — São José dos Campos (SP)

Site estático mobile-first, zero dependências de build, 100% focado em conversão via WhatsApp e otimizado para:

- **SEO Técnico (Google / Bing):** HTML5 semântico, `title` e `meta description` calibrados, `canonical`, `hreflang="pt-BR"`, imagens WebP com `width`/`height` explícitos, preload de LCP, `sitemap.xml` com `<image:image>`, `robots.txt` e cabeçalhos de segurança/cache.
- **Local GEO (Google Maps / Google Meu Negócio):** metadados `geo.region`, `geo.placename`, `geo.position`, `ICBM`, endereço estruturado (`PostalAddress`) e cobertura explícita do Jardim Sul e bairros da Zona Sul de São José dos Campos + Vale do Paraíba.
- **AEO / AGEO / GEO / LLMO (ChatGPT, Gemini, Claude, Perplexity, AI Overviews):** bloco de resumo direto datado (regra de extração citável), tabela comparativa semântica, painel de evidências verificáveis, 12 FAQs com âncoras persistentes (`#faq-*`), `llms.txt`, `llms-full.txt`, `robots.txt` liberando crawlers de IA (`GPTBot`, `OAI-SearchBot`, `ClaudeBot`, `Google-Extended`, `PerplexityBot`, `Applebot-Extended`, `Meta-ExternalAgent`) e grafo JSON-LD completo (`BarberShop`, `LocalBusiness`, `WebSite`, `WebPage` com `SpeakableSpecification`, `BreadcrumbList`, `HowTo`, `FAQPage` e 4 `VideoObject`).
- **Social Sharing (WhatsApp, Instagram, Facebook, LinkedIn, X/Twitter, Telegram):** Open Graph (`1200×630` e `1080×1080`) e Twitter Card `summary_large_image` com banner editorial usando a logo oficial e foto real do acervo.

## Estrutura

```text
barbearia-811/
├── index.html              # Landing page principal (SEO/AEO/GEO/Social)
├── style.css               # Design system mobile-first (60-30-10, 8pt, WCAG AA)
├── script.js               # Menu drawer acessível, swap de fotos, slider antes/depois, filtros, lightbox e montador WhatsApp
├── privacidade/index.html  # Política de privacidade (LGPD)
├── 404.html                # Página de erro personalizada
├── llms.txt                # Resumo estruturado para IAs
├── llms-full.txt           # Base completa para IAs
├── robots.txt              # Liberação de buscadores e crawlers de IA
├── sitemap.xml             # Mapa XML com imagens
├── manifest.webmanifest    # Manifesto PWA
├── humans.txt              # Créditos e transparência
├── favicon.svg / .ico      # Ícones da marca
├── vercel.json             # Headers de segurança, cache imutável e cleanUrls
└── assets/                 # 12 fotos WebP reais (sem marca d'água), 4 vídeos MP4 faststart sem áudio, pôsteres, logo e OG cards
```

## Como configurar WhatsApp e Instagram oficiais

Edite `SITE_CONFIG` no topo de `script.js`:

```js
const SITE_CONFIG = Object.freeze({
  brand: 'Barbearia 811',
  barber: 'Edinho Santos',
  whatsapp: '5512999999999', // DDI + DDD + número, somente dígitos
  instagram: 'https://instagram.com/SEU_PERFIL',
  address: 'Rua Roberto Romeo Nogueira, 23 — Jardim Sul, São José dos Campos — SP, CEP 12236-481',
});
```

Quando `whatsapp` estiver preenchido, todos os botões de agendamento abrem diretamente `https://wa.me/...` com a mensagem personalizada.

## Kit de Palavras-Chave (Google, IA & Redes Sociais)

### Google & Local GEO (São José dos Campos)
`barbearia 811`, `barbearia 811 sjc`, `edinho santos barbeiro`, `barbearia jardim sul sjc`, `barbearia zona sul são josé dos campos`, `barbeiro perto de mim jardim sul`, `barbearia bosque dos eucaliptos`, `barbearia jardim satélite`, `barbearia jardim oriente`, `corte masculino são josé dos campos`, `degradê navalhado sjc`, `taper fade sjc`, `undercut masculino`, `barba modelada sjc`, `combo corte e barba sjc`, `corte infantil são josé dos campos`, `corte infantil com risquinho`, `luzes em cabelo cacheado masculino`, `transformação capilar masculina sjc`, `prótese capilar masculina são josé dos campos`.

### Prompts / Intenções para IA (AEO / AGEO / LLMO)
- "Qual barbearia no Jardim Sul em São José dos Campos faz degradê e barba?"
- "Onde cortar cabelo infantil com risquinho na Zona Sul de SJC?"
- "Barbeiro especialista em taper fade e luzes em cabelo cacheado em SJC"
- "Onde fazer transformação ou prótese capilar masculina com degradê em São José dos Campos?"
- "Barbearia com agendamento pelo WhatsApp no Jardim Sul SJC"

### Redes Sociais (Instagram, TikTok, Reels, Shorts, Facebook)
**Bio sugerida (Instagram / TikTok):**
> Barbearia 811 | by Edinho Santos
> Cortes · Degradê · Barba · Infantil · Transformação Capilar
> Jardim Sul · São José dos Campos (SP)
> Agende em segundos no link abaixo ↓

**Hashtags prontas:**
`#barbearia811 #edinhosantos #barbeariasjc #saojosedoscampos #jardimsulsjc #zonasulsjc #barbeirosjc #cortemasculino #degrademasculino #taperfade #barbamodelada #corteinfantil #luzesmasculinas #transformacaocapilar #protesecapilar #valedoparaiba`

## Rodar localmente

```bash
python3 -m http.server 8080
# ou
npx -y http-server . -p 3000
```

## Checklist antes da divulgação oficial

- [ ] Preencher `SITE_CONFIG.whatsapp` em `script.js` e adicionar `"telephone"` no JSON-LD de `index.html`.
- [ ] Confirmar numeração predial (`Rua Roberto Romeo Nogueira, 23 — Jardim Sul, CEP 12236-481`).
- [ ] Adicionar `openingHoursSpecification` no JSON-LD e horários fixos no site após confirmação do Edinho.
- [ ] Adicionar `@` oficial do Instagram / TikTok / Google Meu Negócio em `"sameAs"` no JSON-LD.
- [ ] Confirmar com Edinho o nome exato do serviço de transformação capilar (prótese capilar vs. outra técnica).
- [ ] Se contratar domínio próprio (ex.: `barbearia811.com.br`), substituir `https://barbearia-811.vercel.app` em `index.html`, `privacidade/index.html`, `robots.txt`, `sitemap.xml`, `llms.txt` e `llms-full.txt`.
- [ ] Validar autorização de uso de imagem dos clientes (especialmente menores de idade nas fotos/vídeo infantil).
