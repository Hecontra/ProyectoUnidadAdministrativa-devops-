
import pytest

from src.app import app


@pytest.fixture
def cliente():
    app.config["TESTING"] = True

    with app.test_client() as cliente:
        yield cliente


def test_health(cliente):
    respuesta = cliente.get("/health")

    assert respuesta.status_code == 200

    datos = respuesta.get_json()

    assert datos["status"] == "ok"
    assert datos["service"] == "api"
    assert "version" in datos


def test_endpoint_documentos(cliente):
    respuesta = cliente.get("/api/documentos")

    assert respuesta.status_code == 200
    assert respuesta.is_json

    documentos = respuesta.get_json()

    assert isinstance(documentos, list)


def test_cantidad_documentos(cliente):
    respuesta = cliente.get("/api/documentos")

    assert respuesta.status_code == 200

    documentos = respuesta.get_json()

    assert len(documentos) == 7


def test_estructura_documentos(cliente):
    respuesta = cliente.get("/api/documentos")

    assert respuesta.status_code == 200

    documentos = respuesta.get_json()

    campos_requeridos = {
        "id",
        "nombre",
        "categoria",
        "version",
        "estado"
    }

    for documento in documentos:
        assert campos_requeridos.issubset(documento.keys())


def test_categorias_documentos(cliente):
    respuesta = cliente.get("/api/documentos")

    assert respuesta.status_code == 200

    documentos = respuesta.get_json()

    categorias = {
        documento["categoria"]
        for documento in documentos
    }

    categorias_esperadas = {
        "Manuales",
        "Procedimientos",
        "Políticas"
    }

    assert categorias == categorias_esperadas
