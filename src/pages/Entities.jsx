import { RefreshCcw } from 'lucide-react'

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
import usePosts from '../hooks/usePosts'

function Entities() {
  const { posts, loading, error } = usePosts()

  return (
    <section className="space-y-8">
      <div className="space-y-3">
        <p className="text-sm font-medium uppercase tracking-wider text-primary">
          Dataset
        </p>
        <h1 className="text-4xl font-bold tracking-tight">Entidades</h1>
        <p className="max-w-3xl text-muted-foreground">
          Tabla con los campos requeridos por la rúbrica: id, userId, title y body.
        </p>
      </div>

      {loading && (
        <div className="flex items-center gap-2 rounded-lg border bg-card p-5 text-muted-foreground">
          <RefreshCcw className="h-4 w-4 animate-spin" aria-hidden="true" />
          Cargando entidades...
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
            <CardTitle>Publicaciones</CardTitle>
            <CardDescription>
              {posts.length} registros cargados desde JSONPlaceholder.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-20">ID</TableHead>
                  <TableHead className="w-24">userId</TableHead>
                  <TableHead>Título</TableHead>
                  <TableHead>Contenido</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {posts.map((post) => (
                  <TableRow key={post.id}>
                    <TableCell className="font-medium">{post.id}</TableCell>
                    <TableCell>{post.userId}</TableCell>
                    <TableCell className="min-w-56 capitalize">{post.title}</TableCell>
                    <TableCell className="min-w-80 text-muted-foreground">
                      {post.body}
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
