import os
from reportlab.lib.pagesizes import letter
from reportlab.lib.units import inch
from reportlab.pdfgen import canvas

def draw_decorative_frame(c, width, height, margin=36):
    """
    Desenha uma moldura geométrica e elegante para livro de colorir.
    """
    c.saveState()
    c.setStrokeColorRGB(0, 0, 0)
    c.setLineWidth(1)
    
    # Borda externa
    c.rect(margin, margin, width - 2 * margin, height - 2 * margin)
    
    # Borda interna sutil
    inner_margin = margin + 4
    c.setLineWidth(0.5)
    c.rect(inner_margin, inner_margin, width - 2 * inner_margin, height - 2 * inner_margin)
    
    # Detalhes nos 4 cantos (pequenos diamantes geométricos)
    corner_size = 6
    corners = [
        (margin, margin),
        (width - margin, margin),
        (margin, height - margin),
        (width - margin, height - margin)
    ]
    for x, y in corners:
        c.circle(x, y, 2, fill=1)
        
    c.restoreState()

def create_coloring_book_pdf(mandala_items, output_pdf_path="Livro_Mandalas_Florais_Geometricas.pdf"):
    """
    Gera o PDF completo formatado nos padrões profissionais (8.5 x 11 pol, 300 DPI ready,
    páginas em branco no verso, página de testes de cores e capa).
    """
    width, height = letter # 612 x 792 pontos
    c = canvas.Canvas(output_pdf_path, pagesize=letter)
    
    # ==========================================
    # 1. PÁGINA 1: CAPA (Pronta para colorir também!)
    # ==========================================
    draw_decorative_frame(c, width, height, margin=40)
    
    c.setFont("Helvetica-Bold", 26)
    c.drawCentredString(width / 2, height - 120, "MANDALAS FLORAIS")
    
    c.setFont("Helvetica", 14)
    c.drawCentredString(width / 2, height - 145, "GEOMETRIA SAGRADA & ARTE BOTÂNICA")
    
    c.setFont("Helvetica-Oblique", 11)
    c.drawCentredString(width / 2, height - 170, "Livro de Colorir para Relaxamento, Foco e Mindfulness")
    
    # Se tiver pelo menos 1 mandala gerada, coloca no centro da capa
    if mandala_items and os.path.exists(mandala_items[0]["image_path"]):
        cover_img = mandala_items[0]["image_path"]
        img_size = 380
        img_x = (width - img_size) / 2
        img_y = (height - img_size) / 2 - 20
        c.drawImage(cover_img, img_x, img_y, width=img_size, height=img_size, mask='auto')
    
    c.setFont("Helvetica", 10)
    c.drawCentredString(width / 2, 70, "Edição Especial de Arte Terapêutica • Linhas Puras Preto & Branco")
    c.showPage()
    
    # Verso da Capa (Em branco)
    c.showPage()
    
    # ==========================================
    # 2. PÁGINA 3: TESTE DE PALETA & GUIA DO COLORISTA
    # ==========================================
    draw_decorative_frame(c, width, height, margin=40)
    
    c.setFont("Helvetica-Bold", 18)
    c.drawCentredString(width / 2, height - 90, "GUIA DO COLORISTA & PALETA DE CORES")
    
    c.setFont("Helvetica", 10)
    c.drawCentredString(width / 2, height - 110, "Antes de iniciar, teste seus lápis, canetas ou marcadores nos campos abaixo:")
    
    # Grade de teste de cores (16 círculos ou retângulos para amostras)
    start_x = 90
    start_y = height - 170
    box_w = 95
    box_h = 42
    gap_x = 20
    gap_y = 20
    
    for row in range(5):
        for col in range(4):
            x = start_x + col * (box_w + gap_x)
            y = start_y - row * (box_h + gap_y)
            
            # Caixa de cor
            c.setLineWidth(0.8)
            c.rect(x, y, box_w, box_h)
            
            # Linha para escrever o nome ou número da cor
            c.setLineWidth(0.4)
            c.line(x + 5, y + 10, x + box_w - 5, y + 10)
            
            c.setFont("Helvetica", 7)
            c.drawString(x + 6, y + 13, "Cor / Código:")
            
    # Dicas de coloração na base da página
    tips_y = 180
    c.setFont("Helvetica-Bold", 12)
    c.drawString(70, tips_y, "Dicas para sua experiência:")
    
    tips = [
        "1. Não há regras: sinta-se livre para usar tons frios, quentes ou contrastes ousados.",
        "2. Comece do centro da mandala para as bordas para manter a simetria visual.",
        "3. Se utilizar marcadores com muita tinta, coloque uma folha avulsa sob a página para total proteção.",
        "4. Respire fundo, coloque uma música calma e aproveite seu momento presente."
    ]
    c.setFont("Helvetica", 9)
    current_y = tips_y - 20
    for tip in tips:
        c.drawString(70, current_y, tip)
        current_y -= 16
        
    c.showPage()
    
    # Verso do Teste de Paleta (Em branco)
    c.showPage()
    
    # ==========================================
    # 3. PÁGINAS DE MANDALAS (Intercaladas com verso branco)
    # ==========================================
    for index, item in enumerate(mandala_items, 1):
        # Página da Mandala
        draw_decorative_frame(c, width, height, margin=40)
        
        # Título da Mandala no topo
        c.setFont("Helvetica-Bold", 14)
        c.drawCentredString(width / 2, height - 75, item["title"].upper())
        
        c.setFont("Helvetica-Oblique", 9)
        c.drawCentredString(width / 2, height - 92, item["subtitle"])
        
        # Imagem da Mandala
        if os.path.exists(item["image_path"]):
            mandala_size = 460
            m_x = (width - mandala_size) / 2
            m_y = (height - mandala_size) / 2 - 20
            c.drawImage(item["image_path"], m_x, m_y, width=mandala_size, height=mandala_size, mask='auto')
            
        # Rodapé da página
        c.setFont("Helvetica", 8)
        c.drawCentredString(width / 2, 55, f"Página {index} • Mandalas Florais Geométricas")
        
        c.showPage()
        
        # Verso em Branco com aviso sutil
        c.setFont("Helvetica-Oblique", 8)
        c.setFillColorRGB(0.5, 0.5, 0.5)
        c.drawCentredString(width / 2, 50, "Página intencionalmente em branco para proteger a próxima ilustração.")
        c.setFillColorRGB(0, 0, 0)
        c.showPage()
        
    # ==========================================
    # 4. PÁGINA FINAL: CONCLUSÃO
    # ==========================================
    draw_decorative_frame(c, width, height, margin=40)
    
    c.setFont("Helvetica-Bold", 20)
    c.drawCentredString(width / 2, height - 200, "PARABÉNS!")
    
    c.setFont("Helvetica", 12)
    c.drawCentredString(width / 2, height - 230, "Você completou esta coleção de Mandalas Florais & Geométricas.")
    
    c.setFont("Helvetica", 10)
    c.drawCentredString(width / 2, height - 270, "Assine e date sua jornada de arte:")
    
    c.line(width / 2 - 120, height - 340, width / 2 + 120, height - 340)
    c.setFont("Helvetica-Oblique", 9)
    c.drawCentredString(width / 2, height - 355, "Assinatura do Artista")
    
    c.line(width / 2 - 60, height - 400, width / 2 + 60, height - 400)
    c.drawCentredString(width / 2, height - 415, "Data de Conclusão")
    
    c.showPage()
    
    c.save()
    print(f"\n[OK] Livro de Colorir em PDF gerado com sucesso em: {output_pdf_path}")
    return output_pdf_path
