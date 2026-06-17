// FILE: src/components/layout/Sidebar.tsx
// PURPOSE: Sidebar navigation for Petal diary entries

'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { FileText, Plus } from 'lucide-react'
import { useDocuments } from '@/hooks/useDocuments'
import { Document } from '@/types'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { NewDocumentDialog } from '@/components/documents/NewDocumentDialog'

export function Sidebar() {
  const pathname = usePathname()
  const { data: documents, isLoading } = useDocuments()

  return (
    <aside className="w-64 border-r border-rose-200 bg-white flex flex-col hidden md:flex">
      <div className="p-4">
        <Link href="/" className="flex items-center gap-2.5 mb-6 group">
          <div className="size-7 rounded-full bg-rose-400 text-white flex items-center justify-center text-sm shadow-[0_0_12px_rgba(232,121,160,0.35)]">
            🌸
          </div>
          <span className="font-[family-name:var(--font-cormorant)] text-xl font-semibold text-rose-800 group-hover:text-rose-600 transition-colors">
            Petal
          </span>
        </Link>

        <NewDocumentDialog
          trigger={
            <Button
              className="w-full justify-start gap-2 bg-rose-50 hover:bg-rose-100 text-rose-700 border-rose-200 shadow-none hover:shadow-[0_0_20px_rgba(232,121,160,0.12)]"
              variant="outline"
            >
              <Plus size={16} />
              New Entry
            </Button>
          }
        />
      </div>

      <div className="flex-1 overflow-y-auto py-2 px-3">
        <div className="text-[10px] font-semibold text-rose-400 uppercase tracking-widest mb-2 px-2 font-[family-name:var(--font-dm-sans)]">
          Your Secrets
        </div>

        {isLoading ? (
          <div className="space-y-2 px-2">
            <Skeleton className="h-8 w-full bg-rose-100" />
            <Skeleton className="h-8 w-full bg-rose-100" />
            <Skeleton className="h-8 w-full bg-rose-100" />
          </div>
        ) : (
          <ul className="space-y-0.5">
            {documents?.map((doc: Document) => {
              const isActive = pathname === `/documents/${doc.id}`
              return (
                <li key={doc.id}>
                  <Link
                    href={`/documents/${doc.id}`}
                    className={`flex items-center gap-2 px-2 py-1.5 rounded-md text-sm transition-all ${
                      isActive
                        ? 'bg-rose-100 text-rose-800 shadow-[0_0_20px_rgba(232,121,160,0.12)]'
                        : 'text-rose-600 hover:bg-rose-50 hover:text-rose-800'
                    }`}
                  >
                    <FileText size={14} className={isActive ? 'text-rose-500' : 'text-rose-400'} />
                    <span className="truncate font-[family-name:var(--font-cormorant)]">
                      {doc.title || 'Untitled Entry'}
                    </span>
                  </Link>
                </li>
              )
            })}
            {documents?.length === 0 && (
              <li className="px-2 py-4 text-sm text-rose-400 italic text-center font-[family-name:var(--font-lora)]">
                No entries yet
              </li>
            )}
          </ul>
        )}
      </div>
    </aside>
  )
}
