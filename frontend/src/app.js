
const API_DOCUMENTOS = "/api/documentos";
const API_HEALTH = "/health";

let documentos = [];

const estadoAPI = document.getElementById("estado-api");
const estadoServicio = document.getElementById("estado-servicio");
const totalDocumentos = document.getElementById("total-documentos");
const totalCategorias = document.getElementById("total-categorias");
const tablaDocumentos = document.getElementById("tabla-documentos");
const filtroCategoria = document.getElementById("filtro-categoria");
const buscarDocumento = document.getElementById("buscar-documento");
const mensajeCatalogo = document.getElementById("mensaje-catalogo");
const cantidadResultados = document.getElementById("cantidad-resultados");
const botonActualizar = document.getElementById("actualizar-catalogo");

async function obtenerJSON(url) {
    const respuesta = await fetch(url, {
        cache: "no-store",
        headers: {
            "Accept": "application/json"
        }
    });

    if (!respuesta.ok) {
        throw new Error(`Error HTTP ${respuesta.status}`);
    }

    return respuesta.json();
}

async function verificarEstadoAPI() {
    estadoAPI.textContent = "Verificando servicio...";
    estadoAPI.className = "estado-api";

    estadoServicio.textContent = "Verificando";
    estadoServicio.className = "indicador";

    try {
        const datos = await obtenerJSON(API_HEALTH);

        if (datos.status !== "ok") {
            throw new Error("Estado del servicio no disponible");
        }

        estadoAPI.textContent = "API operativa";
        estadoAPI.className = "estado-api operativo";

        estadoServicio.textContent = "Operativo";
        estadoServicio.className = "indicador operativo";

        console.log("Estado de la API:", datos);

    } catch (error) {
        estadoAPI.textContent = "API no disponible";
        estadoAPI.className = "estado-api error";

        estadoServicio.textContent = "No disponible";
        estadoServicio.className = "indicador error";

        console.error("Error al verificar la API:", error);
    }
}

async function cargarDocumentos() {
    mensajeCatalogo.hidden = false;
    mensajeCatalogo.className = "mensaje";
    mensajeCatalogo.textContent = "Cargando documentos...";

    try {
        const datos = await obtenerJSON(API_DOCUMENTOS);

        if (!Array.isArray(datos)) {
            throw new Error("Formato de datos incorrecto");
        }

        documentos = datos;

        cargarCategorias();
        actualizarIndicadores();
        filtrarDocumentos();

        console.log("Documentos obtenidos desde la API:", documentos);

        mensajeCatalogo.hidden = true;

    } catch (error) {
        documentos = [];

        cargarCategorias();

        totalDocumentos.textContent = "--";
        totalCategorias.textContent = "--";

        tablaDocumentos.replaceChildren();

        cantidadResultados.textContent =
            "No se pudo obtener información del catálogo.";

        mensajeCatalogo.className = "mensaje error";
        mensajeCatalogo.textContent =
            "No fue posible obtener los documentos desde la API.";

        console.error("Error al cargar los documentos:", error);
    }
}

function cargarCategorias() {
    const categoriaAnterior = filtroCategoria.value;

    const categorias = [
        ...new Set(
            documentos.map(documento => documento.categoria)
        )
    ].sort((a, b) => a.localeCompare(b, "es"));

    filtroCategoria.replaceChildren();

    const opcionInicial = document.createElement("option");
    opcionInicial.value = "";
    opcionInicial.textContent = "Todas las categorías";

    filtroCategoria.appendChild(opcionInicial);

    categorias.forEach(categoria => {
        const opcion = document.createElement("option");

        opcion.value = categoria;
        opcion.textContent = categoria;

        filtroCategoria.appendChild(opcion);
    });

    if (categorias.includes(categoriaAnterior)) {
        filtroCategoria.value = categoriaAnterior;
    }
}

function actualizarIndicadores() {
    const categorias = new Set(
        documentos.map(documento => documento.categoria)
    );

    totalDocumentos.textContent = documentos.length;
    totalCategorias.textContent = categorias.size;
}

function mostrarDocumentos(listaDocumentos) {
    tablaDocumentos.replaceChildren();

    if (listaDocumentos.length === 0) {
        const fila = document.createElement("tr");
        const celda = document.createElement("td");

        celda.colSpan = 5;
        celda.textContent = "No se encontraron documentos.";

        fila.appendChild(celda);
        tablaDocumentos.appendChild(fila);

    } else {
        listaDocumentos.forEach(documento => {
            const fila = document.createElement("tr");

            const campos = [
                documento.id,
                documento.nombre,
                documento.categoria,
                documento.version
            ];

            campos.forEach(valor => {
                const celda = document.createElement("td");

                celda.textContent = valor;

                fila.appendChild(celda);
            });

            const celdaEstado = document.createElement("td");
            const etiquetaEstado = document.createElement("span");

            etiquetaEstado.className = "etiqueta";
            etiquetaEstado.textContent = documento.estado;

            if (documento.estado === "Vigente") {
                etiquetaEstado.classList.add("vigente");
            }

            if (documento.estado === "En revisión") {
                etiquetaEstado.classList.add("revision");
            }

            celdaEstado.appendChild(etiquetaEstado);
            fila.appendChild(celdaEstado);

            tablaDocumentos.appendChild(fila);
        });
    }

    cantidadResultados.textContent =
        `Mostrando ${listaDocumentos.length} de ${documentos.length} documentos.`;
}

function normalizarTexto(texto) {
    return String(texto)
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();
}

function filtrarDocumentos() {
    const textoBusqueda = normalizarTexto(buscarDocumento.value);
    const categoriaSeleccionada = filtroCategoria.value;

    const documentosFiltrados = documentos.filter(documento => {
        const coincideNombre = normalizarTexto(documento.nombre)
            .includes(textoBusqueda);

        const coincideCategoria =
            categoriaSeleccionada === "" ||
            documento.categoria === categoriaSeleccionada;

        return coincideNombre && coincideCategoria;
    });

    mostrarDocumentos(documentosFiltrados);
}

async function actualizarCatalogo() {
    botonActualizar.disabled = true;
    buscarDocumento.disabled = true;
    filtroCategoria.disabled = true;

    try {
        await Promise.all([
            verificarEstadoAPI(),
            cargarDocumentos()
        ]);
    } finally {
        botonActualizar.disabled = false;
        buscarDocumento.disabled = false;
        filtroCategoria.disabled = false;
    }
}

buscarDocumento.addEventListener("input", filtrarDocumentos);

filtroCategoria.addEventListener("change", filtrarDocumentos);

botonActualizar.addEventListener("click", actualizarCatalogo);

actualizarCatalogo();
