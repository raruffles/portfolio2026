import os
import sys
import shutil
from gradio_client import Client
from PIL import Image

if hasattr(sys.stdout, 'reconfigure'):
    sys.stdout.reconfigure(encoding='utf-8', errors='replace')

# Pasta solicitada pelo usuário (mantendo na mesma pasta)
OUTPUT_DIR = "mandalas_finais"
os.makedirs(OUTPUT_DIR, exist_ok=True)

# Prompt rigorosamente calibrado para ESTILO LIVRO DE COLORIR REAL
PROMPT_STYLE = (
    "coloring book page of a symmetrical floral geometric mandala, "
    "bold clean black contour lines, thick vector outlines, "
    "large blank white enclosed areas to color in, "
    "pure solid white background, 2d vector lineart, "
    "children and adult coloring book style, "
    "no shading, no gradients, zero gray, no 3d, no shadows, no texture"
)

MANDALAS = [
    {
        "id": "mandala_01_floral_geometrica",
        "nome": "Mandala Floral Sagrada",
        "prompt": f"blooming lotus mandala with concentric petals, sacred geometric circles, {PROMPT_STYLE}",
        "seed": 101
    },
    {
        "id": "mandala_02_lotus_zen",
        "nome": "Mandala Lótus Zen",
        "prompt": f"harmonious zen floral mandala, radial symmetry, elegant petals with diamond geometry, {PROMPT_STYLE}",
        "seed": 202
    },
    {
        "id": "mandala_03_fractal_estrela",
        "nome": "Mandala Estrela Geométrica",
        "prompt": f"geometric star mandala with layered flower petals, sharp clean symmetry, {PROMPT_STYLE}",
        "seed": 303
    }
]

def main():
    print("=" * 60)
    print("  GERADOR DE MANDALAS — ESTILO LIVRO DE COLORIR REAL")
    print("  Conexão: Hugging Face (FLUX.1-schnell Oficial)")
    print(f"  Diretório de saída: {OUTPUT_DIR}/")
    print("=" * 60)

    print("\nConectando à API do Hugging Face (black-forest-labs/FLUX.1-schnell)...")
    client = Client("black-forest-labs/FLUX.1-schnell")
    print("Conexão estabelecida com sucesso!\n")

    for i, item in enumerate(MANDALAS, 1):
        final_png = os.path.join(OUTPUT_DIR, f"{item['id']}.png")
        print(f"[{i}/{len(MANDALAS)}] Gerando: {item['nome']} (seed {item['seed']})...")

        try:
            result, seed_used = client.predict(
                prompt=item["prompt"],
                seed=item["seed"],
                randomize_seed=False,
                width=1024,
                height=1024,
                num_inference_steps=4,
                api_name="/infer"
            )

            temp_path = result["path"] if isinstance(result, dict) else result
            
            # Converter de WEBP para PNG e salvar na pasta final
            with Image.open(temp_path) as img:
                img.save(final_png, "PNG")

            print(f"  [OK] Imagem salva em: {final_png} (1024x1024 px)")
        except Exception as e:
            print(f"  [ERRO] Falha ao gerar {item['nome']}: {e}")

    print("\n" + "=" * 60)
    print(f"  CONCLUÍDO! Todas as imagens de colorir estão em: {OUTPUT_DIR}/")
    print("=" * 60)

if __name__ == "__main__":
    main()
