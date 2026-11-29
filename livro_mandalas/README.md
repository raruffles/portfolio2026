# Gerador Automatizado de Livros de Colorir (100% Gratuito)

Este gerador cria **livros de colorir completos em PDF**, prontos para impressão ou venda (Amazon KDP, Etsy, uso pessoal), sem custos de API e com alta consistência visual de traço.

---

## Como Funciona o Pipeline

```mermaid
flowchart LR
    A["Prompt Temático + DNA de Traço"] --> B["Motor FLUX (Pollinations AI)"]
    B --> C["Upscale 2048x2048 (Lanczos)"]
    C --> D["Filtro de Binarização (Pillow)"]
    D --> E["PDF Compiler (ReportLab)"]
    E --> F["Livro Pronto em PDF (8.5 x 11 pol)"]
```

1. **Geração Gratuita via IA (FLUX):** Gera ilustrações com simetria e estética baseadas no motor FLUX sem custo.
2. **Pós-processamento e Binarização (Pillow):**
   * Redimensiona para **2048 x 2048 px (300 DPI)**.
   * Converte para preto e branco puro (`#000000` e `#FFFFFF`), eliminando tons de cinza ou borrões.
3. **Compilação do Livro (ReportLab):**
   * **Padrão 8.5" x 11"** (o formato mais popular da Amazon KDP).
   * **Capa decorativa** pronta para colorir.
   * **Página de Teste de Cores (Swatch Grid)** para testar canetinhas e lápis.
   * **Páginas com verso intencionalmente em branco** para proteger as folhas contra vazamento de tinta de marcadores.
   * **Molduras geométricas delicadas** em cada página.

---

## Como Executar

Abra o terminal na pasta do projeto e rode:

```bash
python livro_mandalas/main.py
```

O PDF final será salvo automaticamente em:
`livro_mandalas/Livro_Mandalas_Florais_Geometricas.pdf`

---

## Como Criar Livros com Outros Temas

Para criar livros sobre qualquer outro assunto (ex: dinossauros, animais fofos, carros, personagens):

1. Abra o arquivo `livro_mandalas/generator.py`.
2. Altere o `STYLE_BASE` com o estilo de traço desejado (ex: traços bem grossos para crianças pequenas).
3. Atualize a lista `MANDALA_PAGES` com as novas ideias de páginas.
4. Execute `python livro_mandalas/main.py`.
