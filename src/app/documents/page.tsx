// FILE: src/app/documents/page.tsx
// PURPOSE: Document dashboard with grid of diary entry cards

'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { formatDistanceToNow } from 'date-fns'
import { Search, Plus, Trash2, MoreVertical } from 'lucide-react'
import { useDocuments } from '@/hooks/useDocuments'
import { useCreateDocument, useDocument } from '@/hooks/useDocument'
import { Document } from '@/types'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Skeleton } from '@/components/ui/skeleton'
import { NewDocumentDialog } from '@/components/documents/NewDocumentDialog'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { toast } from 'sonner'

const MOOD_EMOJIS = ['🌙', '✨', '💭', '🌸', '🦋', '💌', '🌹', '🕯️']

function getMoodEmoji(id: string) {
  const hash = id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
  return MOOD_EMOJIS[hash % MOOD_EMOJIS.length]
}

export default function DocumentsDashboard() {
  const { data: documents, isLoading } = useDocuments()
  const { isPending: isCreating } = useCreateDocument()
  const [searchQuery, setSearchQuery] = useState('')

  const filteredDocs = documents?.filter((doc: Document) =>
    doc.title.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="flex-1 p-8 max-w-6xl mx-auto animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
        <div>
          <h1 className="font-[family-name:var(--font-cormorant)] text-4xl font-semibold text-rose-800">
            Your Entries
          </h1>
          <p className="text-rose-500 mt-1 font-[family-name:var(--font-lora)] italic">
            Every page holds a piece of you
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-rose-600" size={15} />
            <Input
              placeholder="Search your secrets…"
              value={searchQuery}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
              className="pl-9 bg-white border-rose-200 text-rose-800 placeholder:text-rose-400 focus-visible:ring-rose-300 petal-glow"
            />
          </div>
          <NewDocumentDialog
            trigger={
              <Button
                disabled={isCreating}
                className="shrink-0 gap-2 bg-rose-500 hover:bg-rose-400 text-white shadow-[0_0_20px_rgba(232,121,160,0.2)] border-none"
              >
                <Plus size={16} />
                <span className="hidden sm:inline">New Entry</span>
              </Button>
            }
          />
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Skeleton key={i} className="h-36 rounded-lg bg-rose-100 border border-rose-200" />
          ))}
        </div>
      ) : filteredDocs?.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center border border-dashed border-rose-200 rounded-xl bg-white/60">
          <div className="text-4xl mb-4">🌸</div>
          <h3 className="font-[family-name:var(--font-cormorant)] text-2xl font-semibold text-rose-800 mb-2">
            {searchQuery ? 'Nothing found' : 'Your diary awaits'}
          </h3>
          <p className="text-rose-500 max-w-sm mb-8 font-[family-name:var(--font-lora)]">
            {searchQuery
              ? "No entries match your search — try something else."
              : "Write your first entry. This space is yours alone."}
          </p>
          {!searchQuery && (
            <NewDocumentDialog
              trigger={
                <Button
                  disabled={isCreating}
                  className="bg-rose-500 hover:bg-rose-400 text-white shadow-[0_0_20px_rgba(232,121,160,0.2)] border-none"
                >
                  Begin writing
                </Button>
              }
            />
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredDocs?.map((doc: Document) => (
            <DocumentCard key={doc.id} doc={doc} />
          ))}
        </div>
      )}
    </div>
  )
}

function DocumentCard({ doc }: { doc: Document }) {
  const router = useRouter()
  const { deleteDocument } = useDocument(doc.id)

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (confirm('Delete this entry forever? This cannot be undone.')) {
      deleteDocument(undefined, {
        onSuccess: () => toast.success('Entry deleted'),
        onError: () => toast.error('Failed to delete entry'),
      })
    }
  }

  return (
    <div
      onClick={() => router.push(`/documents/${doc.id}`)}
      className="diary-card group relative flex flex-col p-5 bg-white border border-rose-200 rounded-lg cursor-pointer hover:border-rose-300"
    >
      <span className="absolute top-3 right-3 text-lg opacity-70 group-hover:opacity-100 transition-opacity">
        {getMoodEmoji(doc.id)}
      </span>

      <div className="flex items-start justify-between mb-3">
        <div className="w-8 h-1 bg-rose-400/40 rounded-full" />
        <DropdownMenu>
          <DropdownMenuTrigger asChild onClick={(e: React.MouseEvent) => e.stopPropagation()}>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 text-rose-600/50 hover:text-rose-800 hover:bg-rose-200/40 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <MoreVertical size={14} />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="bg-white border-rose-200 text-rose-800 shadow-lg">
            <DropdownMenuItem
              onClick={handleDelete}
              className="text-red-500 hover:text-red-600 hover:bg-red-50 cursor-pointer focus:bg-red-50 focus:text-red-600"
            >
              <Trash2 size={14} className="mr-2" />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <h3 className="font-[family-name:var(--font-cormorant)] text-lg font-semibold text-rose-800 mb-2 truncate pr-8">
        {doc.title || 'Untitled Entry'}
      </h3>
      <p className="text-xs text-rose-600/70 mt-auto font-[family-name:var(--font-dm-sans)]">
        {formatDistanceToNow(new Date(doc.updated_at), { addSuffix: true })}
      </p>
    </div>
  )
}
