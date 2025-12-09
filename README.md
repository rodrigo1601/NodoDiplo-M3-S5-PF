# Sistema de Gestión de Países

Aplicación web para visualizar y gestionar información de países de América que hablan español, usando datos de la API REST Countries.

## Objetivo

Crear una aplicación web donde se puedan ver, agregar, editar y eliminar países. Los datos se cargan automáticamente desde una API externa y se guardan en una base de datos MongoDB.

## Tecnologías usadas

**Backend:**
- Node.js con Express
- MongoDB para la base de datos
- Mongoose para trabajar con MongoDB desde JavaScript

**Frontend:**
- EJS para las vistas HTML
- CSS para los estilos
- JavaScript para la interacción
- SweetAlert2 para las alertas con mejor aspecto

**Otras herramientas:**
- express-ejs-layouts (para no repetir código HTML en cada vista)
- express-validator (para validar los datos que llegan al servidor)

## Cómo instalar y ejecutar

### 1. Clonar el proyecto
```bash
git clone https://github.com/rodrigo1601/NodoDiplo-M3-S5-PF.git
cd paises
```

### 2. Instalar las dependencias
```bash
npm install
```

### 3. Ejecutar la aplicación
```bash
node app.mjs
```

### 4. Abrir en el navegador
```
http://localhost:3000/api
```

### 5. Cargar los países desde la API
Desde la interfaz web INDEX (o con Postman):
```
POST http://localhost:3000/api/api-insert
```

Esto descarga todos los países de América que tienen español como idioma y los guarda en la base de datos.

## Estructura del proyecto

```
paises/
│
├── config/
│   └── dbConfig.mjs              (conexión a MongoDB)
│
├── controllers/
│   └── paisesController.mjs      (maneja las peticiones HTTP)
│
├── models/
│   └── Pais.mjs                  (estructura de cómo se guarda un país)
│
├── public/
│   ├── css/                      (hojas de estilo para mejorar el aspecto visual)
│   ├── icons/                    (iconos SVG utilizados para dar representación visual)
│   ├── images/                   (carpeta de imagenes, en este proyecto solo contiene el logo NODO)
│   └── js/                       (lógica frontend, validación de formularios, paginación, etc.)
│
├── repositories/
│   ├── IRepository.mjs           (plantilla base)
│   └── PaisesRepository.mjs      (todas las consultas a la base de datos)
│
├── routes/
│   └── paisesRoutes.mjs          (define las URLs de la app)
│
├── services/
│   └── paisesService.mjs         (lógica de negocio, intermediario)
│
├── validation/
|   ├── errorMiddleware.js        (manejo de errores)
│   └── validationRules.js        (reglas para validar datos)
│
├── views/
│   ├── partials/                
│   │   ├── navbar.ejs            (plantilla navbar reutilizable)
│   │   └── footer.ejs            (plantilla footer reutilizable)
│   ├── layout.ejs                (plantilla base con header/footer)
│   ├── index.ejs                 (página de inicio)
│   ├── dashboard.ejs             (lista de todos los países)
│   ├── addPais.ejs               (formulario para agregar país)
│   ├── editPais.ejs              (formulario para editar país)
│   └── responseView.mjs          (renderizado del objeto pais a una respuesta más legible)
│
└── app.mjs                       (archivo principal que inicia todo)
```

## Cómo funciona el código

### Controladores (paisesController.mjs)
Es el archivo que recibe las peticiones del navegador y decide qué hacer:
- `indexController`: muestra la página de inicio
- `insertarPaisesAPIController`: descarga y guarda países desde la API externa
- `vistaDashboardController`: muestra todos los países
- `mostrarFormularioAgregarController`: muestra la página para crear un pais
- `crearPaisController`: guarda un nuevo país
- `mostrarFormularioEditarController`: muestra la página para editar un pais
- `actualizarPaisController`: modifica un país existente
- `eliminarPaisController`: borra un país

### Servicios (paisesService.mjs)
Funciones que están "en el medio". Se usan para que los controladores no tengan que hablar directamente con la base de datos. Hacen el código más ordenado.

### Repositorio (PaisesRepository.mjs)
Acá están todas las consultas a MongoDB:
- `obtenerDesdeApi()`: consulta la API de REST Countries y filtra solo los países de América con español
- `insertarDesdeApi()`: guarda todos los países traídos desde la API de REST Countries y la guarda en la BD MongoDB
- `obtenerTodos()`: trae todos los países
- `obtenerPorId(id)`: trae un país específico
- `buscarPorAtributo(atributo, valor)`: trae un país en específico filtrado por el atributo y su valor 
- `crear(paisData)`: guarda un nuevo país
- `actualizar(id, paisData)`: actualiza un país
- `eliminar(id)`: elimina un país

### Modelo (Pais.mjs)
Define cómo se estructura un país en la base de datos:
```javascript
{
  pais: "Argentina",
  nombreOficial: "República Argentina",
  capital: ["Buenos Aires"],
  habitantes: 45376763,
  gini: 42.9,
  region: "Americas",
  subRegion: "South America",
  lenguajes: ["Spanish"],
  latitudLongitud: [-34, -64],
  area: 2780400,
  zonasHorarias: ["UTC-03:00"],
  paisesVecinos: ["BOL", "BRA", "CHL", "PRY", "URY"],
  creador: "Ibañez Roberto Rodrigo"
}
```

### Vistas (dashboard.ejs)
Página principal donde se muestran todos los países en tarjetas. Incluye:
- Estadísticas generales (población total, área total, promedio GINI)
- Paginación (muestra 4 países por página por defecto)
- Botones para editar y eliminar cada país

## Consideraciones importantes

### Validaciones
Antes de guardar o actualizar un país, se valida que:
- Los campos obligatorios estén presentes (pais, nombreOficial, capital, habitantes, lenguajes, latitud/longitud, area)
- Los números sean positivos
- El nombre oficial no esté repetido
- Los arrays no estén vacíos

### Paginación
El dashboard implementa paginación del lado del cliente (JavaScript):
- Se pueden mostrar 4, 8, 12, 16 o todos los países
- Los botones de navegación se actualizan automáticamente
- Muestra cuántos países hay en total

### Confirmación de eliminación
Cuando se presiona "Eliminar", sale una alerta de SweetAlert2 pidiendo confirmación. Si se confirma, se hace una petición DELETE al servidor.

## Rutas disponibles

**Vistas:**
- `GET /api/` - Página de inicio
- `GET /api/dashboard` - Lista de países
- `GET /api/pais/nuevo` - Formulario para agregar país
- `GET /api/pais/editar/:id` - Formulario para editar país

**API:**
- `POST /api/api-insert` - Importar países desde REST Countries
- `POST /api/crearPais` - Crear un nuevo país
- `PUT /api/actualizarPais/:id` - Actualizar un país
- `DELETE /api/eliminarPais/:id` - Eliminar un país

## Demostración

### Validaciones
Si se intenta crear un país que ya existe (mismo nombreOficial), el servidor responde:
```json
{
  "mensaje": "Ya existe un pais con ese nombre oficial"
}
```

### Comportamiento ante datos inválidos
El middleware `handleValidationErrors` captura los errores de validación y los devuelve en formato JSON para que el frontend pueda mostrarlos.

---

Creado por: Ibañez Roberto Rodrigo
