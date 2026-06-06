import { useMemo, useState } from 'react'
import { useProducts } from '@/lib/useProducts'

const CATEGORY_STYLES = {
  electronics: 'bg-blue-100 text-blue-700 ring-blue-200',
  jewelery: 'bg-pink-100 text-pink-700 ring-pink-200',
  "men's clothing": 'bg-amber-100 text-amber-700 ring-amber-200',
  "women's clothing": 'bg-purple-100 text-purple-700 ring-purple-200',
}

function categoryStyle(category) {
  return CATEGORY_STYLES[category] ?? 'bg-secondary text-secondary-foreground ring-border'
}

export default function Entities() {
  const { products, loading, error } = useProducts()
  const [activeCategory, setActiveCategory] = useState('all')

  const categories = useMemo(
    () => ['all', ...new Set(products.map((p) => p.category))],
    [products]
  )

  const stats = useMemo(() => {
    if (products.length === 0) return { total: 0, avgRating: 0, avgPrice: 0 }
    const avgRating =
      products.reduce((acc, p) => acc + (p.rating?.rate ?? 0), 0) / products.length
    const avgPrice = products.reduce((acc, p) => acc + p.price, 0) / products.length
    return { total: products.length, avgRating, avgPrice }
  }, [products])

  const filtered = useMemo(
    () =>
      activeCategory === 'all'
        ? products
        : products.filter((p) => p.category === activeCategory),
    [products, activeCategory]
  )

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-8 px-6 py-12">
      <div className="flex flex-col gap-1">
        <span className="w-fit rounded-full border border-border bg-secondary/40 px-3 py-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">
          Entities
        </span>
        <h1 className="text-2xl font-semibold">Listado de productos</h1>
        <p className="text-muted-foreground">
          Explora el catálogo filtrando por categoría y revisando sus métricas clave.
        </p>
      </div>

      {!loading && !error && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <StatCard label="Productos" value={stats.total} />
          <StatCard label="Rating promedio" value={`⭐ ${stats.avgRating.toFixed(2)}`} />
          <StatCard label="Precio promedio" value={`$${stats.avgPrice.toFixed(2)}`} />
        </div>
      )}

      {!loading && !error && (
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-medium capitalize transition-colors ${
                activeCategory === category
                  ? 'border-foreground bg-foreground text-background'
                  : 'border-border bg-background text-muted-foreground hover:border-foreground/40 hover:text-foreground'
              }`}
            >
              {category === 'all' ? 'Todas' : category}
            </button>
          ))}
        </div>
      )}

      {loading && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-32 animate-pulse rounded-xl bg-secondary/40" />
          ))}
        </div>
      )}

      {error && (
        <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          Ocurrió un error: {error}
        </p>
      )}

      {!loading && !error && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {filtered.map((product) => {
            const rate = product.rating?.rate ?? 0
            const count = product.rating?.count ?? 0

            return (
              <div
                key={product.id}
                className="group flex gap-4 rounded-xl border border-border bg-card p-3 transition-all hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white">
                  <img
                    src={product.image}
                    alt={product.title}
                    loading="lazy"
                    className="h-full w-full object-contain p-2 transition-transform duration-300 group-hover:scale-110"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between gap-2 overflow-hidden">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="line-clamp-2 text-sm font-semibold leading-snug">
                      {product.title}
                    </h3>
                    <span className="shrink-0 text-sm font-bold">${product.price}</span>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ring-1 ring-inset ${categoryStyle(
                        product.category
                      )}`}
                    >
                      {product.category}
                    </span>

                    <div className="flex min-w-[7rem] items-center gap-2">
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-secondary">
                        <div
                          className="h-full rounded-full bg-amber-400"
                          style={{ width: `${(rate / 5) * 100}%` }}
                        />
                      </div>
                      <span className="whitespace-nowrap text-xs text-muted-foreground">
                        {rate} ({count})
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}

          {filtered.length === 0 && (
            <p className="col-span-full py-10 text-center text-sm text-muted-foreground">
              No hay productos en esta categoría.
            </p>
          )}
        </div>
      )}
    </div>
  )
}

function StatCard({ label, value }) {
  return (
    <div className="rounded-xl border border-border bg-secondary/30 px-4 py-3">
      <p className="text-xs uppercase tracking-wider text-muted-foreground">{label}</p>
      <p className="mt-1 text-xl font-semibold">{value}</p>
    </div>
  )
}
