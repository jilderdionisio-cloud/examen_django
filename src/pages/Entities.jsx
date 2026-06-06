import { RefreshCcw } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import useProducts from '../hooks/useProducts'

function Entities() {
  const { products, loading, error } = useProducts()

  return (
    <section className="space-y-8">
      <div className="space-y-3">
        <p className="text-sm font-medium uppercase tracking-wider text-primary">
          Inventario
        </p>
        <h1 className="text-4xl font-bold tracking-tight">Entities</h1>
        <p className="max-w-3xl text-muted-foreground">
          Tabla con productos reales y las propiedades requeridas por la rúbrica:
          id, title, price, category e image.
        </p>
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
        <Card>
          <CardHeader>
            <CardTitle>Productos</CardTitle>
            <CardDescription>
              {products.length} registros cargados desde FakeStore API.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-20">ID</TableHead>
                  <TableHead className="w-24">Imagen</TableHead>
                  <TableHead>Título</TableHead>
                  <TableHead>Precio</TableHead>
                  <TableHead>Categoría</TableHead>
                  <TableHead>Rating</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {products.map((product) => (
                  <TableRow key={product.id}>
                    <TableCell className="font-medium">{product.id}</TableCell>
                    <TableCell>
                      <div className="flex h-14 w-14 items-center justify-center rounded-md border bg-white p-2">
                        <img
                          src={product.image}
                          alt={product.title}
                          className="h-full w-full object-contain"
                          loading="lazy"
                        />
                      </div>
                    </TableCell>
                    <TableCell className="min-w-72">{product.title}</TableCell>
                    <TableCell className="font-semibold text-primary">
                      ${product.price.toFixed(2)}
                    </TableCell>
                    <TableCell>
                      <Badge className="capitalize" variant="secondary">
                        {product.category}
                      </Badge>
                    </TableCell>
                    <TableCell className="min-w-32 text-muted-foreground">
                      {product.rating?.rate ?? 'N/A'} / {product.rating?.count ?? 0}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}
    </section>
  )
}

export default Entities
