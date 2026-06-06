import { ArrowRight, ShieldCheck, ShoppingCart, Sparkles, Truck } from 'lucide-react'
import { Link } from 'react-router-dom'

import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import StatusMessage from '../components/StatusMessage'
import ProductCard from '../components/ProductCard'
import useProducts from '../hooks/useProducts'

function Home() {
  const { products, loading, error } = useProducts()

  return (
    <section className="space-y-12">
      <div className="relative overflow-hidden rounded-lg border bg-card shadow-sm">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(37,99,235,0.22),transparent_30rem),linear-gradient(135deg,rgba(15,23,42,0.04),rgba(37,99,235,0.08))]" />
        <div className="relative grid gap-10 p-6 sm:p-8 lg:grid-cols-[1.1fr_0.9fr] lg:p-10">
          <div className="flex flex-col justify-center space-y-7">
            <div className="inline-flex w-fit items-center gap-2 rounded-md border bg-background/80 px-3 py-1 text-sm font-medium text-muted-foreground shadow-sm backdrop-blur">
              <ShoppingCart className="h-4 w-4 text-primary" aria-hidden="true" />
              Catálogo conectado a FakeStore API
            </div>
            <div className="space-y-4">
              <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                FakeStore Catalog
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-muted-foreground">
                Explora productos reales con una experiencia rápida, clara y
                responsive, construida con React, Vite, Axios, Tailwind CSS y
                componentes shadcn/ui.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link to="/entities">
                  Ver inventario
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
            <div className="grid gap-3 pt-2 sm:grid-cols-3">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Truck className="h-4 w-4 text-primary" aria-hidden="true" />
                Catálogo ágil
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <ShieldCheck className="h-4 w-4 text-primary" aria-hidden="true" />
                Datos reales
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Sparkles className="h-4 w-4 text-primary" aria-hidden="true" />
                UI moderna
              </div>
            </div>
          </div>

          <div className="rounded-lg border bg-background/85 p-6 shadow-lg backdrop-blur">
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
            <div className="space-y-4">
              {products.slice(0, 3).map((product) => (
                <div className="flex items-center gap-3" key={product.id}>
                  <div className="flex h-12 w-12 items-center justify-center rounded-md border bg-white p-2">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">{product.title}</p>
                    <p className="text-sm text-primary">
                      ${product.price.toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <h2 className="text-2xl font-semibold tracking-tight">
            Productos destacados
          </h2>
          <p className="text-muted-foreground">
            Tarjetas visuales con imagen, nombre, precio, categoría y valoración.
          </p>
        </div>
      </div>

      {loading && <StatusMessage message="Cargando productos..." />}
      {error && <StatusMessage message={error} type="error" />}

      {!loading && !error && (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  )
}

export default Home
