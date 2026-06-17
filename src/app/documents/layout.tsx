// FILE: src/app/documents/layout.tsx
// PURPOSE: Layout with sidebar for the documents section

import { ReactNode } from 'react'
import { Sidebar } from '@/components/layout/Sidebar'

export default function DocumentsLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <main className="flex-1 overflow-y-auto bg-rose-50">
        {children}
      </main>
    </div>
  )
}
