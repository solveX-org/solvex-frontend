// Base URL of the Django API. Set NEXT_PUBLIC_API_URL in .env.local to point at a local backend.
// Products can be read from a different API (e.g. prod while the local backend has no products).
export const PRODUCTS_API = process.env.NEXT_PUBLIC_PRODUCTS_API_URL || (process.env.NEXT_PUBLIC_API_URL || 'https://api.solvexng.com/api/v1')
// Blog can likewise be read from prod while developing locally.
export const BLOG_API = process.env.NEXT_PUBLIC_BLOG_API_URL || (process.env.NEXT_PUBLIC_API_URL || 'https://api.solvexng.com/api/v1')
export const CAREERS_API = process.env.NEXT_PUBLIC_CAREERS_API_URL || (process.env.NEXT_PUBLIC_API_URL || 'https://api.solvexng.com/api/v1')
export const API = process.env.NEXT_PUBLIC_API_URL || 'https://api.solvexng.com/api/v1'
