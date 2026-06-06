# JSONFeed React

Aplicación SPA desarrollada con React y Vite para consumir publicaciones desde una API pública y mostrarlas en una interfaz moderna, reutilizable y lista para desplegar en Vercel.

## API utilizada

- Endpoint: https://jsonplaceholder.typicode.com/posts
- Método: `GET`
- Cliente HTTP: Axios

## Tecnologías usadas

- React
- Vite
- React Router
- Axios
- Tailwind CSS
- shadcn/ui
- Radix UI
- Lucide React
- ESLint
- Git

## Instalación

```bash
npm install
```

## Ejecución local

```bash
npm run dev
```

## Build de producción

```bash
npm run build
```

## Rutas disponibles

- `/`: página principal con hero y listado visual de publicaciones.
- `/entities`: tabla con `id`, `userId`, `title` y `body`.

## Estructura del proyecto

```text
src/
├── components/
│   ├── ui/
│   │   ├── button.jsx
│   │   ├── card.jsx
│   │   ├── separator.jsx
│   │   └── table.jsx
│   ├── Navbar.jsx
│   └── PostCard.jsx
├── hooks/
│   └── usePosts.js
├── lib/
│   └── utils.js
├── pages/
│   ├── Entities.jsx
│   └── Home.jsx
├── App.jsx
├── index.css
└── main.jsx
```

## Componentes principales

- `Navbar.jsx`: navegación principal entre Home y Entidades usando React Router.
- `PostCard.jsx`: tarjeta reutilizable para mostrar publicaciones.
- `usePosts.js`: hook personalizado que consume la API con Axios y maneja loading, error y datos.
- `Home.jsx`: hero del proyecto y listado visual de posts.
- `Entities.jsx`: tabla con las publicaciones y campos requeridos por la rúbrica.

## Deploy

- Vercel: Pendiente de agregar URL.

## Video de YouTube

- Demo: Pendiente de agregar URL.

## Autor

Jilder Alex Dionisio Rojas
