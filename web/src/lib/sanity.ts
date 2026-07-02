import { createClient } from '@sanity/client'
import imageUrlBuilder from '@sanity/image-url'

export type SanityImage = {
  asset?: { _ref?: string; _id?: string; url?: string }
  [key: string]: unknown
}

export const projectId = import.meta.env.PUBLIC_SANITY_PROJECT_ID as string | undefined
export const dataset = (import.meta.env.PUBLIC_SANITY_DATASET as string | undefined) || 'production'
export const apiVersion = '2024-01-01'

// Só existe um client "de verdade" se o projeto Sanity estiver configurado.
// Isso permite rodar `npm run dev` localmente antes mesmo de configurar o CMS,
// usando os dados de placeholder definidos em `fallbackContent.ts`.
export const isSanityConfigured = Boolean(projectId)

export const sanityClient = isSanityConfigured
  ? createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: true,
    })
  : null

const builder = isSanityConfigured && sanityClient ? imageUrlBuilder(sanityClient) : null

export function urlFor(source: SanityImage | undefined | null) {
  if (!source || !builder) return undefined
  return builder.image(source)
}

/**
 * Busca dados no Sanity e mescla com um valor padrão (placeholder),
 * garantindo que o site nunca quebre por campo/documento ausente.
 */
export async function fetchWithFallback<T>(query: string, fallback: T): Promise<T> {
  if (!sanityClient) return fallback
  try {
    const result = await sanityClient.fetch<T>(query)
    if (!result) return fallback
    if (Array.isArray(result)) {
      return (result.length > 0 ? result : fallback) as T
    }
    return { ...(fallback as object), ...(result as object) } as T
  } catch (error) {
    console.warn('[sanity] Falha ao buscar conteúdo, usando placeholder:', error)
    return fallback
  }
}
