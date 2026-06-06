# FakeStore Catalog

Aplicación SPA desarrollada con React y Vite para consumir productos reales desde FakeStore API y mostrarlos como un catálogo moderno de tienda online.

## API utilizada

- Endpoint: https://fakestoreapi.com/products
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

- `/`: página principal con hero y listado visual de productos.
- `/entities`: tabla con `id`, `title`, `price`, `category`, `image` y rating.

## Estructura del proyecto

```text
src/
├── components/
│   ├── ui/
│   │   ├── button.jsx
│   │   ├── badge.jsx
│   │   ├── card.jsx
│   │   ├── separator.jsx
│   │   └── table.jsx
│   ├── Navbar.jsx
│   └── ProductCard.jsx
├── hooks/
│   └── useProducts.js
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

- `Navbar.jsx`: navegación principal entre Catálogo y Entidades usando React Router.
- `ProductCard.jsx`: tarjeta reutilizable para mostrar productos con imagen, precio, categoría y rating.
- `useProducts.js`: hook personalizado que consume FakeStore API con Axios y maneja loading, error y datos.
- `Home.jsx`: hero del proyecto y listado visual de productos.
- `Entities.jsx`: tabla con los productos y campos requeridos por la rúbrica.

## Deploy

- Vercel: Pendiente de agregar URL.

## Video de YouTube

- Demo: Pendiente de agregar URL.

## Autor

Jilder Alex Dionisio Rojas
