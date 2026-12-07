# ProyectoUnidadAdministrativa-devops-
Catálogo de documentos administrativos

## 1. Descripcion del proyecto

Solucion web local para realizar consultas a un catalogo de documentos administrativos, sus categorias, versiones y estados.

El proyecto esta implementado en una arquitectura de dos servicios mediante contenedores Docker, añadiendo practicas de integracion continua, infraestructura como codigo y despliegue controlado.

## 2. Tecnologias utilizadas

- HTML, CSS y JavaScript.
- Nginx Alpine.
- Python 3.12.
- Flask.
- Pytest.
- Docker Desktop.
- Docker Compose.
- Git y GitHub.
- GitHub Actions.

## 3. Arquitectura

La aplicacion esta compuesta por dos servicios:

| Servicio | Tecnologia | Puerto |
|---|---|---|
| Frontend | Nginx Alpine | 8080:80 |
| API | Python Flask | 5000 interno |

El navegador se comunica con el frontend mediante localhost:8080.

Nginx dirige las solicitudes hacia la API mediante el nombre de servicio api y el puerto interno 5000.

Ambos servicios utilizan la red compartida documentos-network.

La API no publica directamente su puerto hacia el equipo anfitrion.

## 4. Requisitos previos

- Git instalado.
- Docker Desktop instalado y operativo.
- Docker Compose disponible.
- Conexion a Internet para descargar el repositorio y las imagenes base.
- Navegador web.
- Visual Studio Code (opcional).

No se requieren servidores externos ni bases de datos remotas.

## 5. Instalacion

Clonar el repositorio:

```powershell
git clone https://github.com/Hecontra/ProyectoUnidadAdministrativa-devops-.git
```

Ingresar a la carpeta del proyecto:

```powershell
cd ProyectoUnidadAdministrativa-devops-
```

Verificar las herramientas:

```powershell
git --version
docker --version
docker compose version
```

## 6. Configuracion del entorno

Crear el archivo de configuracion local desde la plantilla:

```powershell
Copy-Item .env.example .env
```

La variable APP_VERSION permite identificar la version de la aplicacion.

Validar la configuracion de Docker Compose:

```powershell
docker compose config
```

## 7. Ejecucion de la aplicacion

Construir las imagenes e iniciar los servicios:

```powershell
docker compose up -d --build
```

Comprobar el estado de los contenedores:

```powershell
docker compose ps
```

Ambos servicios deben presentar el estado healthy.

Acceder a la aplicacion desde el navegador:

http://localhost:8080

## 8. Endpoints de la API

| Endpoint | Funcion |
|---|---|
| /health | Verificar el estado y version de la API. |
| /api/documentos | Obtener el catalogo de documentos simulados. |

Acceso mediante el frontend:

- http://localhost:8080/health
- http://localhost:8080/api/documentos

## 9. Pruebas automatizadas

Ejecutar las pruebas de la API mediante Pytest:

```powershell
docker compose run --rm --no-deps api python -m pytest -v tests/
```

Las pruebas verifican:

- Estado del servicio API.
- Disponibilidad del endpoint de documentos.
- Cantidad de documentos.
- Estructura de los datos.
- Categorias del catalogo.

Resultado esperado: 5 pruebas satisfactorias.

## 10. Verificacion de la comunicacion interna

Comprobar el estado de la API desde el contenedor frontend:

```powershell
docker compose exec frontend wget -qO- http://api:5000/health
```

Consultar el catalogo desde el contenedor frontend:

```powershell
docker compose exec frontend wget -qO- http://api:5000/api/documentos
```

Estas comprobaciones permiten verificar la comunicacion mediante la red interna de Docker Compose.

## 11. Integracion continua

El proyecto incorpora un pipeline de GitHub Actions ubicado en:

.github/workflows/ci-pipeline.yml

El workflow se activa mediante los eventos push y pull_request asociados a la rama main.

Etapas del pipeline:

1. Checkout del repositorio.
2. Verificacion de Docker.
3. Configuracion del entorno.
4. Validacion de Docker Compose.
5. Construccion del frontend y la API.
6. Ejecucion de pruebas automatizadas.
7. Despliegue simulado.

El despliegue simulado muestra el procedimiento de ejecucion local sin publicar servicios en servidores externos.

## 12. Medidas de seguridad

- Uso de .env.example con valores de ejemplo.
- Exclusion del archivo .env mediante .gitignore.
- Utilizacion de datos simulados.
- Puerto de la API sin publicacion hacia el anfitrion.
- Acceso al frontend limitado al computador local.
- Configuracion de Nginx montada en modo de solo lectura.
- Permisos de lectura del contenido del repositorio en el workflow.

No se utilizan credenciales reales ni informacion administrativa sensible.

## 13. Revision de logs

Consultar los registros del frontend:

```powershell
docker compose logs --tail 30 frontend
```

Consultar los registros de la API:

```powershell
docker compose logs --tail 30 api
```

## 14. Detencion del entorno

Detener y eliminar los contenedores y la red del proyecto:

```powershell
docker compose down
```

Verificar que los servicios ya no se encuentren en ejecucion:

```powershell
docker compose ps
```

## 15. Resultados obtenidos

- Construccion satisfactoria de ambas imagenes Docker.
- Validacion correcta de Docker Compose.
- Cinco pruebas automatizadas satisfactorias.
- Deteccion y correccion de una falla controlada mediante GitHub Actions.
- Integracion satisfactoria de los cambios en la rama main.
- Despliegue local de ambos servicios con estado healthy.
- Visualizacion de seis documentos distribuidos en tres categorias.
- Comunicacion interna satisfactoria entre los servicios.
- Detencion ordenada del entorno.

## 16. Repositorio

https://github.com/Hecontra/ProyectoUnidadAdministrativa-devops-

## 17. Contexto academico

