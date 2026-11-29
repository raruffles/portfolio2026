# Clone Adaptado: Dr. Ricardo Andrade — Cirurgia Plástica

Adaptação completa do site de alta conversão da Clinique 7 para o **Dr. Ricardo Andrade** (Cirurgião Plástico em Campinas-SP • CRM-SP 66.351 • RQE 14.201), preservando 100% da estrutura visual e refinando tipografia, performance, responsividade e traduções.

---

## 🛠️ Correções Executadas e Validadas

### 1. Hero Section (`#rec630419934`)
- **Quebra de linha corrigida**: "a arte da" agora fica perfeitamente em uma única linha contínua, sem quebrar após "a arte".
- **Corte de texto corrigido**: "Natural" agora é exibido por completo com margem confortável à direita (anteriormente cortado em "Natura").
- **Identidade visual oficial**: O logotipo giratório da Clinique 7 foi substituído pelo logotipo oficial vetorizado do Dr. Ricardo Andrade na barra de navegação e cabeçalho.
- **Botão "SP" avulso**: Removido elemento de idioma/cidade desconectado da navegação.

### 2. Seção Nossa Missão (`#rec630428990`)
- **Fim do texto cortado**: Aumentada a altura do artboard para `940px` (desktop) e `700px` (mobile), garantindo que a frase final seja lida por completo:  
  *“...em atingir um nível elevado em excelência no atendimento e resultado cirúrgico.”*

### 3. Apresentação do Doutor (`#rec630435465`)
- **Colisão de textos resolvida**: Eliminada a sobreposição de camadas que acumulava "CRM-SP 66351 • RQE 14201" sobre "Cirurgião Plástico formado pela Unicamp".
- **Composição Desktop**: Retrato oficial do Dr. Ricardo à direita, imagem de detalhe cirúrgico à esquerda, tipografia balanceada e botão *"Conheça o Dr. Ricardo"*.
- **Composição Mobile**: Foto em destaque no topo, textos centralizados e sem nenhum conflito de sobreposição.

### 4. Seção de Formulário / Agendamento (`#rec630539366`)
- **Tipografia do Título**: "Cuidamos da sua" e "Autoestima" (Cormorant Garamond Itálico) empilhados com espaçamento perfeito, sem sobreposição de caracteres.
- **Tradução 100% PT-BR**: Todos os campos (Full name → Nome completo, Phone number → Telefone / WhatsApp com DDD, Email address → Seu melhor e-mail).
- **Opções Reais de Procedimentos**: Prótese de Mama R24R, Rinoplastia Estruturada, Blefaroplastia / Facial, Mastopexia / Mamoplastia, Contorno Corporal / Mini Lipo a Laser.
- **Conformidade LGPD**: Checkbox de consentimento com termo em português.
- **Disposição Mobile Corrigida**: A foto da entrada da clínica (`Rua Dr. Barbosa de Andrade, 485`) foi posicionada no topo com bordas arredondadas e o formulário renderizado abaixo dentro de um card limpo, sem conflito de profundidade.

### 5. Performance e Animações Fluídas (60 FPS)
- **Eliminação de travamento do scroll**: Removido o loop pesado não otimizado (`revealSpans()`) que chamava `getBoundingClientRect()` em milhares de spans na página.
- **Renderização instantânea**: Forçado `opacity: 1 !important; visibility: visible !important; transform: none !important;` para evitar que elementos fiquem invisíveis aguardando gatilhos de rolagem lentos do Tilda.

### 6. Botão Flutuante do WhatsApp
- Adicionado botão verde com gradiente oficial do WhatsApp, ícone SVG, pulso animado contínuo e badge *"Fale no WhatsApp"*.
- Link direto para o WhatsApp oficial da clínica: `+55 (19) 98928-0809` com mensagem personalizada de agendamento.

### 7. Humanização Integral dos Textos (Skill Humanizer & Humanizer-PT-BR)
- **Eliminação de clichês e padrões de IA**: Removidas fórmulas como *"não apenas X, mas também Y"*, *"equilíbrio perfeito entre arte e ciência"*, gerúndios vazios e termos promocionais artificiais.
- **Voz autêntica e médica**: Textos reformulados para transmitir a autoridade serena, ética e acolhedora de um cirurgião plástico com mais de 30 anos de formado pela Unicamp.
- **Jornada do Paciente (Passos 1 a 7)**: Cada etapa cirúrgica foi escrita com precisão humana (1. Primeira Consulta, 2. Avaliação Anatômica, 3. Planejamento Cirúrgico, 4. Preparo Pré-operatório, 5. O Dia da Cirurgia, 6. Recuperação Imediata, 7. Pós-operatório & Acompanhamento).
- **Tradução completa de CTAs**: Substituído o link em vetor inglês *"LEARN MORE"* por *"CONHEÇA O DOUTOR &rarr;"*.

---

## 📸 Evidências Visuais Capturadas

As capturas de tela validadas encontram-se salvas em `clones/dr-ricardo/screenshots/`:
- `desktop-hero-verified.png`: Hero desktop corrigido com logo, tipografia e espaçamento perfeito.
- `desktop-mission-verified.png`: Seção de missão sem corte no rodapé do texto.
- `desktop-doctor-verified.png`: Apresentação do médico sem sobreposições.
- `desktop-form-verified.png`: Formulário em português com títulos e foto harmonizados.
- `mobile-hero-verified.png`: Versão mobile do Hero sem corte lateral.
- `mobile-doctor-verified.png`: Versão mobile do médico com foto e dados alinhados.
- `mobile-form-verified.png`: Versão mobile do formulário com foto no topo e campos abaixo.
- `mobile-form-bottom-verified.png`: Opções de procedimentos e botão de envio no mobile.

---

## 🚀 Como Executar Localmente

```bash
# Iniciar o servidor local (caso não esteja rodando):
npx -y http-server . -p 3000 -c-1

# Acessar a página no navegador:
http://localhost:3000/clones/dr-ricardo/index.html
```
