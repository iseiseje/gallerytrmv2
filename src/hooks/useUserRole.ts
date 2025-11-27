import { useState, useEffect } from 'react'
import { supabase, getCurrentUserRole } from '@/lib/supabase'

export const useUserRole = () => {
  const [role, setRole] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const checkRole = async () => {
      try {
        setLoading(true)
        const userRole = await getCurrentUserRole()
        setRole(userRole)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to get user role')
      } finally {
        setLoading(false)
      }
    }

    checkRole()

    // Listen for auth state changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (event === 'SIGNED_IN' && session?.user) {
        const userRole = await getCurrentUserRole()
        setRole(userRole)
      } else if (event === 'SIGNED_OUT') {
        setRole(null)
      }
    })

    return () => subscription.unsubscribe()
  }, [])

  const isAdmin = role === 'admin'
  const isUser = role === 'user' || role === 'admin'

  return {
    role,
    isAdmin,
    isUser,
    loading,
    error
  }
} 