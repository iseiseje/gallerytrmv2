import React from 'react'
import { useUserRole } from '@/hooks/useUserRole'

interface AdminOnlyProps {
  children: React.ReactNode
  fallback?: React.ReactNode
}

export const AdminOnly: React.FC<AdminOnlyProps> = ({ 
  children, 
  fallback = <div className="text-red-600">Access denied. Admin privileges required.</div> 
}) => {
  const { isAdmin, loading } = useUserRole()

  if (loading) {
    return <div className="text-gray-500">Loading...</div>
  }

  if (!isAdmin) {
    return <>{fallback}</>
  }

  return <>{children}</>
}

export default AdminOnly 