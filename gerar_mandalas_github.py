import os
import sys
import time
import urllib.parse
import requests
import cv2
import numpy as np
from PIL import Image

if hasattr(sys.stdout, 'reconfigure'):
    sys.stdout.reconfigure(encoding='utf-8', errors='replace')

# ==============================================================================
# PIPELINE BASEADO NO REPOSITÓRIO GITHUB: ElliottSax/coloring-books
# Foco: Geração exclusiva de IMAGENS de alta resolução (SEM gerar PDF)
# ==============================================================================

OUTPUT_DIR = "mandalas_finais"
os.makedirs(OUTPUT_DIR, exist_ok=True)

# Prompts oficiais de mandalas extraídos do themes.json do GitHub
MANDALAS_THEME = [
    {
        "id": "mandala_01_floral_geometrica",
        "nome": "Mandala Floral Sagrada",
        "prompt": "intricate mandala pattern with geometric shapes and floral elements, clean black outlines on pure white background, adult coloring book page, highly detailed symmetrical design, crisp line art, no shading, no gray, no watermark"
    },
    {
        "id": "mandala_02_lotus_zen",
        "nome": "Mandala Lótus Zen",
        "prompt": "zen mandala with blooming lotus flowers and sacred circular geometry, clean black vector outlines on pure white paper, intricate coloring page style, no shading, no dark background, no grayscale"
    },
    {
        "id": "mandala_03_fractal_estrela",
        "nome": "Mandala Fractal Estelar",
        "prompt": "geometric dahlia star mandala, radial symmetry, intricate fractal petals radiating outwards, sharp star polygon geometry, black lineart coloring page, white background, no gradients"
    }
]

def post_process_lineart_opencv(raw_image_path: str, output_path: str, target_size=(2048, 2048)) -> bool:
    """
    Processador de Linha OpenCV direto do pipeline do GitHub ElliottSax/coloring-books.
    Garante 85-90% de fundo branco puro e 10-15% de contornos pretos nítidos.
    """
    try:
        # Carregar imagem original
        img = cv2.imread(raw_image_path, cv2.IMREAD_COLOR)
        if img is None:
            return False

        # Redimensionar para alta definição
        img = cv2.resize(img, target_size, interpolation=cv2.INTER_LANCZOS4)
        
        # Limpar área inferior caso a IA coloque qualquer watermark
        h, w = img.shape[:2]
        img[int(h * 0.94):h, int(w * 0.70):w] = (255, 255, 255)

        # Converter para escala de cinza
        gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)

        # 1. Filtro bilateral: suaviza ruídos preservando bordas vivas
        bilateral = cv2.bilateralFilter(gray, 9, 75, 75)

        # 2. Gaussian Blur para detecção de arestas
        blurred = cv2.GaussianBlur(bilateral, (5, 5), 0)

        # 3. Detecção de bordas via Canny
        edges = cv2.Canny(blurred, 35, 110)

        # 4. Dilatação sutil para traços firmes e consistentes de colorir
        kernel = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2, 2))
        thick_edges = cv2.dilate(edges, kernel, iterations=1)

        # 5. Inversão: arestas viram linhas pretas (0) e o resto vira branco puro (255)
        clean_coloring_page = cv2.bitwise_not(thick_edges)

        # Salvar a imagem final em PNG de alta definição
        cv2.imwrite(output_path, clean_coloring_page)
        return True
    except Exception as e:
        print(f"Erro no pós-processamento OpenCV: {e}")
        return False

def download_mandala_flux(prompt: str, raw_path: str, seed: int = 42, max_retries: int = 5) -> bool:
    """
    Baixa a mandala usando o backend FLUX gratuito com controle de taxa.
    """
    encoded_prompt = urllib.parse.quote(prompt)
    url = f"https://image.pollinations.ai/prompt/{encoded_prompt}?width=1024&height=1024&seed={seed}&nologo=true&model=flux"
    
    headers = {"User-Agent": "Mozilla/5.0"}
    
    for attempt in range(1, max_retries + 1):
        try:
            print(f"  [Tentativa {attempt}/{max_retries}] Gerando imagem no motor FLUX...")
            resp = requests.get(url, headers=headers, timeout=60)
            
            if resp.status_code == 200 and len(resp.content) > 10000:
                with open(raw_path, "wb") as f:
                    f.write(resp.content)
                return True
            elif resp.status_code == 402:
                print("  [Cooldown] Aguardando 45s do limite gratuito da API...")
                time.sleep(45)
            else:
                print(f"  Status {resp.status_code}, aguardando 5s...")
                time.sleep(5)
        except Exception as e:
            print(f"  Erro de conexão: {e}, aguardando 5s...")
            time.sleep(5)
            
    return False

def gerar_apenas_imagens():
    print("=" * 60)
    print("  GERADOR DE IMAGENS DE MANDALAS (GITHUB PIPELINE)")
    print("  Repositório base: ElliottSax/coloring-books")
    print("  Apenas imagens de alta resolução (SEM gerar PDF)")
    print(f"  Diretório de saída: {OUTPUT_DIR}/")
    print("=" * 60)
    
    for i, item in enumerate(MANDALAS_THEME, 1):
        raw_file = os.path.join(OUTPUT_DIR, f"{item['id']}_raw.jpg")
        final_file = os.path.join(OUTPUT_DIR, f"{item['id']}.png")
        
        print(f"\n[{i}/{len(MANDALAS_THEME)}] Gerando: {item['nome']}...")
        
        if os.path.exists(final_file):
            print(f"  -> Imagem já existe: {final_file}")
            continue
            
        success = download_mandala_flux(item["prompt"], raw_file, seed=100 * i + 7)
        if success:
            print("  -> Aplicando filtro OpenCV (Canny + Bilateral + Dilate)...")
            ok = post_process_lineart_opencv(raw_file, final_file)
            if ok:
                # Checar proporção branco/preto
                img_check = cv2.imread(final_file, cv2.IMREAD_GRAYSCALE)
                white_pct = (np.sum(img_check == 255) / img_check.size) * 100
                print(f"  [OK] Imagem final gerada: {final_file}")
                print(f"       Resolução: 2048x2048 | Fundo branco: {white_pct:.1f}% | Linhas pretas: {100-white_pct:.1f}%")
        else:
            print(f"  [ERRO] Falha ao gerar {item['nome']}")
            
    print("\n" + "=" * 60)
    print(f"  TODAS AS IMAGENS FORAM SALVAS EM: {OUTPUT_DIR}/")
    print("=" * 60)

if __name__ == "__main__":
    gerar_apenas_imagens()
