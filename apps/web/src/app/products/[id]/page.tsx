import { getProduct } from '@/lib/products'
import { ProductForm } from '@/components/product-form'
import { Suspense } from 'react'

export const instant = false;

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  return (
    <main className="mx-auto max-w-2xl p-8">
      <header className="mb-6">
        <h1 className="font-bold text-3xl">Product Details</h1>
      </header>
      <Suspense fallback={<ProductSkeleton />}>
        <ProductDetails id={id} />
      </Suspense>
      <footer className="mt-8 border-t pt-4 text-gray-500 text-sm">
        ACME Corp · Instant &amp; Fresh Cache Demo
      </footer>
    </main>
  )
}

async function ProductDetails({ id }: { id: string }) {
  const product = await getProduct(id)

  return (
    <div className="space-y-6">
      <div className="rounded-lg border bg-gray-50 p-6">
        <h2 className="font-semibold text-2xl">{product.name}</h2>
        <p className="mt-2 text-lg text-gray-700">
          Price: <span className="font-mono font-bold">${product.price}</span>
        </p>
        <p className="text-gray-600">
          In Stock: <span className="font-mono">{product.inventory}</span> units
        </p>
      </div>

      <div className="rounded-lg border p-6">
        <h3 className="mb-4 font-semibold text-xl">
          Edit Product (Invalidates Cache via updateTag)
        </h3>
        <ProductForm product={product} />
      </div>
    </div>
  )
}

function ProductSkeleton() {
  return (
    <div className="animate-pulse space-y-4">
      <div className="h-8 w-48 bg-gray-200 rounded" />
      <div className="h-6 w-32 bg-gray-200 rounded" />
      <div className="h-6 w-24 bg-gray-200 rounded" />
    </div>
  )
}
