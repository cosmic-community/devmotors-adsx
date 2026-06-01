import { createBucketClient } from '@cosmicjs/sdk'
import type { Servico, Depoimento, Informacao } from '@/types'

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
})

// Simple error helper for Cosmic SDK
function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error
}

// Safely render any metafield value as a string
export function getMetafieldValue(field: unknown): string {
  if (field === null || field === undefined) return ''
  if (typeof field === 'string') return field
  if (typeof field === 'number' || typeof field === 'boolean') return String(field)
  if (typeof field === 'object' && field !== null && 'value' in field) {
    return String((field as { value: unknown }).value)
  }
  if (typeof field === 'object' && field !== null && 'key' in field) {
    return String((field as { key: unknown }).key)
  }
  return ''
}

export async function getServicos(): Promise<Servico[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'servicos' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    return response.objects as Servico[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return []
    }
    throw new Error('Failed to fetch servicos')
  }
}

export async function getServico(slug: string): Promise<Servico | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'servicos', slug })
      .depth(1)
    return response.object as Servico
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null
    }
    throw new Error('Failed to fetch servico')
  }
}

export async function getDepoimentos(): Promise<Depoimento[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'depoimentos' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    return response.objects as Depoimento[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return []
    }
    throw new Error('Failed to fetch depoimentos')
  }
}

export async function getInformacao(): Promise<Informacao | null> {
  try {
    const response = await cosmic.objects
      .find({ type: 'informacoes' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    const objects = response.objects as Informacao[]
    return objects.length > 0 ? (objects[0] ?? null) : null
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null
    }
    throw new Error('Failed to fetch informacoes')
  }
}