# Customer Journey Map App

## Descripción General del Proyecto

Esta aplicación es un **Customer Journey Map** dinámico e interactivo desarrollado como una **Single Page Application (SPA)**. Está diseñada para mapear, visualizar y editar las fases del recorrido de un cliente, proporcionando diferentes vistas (como un mapa visual o un *Pipeline*) y una interfaz para ajustar los datos del recorrido mediante un estado centralizado.

El proyecto está estructurado bajo los lineamientos visuales de **D Mente Digital**.

## Funcionalidades Principales

- **Mapeo del Recorrido del Cliente**: Visualiza las etapas y pasos que realiza un cliente interactuando con la marca.
- **Vistas Múltiples**: Alterna entre una vista principal de Mapa (`JourneyMap`) y una vista de Tubería/Flujo (`PipelineView`).
- **Edición en Tiempo Real**: Permite a los usuarios editar las métricas, descripciones o fases desde un modal interactivo (`EditPhaseModal.tsx`).
- **Estado Global Sencillo**: Emplea "React Context" (`JourneyContext.tsx`) para mantener un estado centralizado que coordina la información en todos los componentes.

## Requisitos Técnicos

- **Node.js**: v18 o superior.
- **Librería de UI**: React 19 / ReactDOM 19.
- **Herramienta de Construcción (Bundler)**: Vite.
- **Lenguaje**: TypeScript (`tsx` para componentes de React).
- **Estilos**: Tailwind CSS (v3.4), PostCSS, Autoprefixer.
- **Iconografía**: `lucide-react`.

## Estructura de Carpetas e Indexación (Puntos Clave)

```text
📁 Proyecto (Raíz)
├── 📄 index.html        ➜ Archivo de entrada de la aplicación. SOLO carga el div base y manda a llamar React.
├── 📄 vite.config.ts    ➜ Configuración principal de Vite.
├── 📄 package.json      ➜ Dependencias y scripts de construcción.
├── 📁 dist/             ➜ Código empaquetado (html, js, css minificados) listo para producción.
└── 📁 src/              ➜ Código fuente principal de la aplicación.
    ├── 📄 main.tsx      ➜ Punto de arranque lógico. Renderiza el componente App.
    ├── 📄 App.tsx       ➜ Componente raíz. Contiene el Wrapper (JourneyProvider) y la vista principal.
    ├── 📁 components/   ➜ Componentes de la Interfaz de Usuario.
    │   ├── 📄 JourneyMap.tsx       ➜ Vista principal del Customer Journey.
    │   ├── 📄 PipelineView.tsx     ➜ Vista alternativa.
    │   └── 📄 EditPhaseModal.tsx   ➜ Modal que permite editar cada fase.
    ├── 📁 context/      ➜ Manejo de Estado Local.
    │   └── 📄 JourneyContext.tsx   ➜ Almacena los datos y la lógica de actualización inter-componentes.
    └── 📁 data/         ➜ Datos Iniciales / Modelos.
        └── 📄 journeyData.ts       ➜ Información estática precargada para arrancar la APP.
```

## Instalación y Ejecución Local

Para levantar el proyecto en tu máquina local:

1. **Abre tu terminal** en la raíz del proyecto.
2. **Instala las dependencias** ejecutando:
   ```bash
   npm install
   ```
3. **Inicia el servidor de desarrollo** mediante:
   ```bash
   npm run dev
   ```
4. **Abrir en Navegador**: El puerto por defecto típicamente será `http://localhost:5173/`. La terminal te indicará la ruta final.

## Despliegue a Producción

Para compilar la aplicación:

```bash
npm run build
```
Esto comprimirá y optimizará todos los archivos listos para el navegador dentro de la subcarpeta `dist/`. El archivo `dist/index.html` (junto con los `.js` y `.css` asociados) será entonces el responsable principal que servirá el panel desplegado en `https://costumerjourney.dmentedigital.co/`.
