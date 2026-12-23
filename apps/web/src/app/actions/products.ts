"use server"

import { updateTag } from 'next/cache'
import { updateMockProduct } from '@/lib/products'

export async function updateProduct(
  id: string,
  data: { name?: string; price?: number; inventory?: number }
) {
  try {
    updateMockProduct(id, data)

    updateTag(`product-${id}`)
    updateTag('products')

    return { success: true }
  } catch (error) {
    // biome-ignore lint/suspicious/noConsole: error handling
    console.error('Failed to update product:', error)
    return { success: false, error: 'Failed to update product' }
  }
}

export async function deleteProduct(id: string) {
  try {
    updateTag(`product-${id}`)
    updateTag('products')

    return { success: true }
  } catch (error) {
    // biome-ignore lint/suspicious/noConsole: error handling
    console.error('Failed to delete product:', error)
    return { success: false, error: 'Failed to delete product' }
  }
}
