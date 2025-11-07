<div align="center">

![Universidad del Valle](https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeLzMYkMMYGwfHHZERqpXr6wQBWtA7CXO1Ow&s)

# Frontend del Sistema de Comparación de Rendimiento: PostgreSQL vs ClickHouse

**Proyecto de Trabajo de Grado**

Jhon Alexander Valencia Hilamo

Universidad del Valle

Ingeniería de Sistemas

</div>

Aplicación web desarrollada como parte de mi trabajo de grado Comparación Entre Bases De Datos Orientadas A Columnas Y Orientadas A Filas En El Entorno De Una Bodega De Datos

## Descripción del Proyecto

El propósito de este trabajo es demostrar las diferencias de rendimiento entre bases de datos tradicionales y bases de datos columnares en escenarios de bodegas de datos, ayudando a comprender cuándo es más apropiado utilizar cada tecnología.

## Características

- **Comparación en Tiempo Real**: Ejecuta la misma consulta en PostgreSQL y ClickHouse simultáneamente
- **Visualización de Métricas**: Gráficos de barras y estadísticas detalladas de rendimiento
- **Análisis de Resultados**: Comparación porcentual y factor de velocidad entre bases de datos
- **Interfaz Intuitiva**: Diseño moderno y responsivo con Tailwind CSS
- **Monitoreo de Conexión**: Indicadores de estado para ambas bases de datos
- **Resultados Expandibles**: Visualización opcional de los datos retornados por cada consulta

## Tecnologías Utilizadas

- **React 19.1.1**: Framework frontend para la interfaz de usuario
- **Vite 7.1.7**: Build tool y dev server
- **Tailwind CSS 4.1.16**: Framework de estilos
- **Axios 1.12.2**: Cliente HTTP para comunicación con el backend
- **Lucide React**: Librería de iconos

## Requisitos Previos

- Node.js
- npm o yarn
- Backend corriendo (Revisar el repositorio del Backend)

## Instalación

1. Clonar el repositorio:
```bash
git clone https://github.com/AlexanderValencia21/database-comparison-frontend.git
cd database-comparison-frontend
```

2. Instalar dependencias:
```bash
npm install
```

3. Configurar la URL del backend (si es necesario):
Editar el archivo `src/services/api.js` y ajustar la URL base de la API.

4. Iniciar el servidor de desarrollo:
```bash
npm run dev
```

5. Abrir en el navegador:
```
http://localhost:5173
```

## Estructura del Proyecto

```
src/
├── components/
│   ├── ComparisonPanel.jsx    # Componente de comparación de resultados
│   ├── DatabaseSelector.jsx   # Selector de base de datos
│   ├── QuerySelector.jsx      # Selector de consultas
│   └── ResultsTable.jsx        # Tabla de resultados
├── services/
│   └── api.js                  # Configuración de Axios y endpoints
├── App.jsx                     # Componente principal
└── main.jsx                    
```

## Uso

1. **Seleccionar una consulta**: Elegir entre las consultas cargadas
2. **Elegir modo de ejecución**:
   - **Ejecutar en una BD**: Seleccionar PostgreSQL o ClickHouse y ejecutar
   - **Comparar Ambas**: Ejecutar simultáneamente en ambas bases de datos
3. **Analizar resultados**: Revisar métricas de rendimiento y datos retornados


## Componentes Principales

### App.jsx
Componente raíz que maneja el estado global de la aplicación

### ComparisonPanel.jsx
Panel de comparación que muestra:
- Tiempos de ejecución con barras visuales
- Métricas de velocidad y diferencia porcentual
- Análisis detallado por base de datos
- Tablas expandibles con resultados completos

### DatabaseSelector.jsx
Permite seleccionar entre PostgreSQL y ClickHouse para ejecución individual.

### QuerySelector.jsx
Componente para seleccionar consultas analíticas predefinidas.

### ResultsTable.jsx
Tabla para visualizar resultados de consultas.

## API Backend

La aplicación se comunica con el backend desde estos endpoints:

- `GET /health`: Verifica estado de conexión de las bases de datos
- `GET /queries`: Obtiene lista de consultas disponibles
- `POST /execute`: Ejecuta una consulta en la base de datos especificada

## Autor

Desarrollado como parte del trabajo de grado en la Universidad del Valle - 2025

