// FILE: src/app/documents/[id]/page.tsx
// PURPOSE: Document editor page with editable title

'use client'

import { use } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { useDocument } from '@/hooks/useDocument'
import { useAutoSave } from '@/hooks/useAutoSave'
import { Editor } from '@/components/editor/Editor'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'

export default function EditorPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()
  const { document, isLoading, isError } = useDocument(id)
  const debouncedSave = useAutoSave(id)

  if (isLoading) {
    return (
      <div className="flex-1 p-8 max-w-3xl mx-auto w-full">
        <Skeleton className="h-12 w-3/4 mb-12 bg-rose-100" />
        <Skeleton className="h-4 w-full mb-4 bg-rose-100" />
        <Skeleton className="h-4 w-5/6 mb-4 bg-rose-100" />
        <Skeleton className="h-4 w-full mb-4 bg-rose-100" />
        <Skeleton className="h-4 w-4/5 mb-8 bg-rose-100" />
        <Skeleton className="h-4 w-full mb-4 bg-rose-100" />
      </div>
    )
  }

  if (isError || !document) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
        <h2 className="font-[family-name:var(--font-cormorant)] text-2xl font-semibold text-rose-800 mb-2">
          Entry not found
        </h2>
        <p className="text-rose-500 mb-6 font-[family-name:var(--font-lora)]">
          This page doesn&apos;t exist — or it was never meant for anyone else&apos;s eyes.
        </p>
        <Button
          onClick={() => router.push('/documents')}
          variant="outline"
          className="border-rose-200 text-rose-700 hover:bg-rose-100 hover:text-rose-800"
        >
          Back to entries
        </Button>
      </div>
    )
  }

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    debouncedSave({ title: e.target.value })
  }

  return (
    <div className="flex-1 flex flex-col h-screen overflow-y-auto pt-6 animate-in fade-in duration-500 bg-rose-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full mb-6 flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => router.push('/documents')}
          className="md:hidden shrink-0 text-rose-500 hover:text-rose-700 hover:bg-rose-100"
        >
          <ArrowLeft size={20} />
        </Button>
        <input
          type="text"
          defaultValue={document.title}
          onChange={handleTitleChange}
          placeholder="Untitled entry…"
          className="w-full bg-transparent font-[family-name:var(--font-cormorant)] text-3xl sm:text-4xl font-semibold text-rose-800 placeholder:text-rose-300 border-none outline-none focus:ring-0 px-0 petal-glow rounded-sm"
        />
      </div>

      <Editor document={document} />
    </div>
  )
}
