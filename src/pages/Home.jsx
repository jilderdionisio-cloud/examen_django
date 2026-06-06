import { ArrowRight, RefreshCcw, ShoppingCart } from 'lucide-react'
import { Link } from 'react-router-dom'

import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import ProductCard from '../components/ProductCard'
import useProducts from '../hooks/useProducts'

function Home() {
  const { products, loading, error } = useProducts()

  return (
    <section className="space-y-10">
      <div className="grid gap-8 py-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 rounded-md border bg-card px-3 py-1 text-sm text-muted-foreground">
            <ShoppingCart className="h-4 w-4" aria-hidden="true" />
            API pública FakeStore
          </div>
          <div className="space-y-4">
            <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              FakeStore Catalog
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-muted-foreground">
              SPA desarrollada con React, Vite, React Router, Axios, Tailwind CSS
              y componentes shadcn/ui para mostrar productos reales como un
              pequeño catálogo de tienda online.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link to="/entities">
                Ver tabla
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a
                href="https://fakestoreapi.com/products"
                rel="noreferrer"
                target="_blank"
              >
                API utilizada
              </a>
            </Button>
          </div>
        </div>

        <div className="rounded-lg border bg-card p-6 shadow-sm">
          <p className="text-sm font-medium text-muted-foreground">
            Resumen del catálogo
          </p>
          <div className="mt-5 grid grid-cols-2 gap-4">
            <div>
              <p className="text-4xl font-bold">{products.length || 0}</p>
              <p className="text-sm text-muted-foreground">productos</p>
            </div>
            <div>
              <p className="text-4xl font-bold">2</p>
              <p className="text-sm text-muted-foreground">rutas SPA</p>
            </div>
          </div>
          <Separator className="my-6" />
          <p className="text-sm leading-6 text-muted-foreground">
            El hook personalizado centraliza loading, errores y respuesta exitosa
            para reutilizar productos reales en las vistas principales.
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">
            Productos destacados
          </h2>
          <p className="text-muted-foreground">
            Tarjetas visuales con imagen, nombre, precio, categoría y valoración.
          </p>
        </div>
      </div>

      {loading && (
        <div className="flex items-center gap-2 rounded-lg border bg-card p-5 text-muted-foreground">
          <RefreshCcw className="h-4 w-4 animate-spin" aria-hidden="true" />
          Cargando productos...
        </div>
      )}
      {error && (
        <div className="rounded-lg border border-destructive/30 bg-destructive/10 p-5 text-sm text-destructive">
          {error}
        </div>
      )}

      {!loading && !error && (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  )
}

export default Home
