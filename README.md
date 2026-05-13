Documentación de Arquitectura: Boilerplate Landing Page Genérica
1. Filosofía y Principios de Diseño
Este proyecto está diseñado bajo el principio de Separación de Intereses (Separation of Concerns). El objetivo es desacoplar completamente la lógica de la interfaz de usuario (UI), los estilos (Theming) y la información del cliente (Data).

Al mantener estas tres capas aisladas, el proyecto se transforma en una plantilla escalable y reutilizable, permitiendo desplegar sitios web para nuevos clientes modificando únicamente archivos de configuración, sin alterar el código fuente de los componentes.

2. Estructura de Directorios (Propuesta)
La estructura del proyecto se organiza de la siguiente manera para maximizar la modularidad:

/
├── public/                 # Activos estáticos intercambiables por cliente
│   ├── assets/
│   │   ├── logo.png
│   │   ├── hero-bg.webp
│   │   └── team/           # Fotos del staff (nombres estandarizados: member-1.jpg)
├── src/
│   ├── config/             # Capa de Datos
│   │   ├── siteConfig.js   # ÚNICA FUENTE DE VERDAD (Datos del cliente)
│   │   └── themeConfig.js  # Configuración de Material UI unificada
│   ├── components/         # Capa UI (Componentes "Tontos" y reutilizables)
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   └── ...
│   ├── App.jsx             # Punto de entrada (Layout principal)
│   ├── index.css           # Estilos globales y variables Tailwind v4
│   └── main.jsx
├── package.json
└── README.md               # Esta documentación


3. Capa de Datos: La Única Fuente de Verdad (Single Source of Truth)
Todo el contenido dinámico del sitio residirá en src/config/siteConfig.js. Los componentes de React importarán este archivo y mapearán sus valores.

Estructura del siteConfig.js:

Identidad: Nombre de la empresa, eslogan, logo.

Contacto: Teléfono, WhatsApp, Email, Dirección, Coordenadas del Mapa.

Redes Sociales: URLs de Instagram, LinkedIn, Facebook.

Contenido de Secciones: Textos del Hero, lista de servicios (con sus respectivos títulos, descripciones y referencias de imágenes), lista de miembros del equipo y testimonios.

4. Sistema de Temas (Theming)
El diseño visual se controlará mediante variables CSS semánticas, integrando Tailwind CSS v4 y Material UI bajo un mismo lenguaje visual.

Tailwind CSS (index.css)

Se abandonan los nombres de colores rígidos (ej. gold-500) por nombres semánticos:

@theme {
  --color-primary: var(--theme-primary);
  --color-secondary: var(--theme-secondary);
  --color-accent: var(--theme-accent);
}

Material UI (themeConfig.js)

Se creará un proveedor de tema (ThemeProvider) en la raíz de la aplicación que leerá la configuración de colores principal para que los botones, inputs y modales de MUI coincidan automáticamente con el esquema de Tailwind.

5. Arquitectura de Componentes ("Dumb Components")
Los componentes de la carpeta src/components/ no contendrán texto hardcodeado. Su única responsabilidad será recibir la información del siteConfig.js y renderizarla.

Ejemplo de transformación:
En lugar de tener:

<h1>Odontología honesta</h1>

El componente pasará a ser:

import { heroData } from '../config/siteConfig';

<h1>{heroData.title}</h1>

6. Flujo de Trabajo: Cómo desplegar un nuevo cliente
Para iniciar un proyecto con un nuevo cliente, se deben seguir estrictamente estos 4 pasos:

Clonación: Duplicar el repositorio base del boilerplate.

Reemplazo de Activos (public/assets/): Sustituir el logotipo, la imagen de fondo del hero y las fotografías del equipo por las del nuevo cliente, respetando los nombres y dimensiones de los archivos originales.

Configuración de Datos (siteConfig.js): Actualizar toda la información de contacto, textos, enlaces y paleta de colores.

Despliegue: Ejecutar el build (npm run build) y subir a producción. No es necesario modificar ningún archivo .jsx a menos que el cliente requiera una funcionalidad completamente nueva o a medida.