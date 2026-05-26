import { NextRequest, NextResponse } from 'next/server'

// ── ENTITY DICTIONARY ─────────────────────────────────
// Ordered longest-first so multi-word matches win over partials
const ENTITY_MAP: [string, { label: string; type: string }][] = [
  ['delaware spv',   { label: 'Delaware SPV',       type: 'geo' }],
  ['delaware',       { label: 'Delaware SPV',       type: 'geo' }],
  ['zurich custody', { label: 'Zurich Custody',     type: 'geo' }],
  ['zurich',         { label: 'Zurich Custody',     type: 'geo' }],
  ['geneva base',    { label: 'Geneva Base',        type: 'geo' }],
  ['geneva',         { label: 'Geneva Base',        type: 'geo' }],
  ['edge nodes',     { label: 'Edge Nodes',         type: 'geo' }],
  ['edge node',      { label: 'Edge Nodes',         type: 'geo' }],
  ['edge computing', { label: 'Edge Computing',     type: 'service' }],
  ['edge',           { label: 'Edge Nodes',         type: 'geo' }],
  ['erc-3643',       { label: 'ERC-3643 Protocol',  type: 'process' }],
  ['sec cc6.3',      { label: 'SEC CC6.3 Audit',    type: 'process' }],
  ['soc2 compliance',{ label: 'SOC2 Boundary',      type: 'process' }],
  ['soc2',           { label: 'SOC2 Boundary',      type: 'process' }],
  ['owasp api',      { label: 'OWASP Security',     type: 'process' }],
  ['owasp',          { label: 'OWASP Security',     type: 'process' }],
  ['token validation',{ label: 'Token Validation',  type: 'process' }],
  ['token rotation', { label: 'Token Rotation',     type: 'process' }],
  ['rate limiting',  { label: 'Rate Limiting',      type: 'process' }],
  ['wasm runtime',   { label: 'WASM Runtime',       type: 'material' }],
  ['wasm',           { label: 'WASM Runtime',       type: 'material' }],
  ['oracle feeds',   { label: 'Oracle Feeds',       type: 'material' }],
  ['oracles',        { label: 'Oracle Feeds',       type: 'material' }],
  ['smart contracts',{ label: 'Smart Contract',     type: 'material' }],
  ['smart contract', { label: 'Smart Contract',     type: 'material' }],
  ['stablecoin asset',{ label: 'Stablecoin Asset',   type: 'material' }],
  ['stablecoin',     { label: 'Stablecoin Asset',   type: 'material' }],
  ['lp allocators',  { label: 'LP Allocators',      type: 'audience' }],
  ['allocators',     { label: 'LP Allocators',      type: 'audience' }],
  ['qualified custodians',{ label: 'Qualified Custodians', type: 'audience' }],
  ['custodian',      { label: 'Qualified Custodians', type: 'audience' }],
  ['developer segment',{ label: 'Developer Segment', type: 'audience' }],
  ['developer',      { label: 'Developer Segment',  type: 'audience' }],
  ['enterprise platforms',{ label: 'Enterprise Platform', type: 'audience' }],
  ['enterprise platform',{ label: 'Enterprise Platform', type: 'audience' }],
  ['enterprise',     { label: 'Enterprise Platform', type: 'audience' }],
  ['institutional allocators',{ label: 'Institutional Allocators', type: 'audience' }],
  ['institutional',  { label: 'Institutional Allocators', type: 'audience' }],
  ['api scanning',   { label: 'API Scanning',       type: 'service' }],
  ['compliance suite',{ label: 'Compliance Suite',   type: 'service' }],
  ['compliance',     { label: 'Compliance Suite',   type: 'service' }],
  ['tokenization engine',{ label: 'Tokenization Engine', type: 'service' }],
  ['tokenization',   { label: 'Tokenization Engine', type: 'service' }],
  ['serverless compute',{ label: 'Serverless Compute', type: 'service' }],
  ['compute',        { label: 'Serverless Compute', type: 'service' }],
  ['port harcourt',  { label: 'Port Harcourt',     type: 'geo' }],
  ['yorkshire mills',{ label: 'Yorkshire Mills',    type: 'geo' }],
  ['yorkshire',      { label: 'Yorkshire',          type: 'geo' }],
  ['apapa',          { label: 'Apapa Wharf',        type: 'geo' }],
  ['nigeria',        { label: 'Nigeria',            type: 'geo' }],
  ['lagos',          { label: 'Lagos',              type: 'geo' }],
  ['abuja',          { label: 'Abuja',              type: 'geo' }],
  ['accra',          { label: 'Accra',              type: 'geo' }],
  ['london',         { label: 'London',             type: 'geo' }],
  ['uk',             { label: 'United Kingdom',     type: 'geo' }],
  ['west africa',    { label: 'West Africa',        type: 'geo' }],
  ['c-suite',        { label: 'C-Suite Clients',    type: 'audience' }],
  ['executive',      { label: 'Executive Clients',  type: 'audience' }],
  ['corporate',      { label: 'Corporate Clients',  type: 'audience' }],
  ['ceo',            { label: 'CEO',                type: 'audience' }],
  ['director',       { label: 'Directors',          type: 'audience' }],
  ['business',       { label: 'Business Clients',   type: 'audience' }],
  ['company',        { label: 'Enterprise Clients', type: 'audience' }],
  ['importer',       { label: 'Importers',          type: 'audience' }],
  ['cashmere',       { label: 'Cashmere',           type: 'material' }],
  ['merino',         { label: 'Merino Wool',        type: 'material' }],
  ['wool',           { label: 'Premium Wool',       type: 'material' }],
  ['linen',          { label: 'Linen Fabric',       type: 'material' }],
  ['cotton',         { label: 'Cotton',             type: 'material' }],
  ['fabric',         { label: 'Premium Fabric',     type: 'material' }],
  ['silk',           { label: 'Silk',               type: 'material' }],
  ['freight',        { label: 'Freight Service',    type: 'service' }],
  ['logistics',      { label: 'Logistics',          type: 'service' }],
  ['clearance',      { label: 'Port Clearance',     type: 'service' }],
  ['tailoring',      { label: 'Bespoke Tailoring',  type: 'service' }],
  ['tailor',         { label: 'Tailoring Service',  type: 'service' }],
  ['bespoke',        { label: 'Bespoke Service',    type: 'service' }],
  ['cargo',          { label: 'Cargo Handling',     type: 'service' }],
  ['shipping',       { label: 'Shipping Service',   type: 'service' }],
  ['content',        { label: 'Content Engine',     type: 'service' }],
  ['seo',            { label: 'SEO Strategy',       type: 'service' }],
  ['aeo',            { label: 'AEO Framework',      type: 'service' }],
  ['consulting',     { label: 'Consulting',         type: 'service' }],
  ['advisory',       { label: 'Advisory Service',   type: 'service' }],
  ['customs',        { label: 'Customs Filing',     type: 'process' }],
  ['form m',         { label: 'Form M',             type: 'process' }],
  ['import',         { label: 'Import Process',     type: 'process' }],
  ['export',         { label: 'Export Process',     type: 'process' }],
  ['source',         { label: 'Sourcing',           type: 'process' }],
  ['deliver',        { label: 'Delivery',           type: 'process' }],
  ['deploy',         { label: 'Deployment',         type: 'process' }],
  ['manufacture',    { label: 'Manufacturing',      type: 'process' }],
  ['schema',         { label: 'Schema Injection',   type: 'process' }],
  ['entity',         { label: 'Entity Extraction',  type: 'process' }],
]

// ── RELATION MAP (type A → type B → predicate) ────────
const RELATIONS: Record<string, Record<string, string>> = {
  service:  { audience: 'serves',       geo: 'operates in',  process: 'executes',    material: 'crafted with' },
  material: { geo: 'sourced from',      service: 'used by',  audience: 'selected by', process: 'processed via' },
  geo:      { service: 'hosts',         audience: 'based in', process: 'routes via',  material: 'exports' },
  audience: { service: 'requires',      geo: 'located in',   material: 'prefers',    process: 'manages' },
  process:  { geo: 'executed at',       service: 'part of',  audience: 'managed by', material: 'applied to' },
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}))
  const text: string = body.text ?? ''

  if (!text || text.trim().length < 8) {
    return NextResponse.json({ error: 'Input too short.' }, { status: 400 })
  }

  // Simulate AI processing time
  await new Promise(r => setTimeout(r, 650))

  const lower = text.toLowerCase()

  // Match entities (longest-first, deduplicate by label)
  const seenLabels = new Set<string>()
  const found: { label: string; type: string }[] = []

  for (const [key, entity] of ENTITY_MAP) {
    if (lower.includes(key) && !seenLabels.has(entity.label)) {
      seenLabels.add(entity.label)
      found.push(entity)
    }
  }

  // Cap at 3 per type for clean output
  const byType: Record<string, typeof found> = {}
  for (const e of found) {
    if (!byType[e.type]) byType[e.type] = []
    if (byType[e.type].length < 3) byType[e.type].push(e)
  }
  const entities = Object.values(byType).flat()

  // Build triplets
  const triplets: { subject: string; predicate: string; object: string; confidence: number }[] = []
  const seen = new Set<string>()

  for (let i = 0; i < entities.length && triplets.length < 8; i++) {
    for (let j = i + 1; j < entities.length && triplets.length < 8; j++) {
      const a = entities[i], b = entities[j]
      const pred = RELATIONS[a.type]?.[b.type]
      if (pred) {
        const key = `${a.label}|${b.label}`
        if (!seen.has(key)) {
          seen.add(key)
          triplets.push({
            subject:    a.label,
            predicate:  pred,
            object:     b.label,
            confidence: Math.floor(82 + Math.random() * 16),
          })
        }
      }
    }
  }

  // Fallback if nothing matched
  if (triplets.length === 0) {
    triplets.push(
      { subject: 'Your Business', predicate: 'serves', object: 'Target Market', confidence: 78 },
      { subject: 'Core Service',  predicate: 'operates in', object: 'Local Area', confidence: 74 },
    )
  }

  return NextResponse.json({ entities, triplets })
}
