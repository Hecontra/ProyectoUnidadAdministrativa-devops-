
import json
import os
from pathlib import Path

from flask import Flask, jsonify

app = Flask(__name__)

app.json.ensure_ascii = False

BASE_DIR = Path(__file__).resolve().parent
ARCHIVO_DOCUMENTOS = BASE_DIR / "documentos.json"

APP_VERSION = os.getenv("APP_VERSION", "1.0.0")


@app.route("/health", methods=["GET"])
def health():
    return jsonify({
        "status": "ok",
        "service": "api",
        "version": APP_VERSION
    }), 200


@app.route("/api/documentos", methods=["GET"])
def obtener_documentos():
    try:
        with open(
            ARCHIVO_DOCUMENTOS,
            "r",
            encoding="utf-8"
        ) as archivo:
            documentos = json.load(archivo)

        return jsonify(documentos), 200

    except (OSError, json.JSONDecodeError):
        app.logger.exception(
            "Error al cargar el catálogo de documentos"
        )

        return jsonify({
            "error": "No fue posible cargar los documentos"
        }), 500


if __name__ == "__main__":
    app.run(
        host="0.0.0.0",
        port=5000,
        debug=False
    )
