# Hooks App


## Instalación de estilos con Taildwind

**Nota: debes tener nodejs versión 20 o 18 debido a que puede haber problemas con algunas dependencias**

Para más información sobre la instalación visita (https://v3.tailwindcss.com/docs/guides/vite)

[1] **Instalación con npm e inicialización**
```bash
  npm install -D tailwindcss@3 postcss autoprefixer
  npx tailwindcss init -p
  npm install -D @tailwindcss/vite
```

[2] **Configurar ruta de plantillas**
  
Agregar las rutas a todos los archivos de plantilla en el archivo **tailwind.config.js** archivo.
```js
  /** @type {import('tailwindcss').Config} */
  export default {
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}",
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

## Instalación de ShadCN UI

Referecias de instalación 
(https://ui.shadcn.com/docs/installation)
(https://ui.shadcn.com/docs/installation/vite)

Nota: Para ponder configurar esta libreria es necesario tener taildwind instalado y configurado

[1] Dentro del archivo **tsconfig.json** el código debe ser el siguiente
```js
{
  "files": [],
  "references": [
    { "path": "./tsconfig.app.json" },
    { "path": "./tsconfig.node.json" }
  ],
  // Fragmento de código que se debe agregar
  "compilerOptions": {
      "baseUrl": ".",
      "paths": {
        "@/*": ["./src/*"]
      }
    }
}
```

[2] En **tsconfig.app.json** el código debe agregar el siguiente fragemento de código
```js
  {
  "compilerOptions": {
    // ...
    "baseUrl": ".",
    "paths": {
      "@/*": [
        "./src/*"
      ]
    }
    // ...
  }
}
```

[3] Para resolver rutas con errores corremos el siguiente comando con npm
```bash
  npm install -D @types/node
```

Ahora actualizamo el archivo vite.config.ts
```js
  import path from "path"
  import react from "@vitejs/plugin-react"
  import { defineConfig } from "vite"

  // https://vite.dev/config/
  export default defineConfig({
    plugins: [react()],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
  })
```

[4] Ahora corremos los siguientes comandos

Con este comando lo inicializamos y escojemos en neutral
```bash
  npx shadcn@latest init
```
Ahora agregamos los componentes corriendo este comando
```bash
  npx shadcn@latest add 
```
Te apareceran opciones, en nuestro caso escojemos lo siguiente:
1. button
2. input
3. checkbox
4. card



 
## Zod y Yup

referencias 
[Zod](https://zod.dev/)
[Yup](https://www.npmjs.com/package/yup)

Zod y Yup son bibliotecas de JavaScript/TypeScript populares utilizadas para la validación de esquemas (schema validation) y la definición de reglas de datos. Permiten estructurar, validar y transformar datos complejos, siendo ideales para formularios o validación de API. Zod prioriza TypeScript con inferencia automática, mientras que Yup es más flexible y usado en JS. 

## Comparación: Zod vs Yup

| Característica        | Zod 🟢                              | Yup 🔵                           |
|-----------------------|-----------------------------------|----------------------------------|
| Tipo principal        | Type-first (basado en TypeScript) | Schema-first                     |
| Integración TS        | Nativa y completa                 | Parcial                          |
| Inferencia de tipos   | Automática                        | Limitada                         |
| Facilidad de uso      | Alta                              | Media                            |
| Performance           | Más rápido                        | Más lento                        |
| Popularidad actual    | En crecimiento                    | Estable                          |
| Mantenimiento         | Muy activo                        | Menos frecuente                  |
| Aprendizaje           | Rápido si usas TS                 | Más simple sin TS                |
| Compatibilidad React  | Excelente con React Hook Form     | Buena con Formik                 |
| Validación Backend    | Sí                                | Sí                               |
| Manejo de errores     | Claro y tipado                    | Menos estructurado               |
| Comunidad             | Moderna y activa                  | Tradicional                      |


## Intalación de Zod

En nuestro caso se usara Zod, Para instalarlo 
```bash
  npm install zod
```

## confeti
Instalación
```bash
  npm install --save canvas-confetti
```


## Sonner
Para mostrar mensajes
```bash
npm install sonner
```

## React Router
npm i react-router