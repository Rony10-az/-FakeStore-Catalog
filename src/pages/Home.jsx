import { useProducts } from '@/lib/useProducts'
import { ProductCard } from '@/components/ProductCard'

export default function Home() {
  const { products, loading, error } = useProducts()

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-10 px-6 py-10">
      <section className="flex flex-col items-center gap-3 rounded-xl border border-border bg-secondary/40 px-6 py-12 text-center">
        <h1 className="text-4xl font-bold tracking-tight">🛍️ FakeStore Catalog</h1>
        <p className="max-w-xl text-muted-foreground">
          Un pequeño catálogo de tienda online que consume la API pública de{' '}
          <a
            className="font-medium underline underline-offset-4"
            href="https://fakestoreapi.com/products"
            target="_blank"
            rel="noreferrer"
          >
            FakeStore API
          </a>{' '}
          para mostrar productos con su nombre, precio e imagen.
        </p>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold">Productos</h2>

        {loading && <p className="text-muted-foreground">Cargando productos...</p>}
        {error && <p className="text-red-500">Ocurrió un error: {error}</p>}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  )
}
