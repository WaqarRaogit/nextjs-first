'use client'

import { SessionProvider } from "next-auth/react"

export default function AuthProvider({
  children,
} : {
  children: React.ReactNode
}) {
  return (
    <SessionProvider>
      {children}
    </SessionProvider>
  )
}

// This is my session provider
// It will wrap the entire app from layout
// So that we can access the session anywhere in the app