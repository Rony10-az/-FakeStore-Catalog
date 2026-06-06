import { useProducts } from '@/lib/useProducts'

export default function Entities() {
  const { products, loading, error } = useProducts()

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-6 px-6 py-10">
      <div>
        <h1 className="text-2xl font-semibold">Listado de entidades</h1>
        <p className="text-muted-foreground">
          Cada producto se muestra con su título, categoría y calificación.
        </p>
      </div>

      {loading && <p className="text-muted-foreground">Cargando...</p>}
      {error && <p className="text-red-500">Ocurrió un error: {error}</p>}

      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full text-left text-sm">
          <thead className="bg-secondary">
            <tr>
              <th className="px-4 py-3 font-medium">Título</th>
              <th className="px-4 py-3 font-medium">Categoría</th>
              <th className="px-4 py-3 font-medium">Calificación</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id} className="border-t border-border">
                <td className="px-4 py-3">{product.title}</td>
                <td className="px-4 py-3 capitalize">{product.category}</td>
                <td className="px-4 py-3">
                  ⭐ {product.rating?.rate} ({product.rating?.count})
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
