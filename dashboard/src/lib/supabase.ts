// ── Supabase MOCK ──────────────────────────────────────────────────────
// Auth and DB are stubbed out so the UI renders without any real connection.
// Swap this file with a real Supabase client when credentials are ready.

const mockAuth = {
  signUp: async (_: any) => ({ error: null }),
  signInWithPassword: async (_: any) => ({ error: null }),
  getUser: async () => ({ data: { user: { id: 'demo-user', email: 'demo@geo.app' } }, error: null }),
  signOut: async () => ({ error: null }),
}

const mockFrom = (_table: string) => ({
  insert: async (_data: any) => ({ error: null }),
  select: async () => ({ data: [], error: null }),
  update: async (_data: any) => ({ error: null }),
  delete: async () => ({ error: null }),
})

export function createClient() {
  return {
    auth: mockAuth,
    from: mockFrom,
  } as any
}
