"use cache"

import { cacheLife, cacheTag } from 'next/cache'

export interface Product {
  id: string
  name: string
  price: number
  inventory: number
}

// In-memory mock store for demo
const mockProducts: Product[] = [
  { id: '123', name: 'Ergonomic Mechanical Keyboard', price: 149, inventory: 24 },
  { id: '124', name: 'Ultra-wide 4K Monitor', price: 499, inventory: 8 },
  { id: '125', name: 'Wireless Precision Mouse', price: 79, inventory: 42 },
]

export async function getProduct(id: string): Promise<Product> {
  cacheLife('products')
  cacheTag('products', `product-${id}`)

  const product = mockProducts.find((p) => p.id === id)
  if (!product) {
    return {
      id,
      name: `Product ${id}`,
      price: 99,
      inventory: 10,
    }
  }
  return product
}

export async function getProducts(): Promise<Product[]> {
  cacheLife('products')
  cacheTag('products')

  return mockProducts
}

export async function updateMockProduct(id: string, data: Partial<Product>) {
  const idx = mockProducts.findIndex((p) => p.id === id)
  if (idx !== -1) {
    const existing = mockProducts[idx]
    if (existing) {
      mockProducts[idx] = { ...existing, ...data }
    }
  } else {
    mockProducts.push({
      id,
      name: data.name || `Product ${id}`,
      price: data.price || 99,
      inventory: data.inventory || 10,
    })
  }
}
