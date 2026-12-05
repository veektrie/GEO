import { groq } from 'next-sanity'
import { client } from './client'

// ── Shared projection fragments ──────────────────────────────────────────────

const authorProjection = `
  author->{
    name,
    role,
    "avatarUrl": avatar.asset->url
  }
`

const categoryProjection = `
  category->{
    title,
    slug,
    color
  }
`

const coverImageProjection = `
  coverImage{
    asset->{
      url,
      metadata{ lqip, dimensions }
    },
    alt
  }
`

// ── List query: index & category archive ─────────────────────────────────────

export const postsListQuery = groq`
  *[_type == "post" && defined(slug.current) && !(_id in path("drafts.**"))]
  | order(publishedAt desc)
  {
    _id,
    title,
    "slug": slug.current,
    excerpt,
    publishedAt,
    readTime,
    featuredPost,
    aiCited,
    tags,
    ${coverImageProjection},
    ${authorProjection},
    ${categoryProjection}
  }
`

export const featuredPostQuery = groq`
  *[_type == "post" && defined(slug.current) && featuredPost == true && !(_id in path("drafts.**"))]
  | order(publishedAt desc)[0]
  {
    _id,
    title,
    "slug": slug.current,
    excerpt,
    publishedAt,
    readTime,
    aiCited,
    tags,
    ${coverImageProjection},
    ${authorProjection},
    ${categoryProjection}
  }
`

export const postsByCategoryQuery = groq`
  *[_type == "post" && defined(slug.current) && category->slug.current == $categorySlug && !(_id in path("drafts.**"))]
  | order(publishedAt desc)
  {
    _id,
    title,
    "slug": slug.current,
    excerpt,
    publishedAt,
    readTime,
    aiCited,
    tags,
    ${coverImageProjection},
    ${authorProjection},
    ${categoryProjection}
  }
`

// ── Single post query ────────────────────────────────────────────────────────

export const postBySlugQuery = groq`
  *[_type == "post" && slug.current == $slug && !(_id in path("drafts.**"))][0]
  {
    _id,
    _updatedAt,
    title,
    "slug": slug.current,
    excerpt,
    publishedAt,
    readTime,
    aiCited,
    tags,
    seoTitle,
    seoDescription,
    body,
    ${coverImageProjection},
    ${authorProjection},
    ${categoryProjection}
  }
`

export const postSlugsQuery = groq`
  *[_type == "post" && defined(slug.current) && !(_id in path("drafts.**"))]
  { "slug": slug.current, _updatedAt }
`

// ── Related posts ────────────────────────────────────────────────────────────

export const relatedPostsQuery = groq`
  *[_type == "post" && defined(slug.current) && category._ref == $categoryRef && slug.current != $slug && !(_id in path("drafts.**"))]
  | order(publishedAt desc)[0..1]
  {
    _id,
    title,
    "slug": slug.current,
    excerpt,
    publishedAt,
    readTime,
    aiCited,
    ${coverImageProjection},
    ${categoryProjection}
  }
`

// ── Categories ────────────────────────────────────────────────────────────────

export const categoriesQuery = groq`
  *[_type == "category"] | order(title asc)
  {
    _id,
    title,
    "slug": slug.current,
    description,
    color
  }
`

export const categoryBySlugQuery = groq`
  *[_type == "category" && slug.current == $slug][0]
  {
    _id,
    title,
    "slug": slug.current,
    description,
    color
  }
`

// ── Fallback Dataset (Imported from modular registry @/data/insightsData) ────

import { FALLBACK_CATEGORIES, MASTER_INSIGHT_POSTS } from '@/data/insightsData'

function normalizePost(post: any) {
  if (!post) return post
  return {
    ...post,
    coverImage: post.coverImage || { url: '/author.png', alt: post.title },
    author: {
      ...post.author,
      name: post.author?.name || 'Victory Adugbo',
      role: post.author?.role || 'Founding Partner & GTM Architect',
      avatarUrl: post.author?.avatarUrl || '/author.png',
    },
  }
}

const FALLBACK_POSTS: any[] = MASTER_INSIGHT_POSTS.map(normalizePost)

// ── Fetch helpers with Fallback Safety ─────────────────────────────────────────

export async function getPosts() {
  try {
    const res = await client.fetch(postsListQuery, {}, { next: { tags: ['posts'] } })
    if (Array.isArray(res) && res.length > 0) return res.map(normalizePost)
    return FALLBACK_POSTS
  } catch {
    return FALLBACK_POSTS
  }
}

export async function getFeaturedPost() {
  try {
    const res = await client.fetch(featuredPostQuery, {}, { next: { tags: ['posts'] } })
    if (res && res._id) return normalizePost(res)
    return FALLBACK_POSTS.find((p) => p.featuredPost) || FALLBACK_POSTS[0]
  } catch {
    return FALLBACK_POSTS.find((p) => p.featuredPost) || FALLBACK_POSTS[0]
  }
}

export async function getPostsByCategory(categorySlug: string) {
  try {
    const res = await client.fetch(postsByCategoryQuery, { categorySlug }, { next: { tags: ['posts'] } })
    if (Array.isArray(res) && res.length > 0) return res.map(normalizePost)
    return FALLBACK_POSTS.filter((p) => p.category?.slug === categorySlug)
  } catch {
    return FALLBACK_POSTS.filter((p) => p.category?.slug === categorySlug)
  }
}

export async function getPostBySlug(slug: string) {
  try {
    const res = await client.fetch(postBySlugQuery, { slug }, { next: { tags: [`post:${slug}`] } })
    if (res && res.slug) return normalizePost(res)
    return FALLBACK_POSTS.find((p) => p.slug === slug) || null
  } catch {
    return FALLBACK_POSTS.find((p) => p.slug === slug) || null
  }
}

export async function getPostSlugs() {
  try {
    const res = await client.fetch(postSlugsQuery, {}, { next: { tags: ['posts'] } })
    if (Array.isArray(res) && res.length > 0) return res
    return FALLBACK_POSTS.map((p) => ({ slug: p.slug, _updatedAt: p._updatedAt }))
  } catch {
    return FALLBACK_POSTS.map((p) => ({ slug: p.slug, _updatedAt: p._updatedAt }))
  }
}

export async function getRelatedPosts(categoryRef: string, slug: string) {
  try {
    const res = await client.fetch(relatedPostsQuery, { categoryRef, slug }, { next: { tags: ['posts'] } })
    if (Array.isArray(res) && res.length > 0) return res.map(normalizePost)
    return FALLBACK_POSTS.filter((p) => p.slug !== slug).slice(0, 2)
  } catch {
    return FALLBACK_POSTS.filter((p) => p.slug !== slug).slice(0, 2)
  }
}

export async function getCategories() {
  try {
    const res = await client.fetch(categoriesQuery, {}, { next: { tags: ['categories'] } })
    if (Array.isArray(res) && res.length > 0) return res
    return FALLBACK_CATEGORIES
  } catch {
    return FALLBACK_CATEGORIES
  }
}

export async function getCategoryBySlug(slug: string) {
  try {
    const res = await client.fetch(categoryBySlugQuery, { slug }, { next: { tags: ['categories'] } })
    if (res && res.slug) return res
    return FALLBACK_CATEGORIES.find((c) => c.slug === slug) || null
  } catch {
    return FALLBACK_CATEGORIES.find((c) => c.slug === slug) || null
  }
}

