# React Alert App

Una aplicación básica de React.js con funcionalidad de alertas JavaScript.

## Características

- Aplicación React.js moderna con componentes funcionales
- Tres tipos de alertas JavaScript:
  - Alerta simple con mensaje predefinido
  - Alerta de bienvenida
  - Alerta personalizada con input del usuario
- Interfaz moderna y responsive
- Configuración con Webpack y Babel

## Estructura del Proyecto

```
appfake/
├── public/
│   └── index.html          # Punto de entrada HTML
├── src/
│   ├── App.js             # Componente principal con alertas
│   └── index.js           # Punto de entrada de React
├── package.json           # Dependencias y scripts
├── webpack.config.js      # Configuración de Webpack
└── README.md             # Este archivo
```

## Instalación y Ejecución

1. Instalar dependencias:
```bash
npm install
```

2. Ejecutar en modo desarrollo:
```bash
npm start
```

La aplicación se abrirá automáticamente en `http://localhost:3000`

## Construcción para Producción

```bash
npm run build
```

Los archivos optimizados se generarán en la carpeta `dist/`

## Funcionalidades de Alerta

- **Alerta Simple**: Muestra un mensaje básico
- **Alerta de Bienvenida**: Mensaje de bienvenida a la aplicación
- **Alerta Personalizada**: Solicita el nombre del usuario y muestra un saludo personalizado