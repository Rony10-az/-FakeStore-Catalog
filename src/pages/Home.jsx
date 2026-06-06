import { useProducts } from '@/lib/useProducts'
import { ProductCard } from '@/components/ProductCard'

export default function Home() {
  const { products, loading, error } = useProducts()

  return (
    <div className="flex flex-col gap-12 pb-16">
      <section className="border-b border-border bg-gradient-to-b from-secondary/60 to-background">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 px-6 py-16 text-center">
          <span className="rounded-full border border-border bg-background px-4 py-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Catálogo demo
          </span>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            🛍️ FakeStore Catalog
          </h1>
          <p className="max-w-xl text-muted-foreground">
            Un pequeño catálogo de tienda online que consume la API pública de{' '}
            <a
              className="font-medium text-foreground underline underline-offset-4 hover:text-primary"
              href="https://fakestoreapi.com/products"
              target="_blank"
              rel="noreferrer"
            >
              FakeStore API
            </a>{' '}
            para mostrar productos con su nombre, precio e imagen.
          </p>
          {!loading && !error && (
            <span className="text-sm text-muted-foreground">
              {products.length} productos disponibles
            </span>
          )}
        </div>
      </section>

      <section className="mx-auto flex w-full max-w-5xl flex-col gap-5 px-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Productos</h2>
        </div>

        {loading && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="h-72 animate-pulse rounded-xl border border-border bg-secondary/40"
              />
            ))}
          </div>
        )}

        {error && (
          <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
            Ocurrió un error: {error}
          </p>
        )}

        {!loading && !error && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
