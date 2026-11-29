import urllib.parse
import urllib.request
import urllib.error
import time
import os
import sys
import re
from PIL import Image, ImageOps, ImageFilter

if hasattr(sys.stdout, 'reconfigure'):
    sys.stdout.reconfigure(encoding='utf-8', errors='replace')

STYLE_BASE = (
    "coloring book page, intricate symmetrical floral geometric mandala, "
    "sacred geometry, crisp black vector outlines, pure solid white background, "
    "zero shading, no grayscale, no grey fills, no gradients, high contrast 2D line art, "
    "relaxation coloring page for adults"
)

MANDALA_PAGES = [
    {
        "id": "mandala_01_lotus",
        "title": "Lótus Sagrada",
        "subtitle": "Geometria Sagrada dos Círculos e Pétalas de Lótus",
        "prompt": f"sacred blooming lotus flower mandala, concentric geometric circles, delicate sacred geometry, {STYLE_BASE}",
        "seed": 101
    },
    {
        "id": "mandala_02_dahlia",
        "title": "Dália Fractal",
        "subtitle": "Padrões Fractais e Estrelas Florais em Harmonia",
        "prompt": f"geometric dahlia flower mandala, fractal pointed petals radiating outwards, star polygon geometry, intricate floral filigree, {STYLE_BASE}",
        "seed": 202
    },
    {
        "id": "mandala_03_sunflower",
        "title": "Espiral Dourada Floral",
        "subtitle": "Espiral de Fibonacci e Flores do Sol",
        "prompt": f"sunflower botanical mandala, fibonacci spiral center, geometric sunflower seed patterns, radiating sunburst petals, {STYLE_BASE}",
        "seed": 303
    },
    {
        "id": "mandala_04_rosette",
        "title": "Rosácea Cósmica",
        "subtitle": "Inspiração em Vitrais Góticos e Geometria Estelar",
        "prompt": f"gothic cathedral floral rose window mandala, intricate circular symmetry, geometric quatrefoil flower arches, floral lace, {STYLE_BASE}",
        "seed": 404
    },
    {
        "id": "mandala_05_zen",
        "title": "Harmonia Zen",
        "subtitle": "Equilíbrio de Orquídeas e Formas Geométricas Puras",
        "prompt": f"zen orchid flower mandala, organic floral petals integrated with sacred geometric hexagons and triangles, pure harmony, {STYLE_BASE}",
        "seed": 505
    }
]

def clean_and_enhance_line_art(input_path: str, output_path: str, target_size=(2048, 2048), threshold=195):
    """
    Carrega a imagem, redimensiona em alta resolução e aplica binarização
    para garantir 100% preto e branco absoluto (sem borrões cinzas).
    """
    with Image.open(input_path) as img:
        # Converter para tons de cinza
        gray = img.convert("L")
        
        # Upscale com interpolação Lanczos para nitidez
        high_res = gray.resize(target_size, Image.Resampling.LANCZOS)
        
        # Binarização (Threshold)
        # Qualquer pixel < threshold vira 0 (preto absoluto), >= threshold vira 255 (branco puro)
        table = [0 if i < threshold else 255 for i in range(256)]
        binary = high_res.point(table, "1")
        
        # Converter de volta para RGB para total compatibilidade com PDF / ReportLab
        clean_rgb = binary.convert("RGB")
        clean_rgb.save(output_path, "PNG", dpi=(300, 300))
        return output_path

def download_mandala(prompt: str, seed: int, raw_dest: str, max_retries=6) -> bool:
    """
    Gera a imagem gratuitamente via Pollinations com modelo FLUX.
    Respeita automaticamente o cooldown gratuito de requisições.
    """
    encoded_prompt = urllib.parse.quote(prompt)
    url = f"https://image.pollinations.ai/prompt/{encoded_prompt}?model=flux&width=1024&height=1024&seed={seed}&nologo=true"
    
    headers = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"}
    req = urllib.request.Request(url, headers=headers)
    
    for attempt in range(1, max_retries + 1):
        try:
            print(f"  [Tentativa {attempt}/{max_retries}] Conectando ao motor FLUX (seed {seed})...")
            with urllib.request.urlopen(req, timeout=75) as response:
                content = response.read()
                if len(content) > 10000:
                    with open(raw_dest, "wb") as f:
                        f.write(content)
                    return True
                else:
                    print("  Aviso: Conteudo incompleto, aguardando...")
                    time.sleep(5)
        except urllib.error.HTTPError as e:
            if e.code == 402:
                body = e.read().decode('utf-8', errors='ignore')
                wait_sec = 46
                match = re.search(r'Retry after (\d+)s', body)
                if match:
                    wait_sec = int(match.group(1)) + 2
                print(f"  [Info] Cooldown gratuito ativo. Aguardando {wait_sec}s para liberar a proxima geracao...")
                time.sleep(wait_sec)
            else:
                print(f"  Erro HTTP {e.code}: {e.reason}. Aguardando 5s...")
                time.sleep(5)
        except Exception as e:
            print(f"  Erro de rede: {e}. Aguardando 5s...")
            time.sleep(5)
            
    return False

def generate_all_mandalas(output_dir="livro_mandalas/assets"):
    """
    Gera e processa todas as mandalas da coleção.
    """
    os.makedirs(output_dir, exist_ok=True)
    results = []
    
    for item in MANDALA_PAGES:
        raw_path = os.path.join(output_dir, f"{item['id']}_raw.jpg")
        clean_path = os.path.join(output_dir, f"{item['id']}_clean.png")
        
        print(f"\n--- Processando: {item['title']} ---")
        
        # Se a limpa já existir, reaproveita
        if os.path.exists(clean_path):
            print(f"  -> Imagem ja processada encontrada em {clean_path}. Pulando.")
            results.append({**item, "image_path": clean_path})
            continue
            
        success = download_mandala(item["prompt"], item["seed"], raw_path)
        if success:
            print(f"  -> Tratando traco e binarizando em alta resolucao (300 DPI, 2048x2048)...")
            clean_and_enhance_line_art(raw_path, clean_path)
            results.append({**item, "image_path": clean_path})
            print(f"  [OK] Concluido: {clean_path}")
        else:
            print(f"  [ERRO] Falha ao gerar {item['title']}")
            
    return results

if __name__ == "__main__":
    generate_all_mandalas()
