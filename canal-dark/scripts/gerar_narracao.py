"""Gera narracao em audio (.mp3) e legenda sincronizada (.srt) via edge-tts.

Uso:
    python scripts/gerar_narracao.py episodios/001-exemplo/audio/narracao_limpa.txt
"""

from __future__ import annotations

import argparse
import shutil
import subprocess
import sys
from pathlib import Path

VOZ_PADRAO = "pt-BR-AntonioNeural"
RATE_PADRAO = "-8%"
PITCH_PADRAO = "-4Hz"


def montar_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(
        description="Converte um roteiro limpo em MP3 + SRT usando edge-tts."
    )
    parser.add_argument("entrada", type=Path, help="Arquivo .txt com o texto limpo")
    parser.add_argument(
        "--voz",
        default=VOZ_PADRAO,
        help=f"Voz neural do Edge TTS (padrao: {VOZ_PADRAO})",
    )
    parser.add_argument(
        "--rate",
        default=RATE_PADRAO,
        help=f"Velocidade da fala (padrao: {RATE_PADRAO})",
    )
    parser.add_argument(
        "--pitch",
        default=PITCH_PADRAO,
        help=f"Tom da voz (padrao: {PITCH_PADRAO})",
    )
    parser.add_argument(
        "--saida-audio",
        type=Path,
        default=None,
        help="Caminho do .mp3 de saida (padrao: mesmo nome da entrada)",
    )
    parser.add_argument(
        "--saida-legenda",
        type=Path,
        default=None,
        help="Caminho do .srt de saida (padrao: mesmo nome da entrada)",
    )
    return parser


def main() -> int:
    args = montar_parser().parse_args()

    if not args.entrada.exists():
        print(f"Erro: arquivo nao encontrado: {args.entrada}", file=sys.stderr)
        return 1

    edge_tts_bin = shutil.which("edge-tts")
    if edge_tts_bin:
        cmd_base = [edge_tts_bin]
    else:
        cmd_base = [sys.executable, "-m", "edge_tts"]

    saida_audio = args.saida_audio or args.entrada.with_suffix(".mp3")
    saida_legenda = args.saida_legenda or args.entrada.with_suffix(".srt")
    saida_audio.parent.mkdir(parents=True, exist_ok=True)
    saida_legenda.parent.mkdir(parents=True, exist_ok=True)

    comando = [
        *cmd_base,
        "--file",
        str(args.entrada),
        "--voice",
        args.voz,
        f"--rate={args.rate}",
        f"--pitch={args.pitch}",
        "--write-media",
        str(saida_audio),
        "--write-subtitles",
        str(saida_legenda),
    ]

    try:
        subprocess.run(comando, check=True)
    except FileNotFoundError:
        print(
            "Erro: 'edge-tts' nao esta instalado. Instale com: python -m pip install edge-tts",
            file=sys.stderr,
        )
        return 1
    except subprocess.CalledProcessError as exc:
        print(
            "Falha ao executar edge-tts. Verifique se o pacote esta instalado "
            "(python -m pip install edge-tts) e se ha conexao com a internet.",
            file=sys.stderr,
        )
        return exc.returncode

    print(f"Audio gerado: {saida_audio}")
    print(f"Legenda gerada: {saida_legenda}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
