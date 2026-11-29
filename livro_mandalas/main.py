import os
import sys

if hasattr(sys.stdout, 'reconfigure'):
    sys.stdout.reconfigure(encoding='utf-8', errors='replace')
from generator import generate_all_mandalas
from builder_pdf import create_coloring_book_pdf

def main():
    print("=" * 60)
    print("  GERADOR AUTOMÁTICO DE LIVROS DE COLORIR (GRATUITO)")
    print("  Tema: Mandalas Florais & Geometria Sagrada")
    print("  Motor de Linha: FLUX (Pollinations AI) + Binarização 300 DPI")
    print("=" * 60)
    
    # 1. Gerar e tratar as imagens
    print("\n[FASE 1] Gerando ilustrações com coerência de traço...")
    mandalas = generate_all_mandalas(output_dir="livro_mandalas/assets")
    
    if not mandalas:
        print("Erro: Nenhuma mandala pôde ser processada.")
        sys.exit(1)
        
    # 2. Compilar PDF profissional
    print("\n[FASE 2] Compilando PDF profissional (Páginas de colorir + Versos em branco)...")
    pdf_name = "Livro_Mandalas_Florais_Geometricas.pdf"
    output_path = os.path.join("livro_mandalas", pdf_name)
    create_coloring_book_pdf(mandalas, output_pdf_path=output_path)
    
    print("\n" + "=" * 60)
    print("  PROCESSO CONCLUÍDO COM SUCESSO!")
    print(f"  Arquivo final gerado: {output_path}")
    print("=" * 60)

if __name__ == "__main__":
    main()
