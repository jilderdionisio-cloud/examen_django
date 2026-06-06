import { Star } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

function ProductCard({ product }) {
  return (
    <Card className="group flex h-full flex-col overflow-hidden border-border/80 bg-card/95 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="flex h-60 items-center justify-center border-b bg-white p-6">
        <img
          src={product.image}
          alt={product.title}
          className="h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
      </div>
      <CardHeader className="flex-1">
        <div className="flex items-start justify-between gap-3">
          <Badge className="capitalize" variant="secondary">
            {product.category}
          </Badge>
          <span className="rounded-md bg-primary/10 px-2 py-1 text-lg font-bold text-primary">
            ${product.price.toFixed(2)}
          </span>
        </div>
        <CardTitle className="line-clamp-2 text-lg leading-snug">
          {product.title}
        </CardTitle>
        <CardDescription className="line-clamp-3">
          {product.description}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex items-center justify-between">
        <div className="flex items-center gap-1 text-sm text-muted-foreground">
          <Star className="h-4 w-4 fill-primary text-primary" aria-hidden="true" />
          {product.rating?.rate ?? 'N/A'} ({product.rating?.count ?? 0})
        </div>
        <Button size="sm" variant="outline">
          Ver producto
        </Button>
      </CardContent>
    </Card>
  )
}

export default ProductCard
