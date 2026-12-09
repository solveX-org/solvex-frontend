import { PRODUCTS_API } from '@/utils/api'

export const featuresOf = (p) => (p.features || '').split('\n').map((l) => l.trim()).filter(Boolean)

export const techOf = (p) => (p.tech_stack || '').split(',').map((t) => t.trim()).filter(Boolean)

export const slugOf = (p) =>
  p.slug || p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

export const CATEGORY_LABELS = { product: 'Our product', client: 'Client work', case_study: 'Case study' }

// Older API responses lack category/open_source, so default to an own product.
export const tagsOf = (p) => [
  CATEGORY_LABELS[p.category || 'product'],
  ...(p.open_source ? ['Open source'] : []),
]

// Home page + hero show the items flagged `featured`, or the first n until any are flagged.
export const featuredOf = (items, n = 6) => {
  const f = items.filter((p) => p.featured)
  return (f.length ? f : items).slice(0, n)
}

export async function getWork() {
  try {
    const res = await fetch(`${PRODUCTS_API}/products/`, { next: { revalidate: 60 } })
    return res.ok ? res.json() : []
  } catch {
    return []
  }
}
