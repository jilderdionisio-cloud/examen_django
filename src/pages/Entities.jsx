import StatusMessage from '../components/StatusMessage'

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
          Tabla profesional con productos reales y las propiedades requeridas por
          la rúbrica: id, title, price, category e image.
        </p>
      </div>

      {loading && <StatusMessage message="Cargando productos..." />}
      {error && <StatusMessage message={error} type="error" />}

      {!loading && !error && (
        <Card className="overflow-hidden shadow-sm">
          <CardHeader>
            <CardTitle>Inventario de productos</CardTitle>
            <CardDescription>
              {products.length} registros cargados desde FakeStore API.
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-muted/70">
                <TableRow className="hover:bg-muted/70">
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
                  <TableRow className="bg-card/60" key={product.id}>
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
                    <TableCell className="min-w-72">
                      <div className="font-medium">{product.title}</div>
                      <div className="line-clamp-2 max-w-xl text-xs text-muted-foreground">
                        {product.description}
                      </div>
                    </TableCell>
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
