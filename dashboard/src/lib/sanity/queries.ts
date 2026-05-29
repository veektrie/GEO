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

// ── List query — index & category archive ────────────────────────────────────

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

// ── Fetch helpers ─────────────────────────────────────────────────────────────

export async function getPosts() {
  return client.fetch(postsListQuery, {}, { next: { tags: ['posts'] } })
}

export async function getFeaturedPost() {
  return client.fetch(featuredPostQuery, {}, { next: { tags: ['posts'] } })
}

export async function getPostsByCategory(categorySlug: string) {
  return client.fetch(postsByCategoryQuery, { categorySlug }, { next: { tags: ['posts'] } })
}

export async function getPostBySlug(slug: string) {
  return client.fetch(postBySlugQuery, { slug }, { next: { tags: [`post:${slug}`] } })
}

export async function getPostSlugs() {
  return client.fetch(postSlugsQuery, {}, { next: { tags: ['posts'] } })
}

export async function getRelatedPosts(categoryRef: string, slug: string) {
  return client.fetch(relatedPostsQuery, { categoryRef, slug }, { next: { tags: ['posts'] } })
}

export async function getCategories() {
  return client.fetch(categoriesQuery, {}, { next: { tags: ['categories'] } })
}

export async function getCategoryBySlug(slug: string) {
  return client.fetch(categoryBySlugQuery, { slug }, { next: { tags: ['categories'] } })
}
