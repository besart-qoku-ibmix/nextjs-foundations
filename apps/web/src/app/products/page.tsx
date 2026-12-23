import Link from 'next/link'
import { getProducts } from '@/lib/products'

export default async function ProductsPage() {
  const products = await getProducts()

  return (
    <main className="mx-auto max-w-2xl p-8">
      <header className="mb-6">
        <h1 className="font-bold text-3xl">Products Catalog</h1>
        <p className="mt-2 text-gray-600">
          Cached product catalog with &quot;use cache&quot; and cacheLife(&apos;products&apos;).
        </p>
      </header>

      <div className="space-y-4">
        {products.map((product) => (
          <Link
            key={product.id}
            href={`/products/${product.id}`}
            className="block rounded-lg border bg-gray-50 p-4 transition-colors hover:bg-gray-100"
          >
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-semibold text-xl">{product.name}</h2>
                <p className="text-gray-500 text-sm">Product ID: {product.id}</p>
              </div>
              <div className="text-right">
                <p className="font-mono font-bold text-lg">${product.price}</p>
                <p className="text-gray-600 text-sm">{product.inventory} in stock</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </main>
  )
}
