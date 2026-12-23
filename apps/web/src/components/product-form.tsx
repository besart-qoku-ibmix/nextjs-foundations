"use client"

import { updateProduct } from '@/app/actions/products'
import { useState } from 'react'

interface Product {
  id: string
  name: string
  price: number
  inventory: number
}

export function ProductForm({ product }: { product: Product }) {
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  async function handleSubmit(formData: FormData) {
    setLoading(true)
    setMessage('')

    const result = await updateProduct(product.id, {
      name: formData.get('name') as string,
      price: Number(formData.get('price')),
      inventory: Number(formData.get('inventory')),
    })

    setLoading(false)

    if (result.success) {
      setMessage('Product updated! Cache invalidated.')
    } else {
      setMessage(result.error || 'Failed to update')
    }
  }

  return (
    <form action={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="name" className="block text-sm font-medium">Name</label>
        <input
          id="name"
          name="name"
          defaultValue={product.name}
          className="w-full border rounded px-3 py-2 mt-1"
        />
      </div>
      <div>
        <label htmlFor="price" className="block text-sm font-medium">Price ($)</label>
        <input
          id="price"
          name="price"
          type="number"
          defaultValue={product.price}
          className="w-full border rounded px-3 py-2 mt-1"
        />
      </div>
      <div>
        <label htmlFor="inventory" className="block text-sm font-medium">Inventory</label>
        <input
          id="inventory"
          name="inventory"
          type="number"
          defaultValue={product.inventory}
          className="w-full border rounded px-3 py-2 mt-1"
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:bg-gray-400"
      >
        {loading ? 'Saving...' : 'Save Changes'}
      </button>

      {message && (
        <p className={message.includes('success') ? 'text-green-600' : 'text-red-600'}>
          {message}
        </p>
      )}
    </form>
  )
}
