import { createClient } from 'next-sanity'
import * as fs from 'fs'
import * as path from 'path'
import { MASTER_INSIGHT_POSTS, FALLBACK_CATEGORIES, DEFAULT_AUTHOR } from '../src/data/insightsData'

// ── Environment variable loader (.env.local) ──────────────────────────────────
function loadEnvLocal() {
  const envPath = path.resolve(__dirname, '../.env.local')
  if (fs.existsSync(envPath)) {
    const lines = fs.readFileSync(envPath, 'utf8').split('\n')
    for (const line of lines) {
      const trimmed = line.trim()
      if (!trimmed || trimmed.startsWith('#')) continue
      const idx = trimmed.indexOf('=')
      if (idx !== -1) {
        const key = trimmed.slice(0, idx).trim()
        const val = trimmed.slice(idx + 1).trim()
        if (!process.env[key]) {
          process.env[key] = val
        }
      }
    }
  }
}

loadEnvLocal()

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'ha3qighq'
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'
const token =
  process.env.SANITY_API_WRITE_TOKEN ||
  process.env.SANITY_AUTH_TOKEN ||
  process.env.SANITY_API_READ_TOKEN

if (!token) {
  console.error('\n[Error] No Sanity API token found in environment or .env.local.')
  console.error('Please set SANITY_API_WRITE_TOKEN in .env.local with Editor permissions.\n')
  process.exit(1)
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: '2024-01-01',
  useCdn: false,
  token,
})

// ── Sanity Document Types ─────────────────────────────────────────────────────

const CATEGORY_MAP: Record<string, { id: string; title: string; color: string; desc: string }> = {
  'generative-engine-optimization': {
    id: 'cat-generative-engine-optimization',
    title: 'Generative Engine Optimization',
    color: '#00F5FF',
    desc: 'Algorithmic citations, knowledge graph synthesis, and LLM visibility engineering.',
  },
  'gtm-engineering': {
    id: 'cat-gtm-engineering',
    title: 'GTM Engineering',
    color: '#D4FF00',
    desc: 'Pipeline velocity, ICP qualification gating, and revenue systems architecture.',
  },
  'executive-playbooks': {
    id: 'cat-executive-playbooks',
    title: 'Executive Playbooks',
    color: '#32D74B',
    desc: 'Strategic roadmaps, forensic diagnostic breakdowns, and board-level commercial execution.',
  },
  'founder-strategy': {
    id: 'cat-executive-playbooks',
    title: 'Executive Playbooks',
    color: '#32D74B',
    desc: 'Strategic roadmaps, forensic diagnostic breakdowns, and board-level commercial execution.',
  },
}

function normalizeBlocks(body: any[]): any[] {
  if (!Array.isArray(body)) return []
  return body.map((block, bIdx) => {
    const key = block._key || `b${bIdx}_${Math.random().toString(36).substring(2, 7)}`
    if (block._type === 'block') {
      const children = Array.isArray(block.children)
        ? block.children.map((child: any, cIdx: number) => ({
            _type: 'span',
            _key: child._key || `s${bIdx}_${cIdx}`,
            text: child.text || '',
            marks: child.marks || [],
          }))
        : [{ _type: 'span', _key: `s${bIdx}_0`, text: '', marks: [] }]

      return {
        _type: 'block',
        _key: key,
        style: block.style || 'normal',
        markDefs: block.markDefs || [],
        children,
      }
    }
    return {
      ...block,
      _key: key,
    }
  })
}

async function runSync() {
  console.log('================================================================')
  console.log('STRATA SANITY DATASET SYNCHRONIZATION')
  console.log(`Target: Project [${projectId}] | Dataset [${dataset}]`)
  console.log('================================================================\n')

  try {
    // 1. Upsert Author
    console.log('[1/3] Upserting Author Document...')
    const authorDoc = {
      _id: 'author-victory-adugbo',
      _type: 'author',
      name: DEFAULT_AUTHOR.name,
      role: DEFAULT_AUTHOR.role,
      bio: 'GTM Architect and Founding Partner at Strata. Specializes in Generative Engine Optimization, algorithmic category authority, and engineering high-velocity B2B revenue architectures.',
    }
    await client.createOrReplace(authorDoc)
    console.log(`  ✓ Author synchronized: ${authorDoc.name} (${authorDoc._id})`)

    // 2. Upsert Categories
    console.log('\n[2/3] Upserting Core Categories...')
    const uniqueCats = [
      CATEGORY_MAP['generative-engine-optimization'],
      CATEGORY_MAP['gtm-engineering'],
      CATEGORY_MAP['executive-playbooks'],
    ]

    for (const cat of uniqueCats) {
      const catDoc = {
        _id: cat.id,
        _type: 'category',
        title: cat.title,
        slug: { _type: 'slug', current: cat.id.replace('cat-', '') },
        color: cat.color,
        description: cat.desc,
      }
      await client.createOrReplace(catDoc)
      console.log(`  ✓ Category synchronized: ${cat.title} (${cat.id})`)
    }

    // 3. Upsert All 39 Posts
    console.log(`\n[3/3] Synchronizing ${MASTER_INSIGHT_POSTS.length} Insight Articles...`)
    let successCount = 0

    for (let i = 0; i < MASTER_INSIGHT_POSTS.length; i++) {
      const post = MASTER_INSIGHT_POSTS[i]
      const catSlug = post.category?.slug || 'executive-playbooks'
      const matchedCat = CATEGORY_MAP[catSlug] || CATEGORY_MAP['executive-playbooks']

      const postDoc = {
        _id: `post-${post.slug}`,
        _type: 'post',
        title: post.title,
        slug: { _type: 'slug', current: post.slug },
        excerpt: post.excerpt,
        publishedAt: post.publishedAt || new Date().toISOString(),
        readTime: post.readTime || 8,
        author: { _type: 'reference', _ref: 'author-victory-adugbo' },
        category: { _type: 'reference', _ref: matchedCat.id },
        body: normalizeBlocks(post.body),
      }

      await client.createOrReplace(postDoc)
      successCount++
      console.log(`  [${i + 1}/${MASTER_INSIGHT_POSTS.length}] ✓ Synced: "${post.title.slice(0, 48)}..."`)
    }

    console.log('\n================================================================')
    console.log(`SYNCHRONIZATION COMPLETE: ${successCount} articles successfully synced.`)
    console.log(`View live records in Studio: http://localhost:3000/studio`)
    console.log('================================================================\n')
  } catch (err: any) {
    if (err?.message?.includes('Insufficient permissions')) {
      console.error('\n[Error] Insufficient permissions on Sanity API token.')
      console.error('The token currently in .env.local only has "Viewer" (read-only) permissions.')
      console.error('\nTo enable dataset synchronization:')
      console.error('1. Visit: https://sanity.io/manage/project/ha3qighq/api#tokens')
      console.error('2. Click "Add API Token", select Role: "Editor"')
      console.error('3. Add to dashboard/.env.local:')
      console.error('   SANITY_API_WRITE_TOKEN=<your_new_editor_token>')
      console.error('4. Re-run: npm run sync:sanity\n')
    } else {
      console.error('\n[Error] Synchronization failed:', err.message || err)
    }
    process.exit(1)
  }
}

runSync()
