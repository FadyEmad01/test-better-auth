"use client"

import React, { createContext, useContext, useState } from "react"

type BetterAuthSession = {
  session: {
    id: string
    createdAt: Date
    updatedAt: Date
    userId: string
    expiresAt: Date
    token: string
    ipAddress?: string | null
    userAgent?: string | null
  }
  user: {
    id: string
    name: string
    email: string
    image?: string | null
  }
}

type AuthContextType = {
  session: BetterAuthSession | null
  setSession: React.Dispatch<React.SetStateAction<BetterAuthSession | null>>
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({
  session: initialSession,
  children,
}: {
  session: BetterAuthSession | null
  children: React.ReactNode
}) {
  const [session, setSession] = useState<BetterAuthSession | null>(initialSession)

  return (
    <AuthContext.Provider value={{ session, setSession }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error("useAuth must be used inside AuthProvider")
  return context
}
