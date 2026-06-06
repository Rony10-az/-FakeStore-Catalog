function StarRating({ rate = 0, count = 0 }) {
  const stars = [1, 2, 3, 4, 5]

  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center gap-0.5">
        {stars.map((star) => {
          const fill = Math.min(Math.max(rate - (star - 1), 0), 1) * 100

          return (
            <span key={star} className="relative inline-block h-3.5 w-3.5">
              <svg viewBox="0 0 20 20" className="absolute inset-0 h-full w-full text-border" fill="currentColor">
                <path d="M10 1.5l2.6 5.27 5.82.85-4.21 4.1.99 5.8L10 14.77l-5.2 2.75.99-5.8-4.21-4.1 5.82-.85L10 1.5z" />
              </svg>
              <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill}%` }}>
                <svg viewBox="0 0 20 20" className="h-3.5 w-3.5 text-amber-400" fill="currentColor">
                  <path d="M10 1.5l2.6 5.27 5.82.85-4.21 4.1.99 5.8L10 14.77l-5.2 2.75.99-5.8-4.21-4.1 5.82-.85L10 1.5z" />
                </svg>
              </span>
            </span>
          )
        })}
      </div>
      <span className="text-xs text-muted-foreground">
        {rate.toFixed(1)} ({count})
      </span>
    </div>
  )
}

export function ProductCard({ product }) {
  const rate = product.rating?.rate ?? 0
  const count = product.rating?.count ?? 0

  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative flex aspect-[3/4] items-center justify-center overflow-hidden bg-white">
        <span className="absolute left-3 top-3 z-10 rounded-full bg-background/90 px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider text-foreground shadow-sm backdrop-blur">
          {product.category}
        </span>

        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          className="h-full w-full object-contain p-8 transition-transform duration-500 ease-out group-hover:scale-110"
        />

        <div className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-black/5 to-transparent p-3 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <button
            type="button"
            className="pointer-events-auto w-full rounded-md bg-foreground py-2.5 text-xs font-semibold uppercase tracking-wider text-background transition-colors hover:bg-foreground/85"
          >
            Añadir al carrito
          </button>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="line-clamp-2 min-h-[2.5rem] text-sm font-medium leading-snug text-foreground">
          {product.title}
        </h3>

        <StarRating rate={rate} count={count} />

        <div className="mt-auto flex items-baseline justify-between pt-2">
          <span className="text-lg font-bold tracking-tight">${product.price}</span>
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground transition-colors group-hover:text-foreground">
            Ver detalle →
          </span>
        </div>
      </div>
    </article>
  )
}
