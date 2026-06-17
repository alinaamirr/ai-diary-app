// FILE: src/components/layout/Shell.tsx
// PURPOSE: Main layout wrapper for Petal

import { ReactNode } from 'react'

export function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-rose-50 text-rose-900 selection:bg-rose-200/60 selection:text-rose-900">
      {children}
    </div>
  )
}
