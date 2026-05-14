'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabaseClient'

/**
 * Admin auth guard hook.
 * Checks Supabase session + role = 'admin' in public.users.
 * Returns: { loading, isAdmin }
 */
export function useAdminAuth() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [isAdmin, setIsAdmin] = useState(false)

  useEffect(() => {
    async function check() {
      const { data: { session } } = await supabase.auth.getSession()
      if (!session) {
        router.replace('/login')
        return
      }

      // Check admin role on the users table
      const { data } = await supabase
        .from('users')
        .select('role')
        .eq('id', session.user.id)
        .single()

      if (data?.role === 'admin') {
        setIsAdmin(true)
      } else {
        // Not an admin — redirect back to user dashboard
        router.replace('/dashboard')
      }
      setLoading(false)
    }
    check()
  }, [router])

  return { loading, isAdmin }
}
