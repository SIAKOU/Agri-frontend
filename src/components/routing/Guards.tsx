import React, { useEffect } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuthStore } from '@/store/auth'
import type { UserRole } from '@/store/auth'

// Mock user data for demo mode
const DEMO_USER = {
  id: 'demo-user-123',
  email: 'demo@agri-intel360.fr',
  name: 'Utilisateur Démo',
  role: 'admin' as UserRole
}

const DEMO_TOKEN = 'demo-token-12345'

export function RequireAuth({ children }: { children: React.ReactElement }) {
  const location = useLocation()
  const isAuthenticated = useAuthStore(s => s.isAuthenticated)
  const login = useAuthStore(s => s.login)
  
  // Set mock user data if we're on a demo route
  useEffect(() => {
    if (location.pathname.startsWith('/demo/')) {
      login({ user: DEMO_USER, token: DEMO_TOKEN })
    }
  }, [location.pathname, login])
  
  // Allow access if we're on a demo route
  if (location.pathname.startsWith('/demo/')) {
    return children
  }
  
  if (!isAuthenticated) return <Navigate to="/login" replace />
  return children
}

export function RequireRole({ role, children }: { role: UserRole | UserRole[]; children: React.ReactElement }) {
  const location = useLocation()
  const user = useAuthStore(s => s.user)
  const login = useAuthStore(s => s.login)
  const allowed = Array.isArray(role) ? role : [role]
  
  // Set mock user data if we're on a demo route
  useEffect(() => {
    if (location.pathname.startsWith('/demo/')) {
      login({ user: DEMO_USER, token: DEMO_TOKEN })
    }
  }, [location.pathname, login])
  
  // Allow access if we're on a demo route
  if (location.pathname.startsWith('/demo/')) {
    return children
  }
  
  if (!user) return <Navigate to="/login" replace />
  if (!allowed.includes(user.role as UserRole)) return <Navigate to="/" replace />
  return children
}