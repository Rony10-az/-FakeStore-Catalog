import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'

export function ProductCard({ product }) {
  return (
    <Card className="flex flex-col">
      <CardHeader>
        <div className="flex h-40 items-center justify-center overflow-hidden rounded-md bg-white">
          <img
            src={product.image}
            alt={product.title}
            className="h-full w-full object-contain p-2"
            loading="lazy"
          />
        </div>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-2">
        <CardTitle className="line-clamp-2">{product.title}</CardTitle>
        <CardDescription className="capitalize">{product.category}</CardDescription>
        <span className="mt-auto text-lg font-bold">${product.price}</span>
      </CardContent>
    </Card>
  )
}
