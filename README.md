# Hooks App


## Instalación de estilos con Taildwind

Para más información sobre la instalación visita (https://v3.tailwindcss.com/docs/guides/vite)

[1] **Instalación con npm e inicialización**
```bash
  npm install -D tailwindcss@3 postcss autoprefixer
  npx tailwindcss init -p
```

[2] **Configurar ruta de plantillas**
  
Agregar las rutas a todos los archivos de plantilla en el archivo **tailwind.config.js** archivo.
```diff
  /** @type {import('tailwindcss').Config} */
  export default {
    content: [
+      "./index.html",
+      "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
      extend: {},
    },
    plugins: [],
  }
```
[3] Añadir las directivas de Tailwind al **index.css**

Agregar @tailwinddirectivas para cada una de las capas de Tailwind a **src/index.css**

``` css
  @tailwind base;
  @tailwind components;
  @tailwind utilities;
```




