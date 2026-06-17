// FILE: src/components/documents/NewDocumentDialog.tsx
// PURPOSE: Modal to create a new document

'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useCreateDocument } from '@/hooks/useDocument'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Label } from '@/components/label'
import { toast } from 'sonner'

export function NewDocumentDialog({ trigger }: { trigger: React.ReactNode }) {
  const router = useRouter()
  const { mutateAsync: createDocument, isPending } = useCreateDocument()
  const [open, setOpen] = useState(false)
  const [title, setTitle] = useState('')

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const newDoc = await createDocument({ title: title.trim() || 'Untitled Entry' })
      toast.success('New entry created')
      setOpen(false)
      setTitle('')
      router.push(`/documents/${newDoc.id}`)
    } catch {
      toast.error('Failed to create entry')
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] bg-white border-rose-200 text-rose-900 shadow-[0_0_40px_rgba(232,121,160,0.12)]">
        <DialogHeader>
          <DialogTitle className="font-[family-name:var(--font-cormorant)] text-2xl text-rose-800">
            New Entry
          </DialogTitle>
          <DialogDescription className="text-rose-500 font-[family-name:var(--font-lora)]">
            What&apos;s on your heart today? Give it a title — or let the words speak first.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleCreate}>
          <div className="grid gap-4 py-4">
            <Label htmlFor="title" className="text-rose-700 font-[family-name:var(--font-dm-sans)]">
              Title
            </Label>
            <Input
              id="title"
              value={title}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTitle(e.target.value)}
              className="bg-rose-50 border-rose-200 text-rose-800 placeholder:text-rose-300 focus-visible:ring-rose-300 petal-glow"
              placeholder="Dear diary…"
              autoFocus
            />
          </div>
          <DialogFooter>
            <Button type="button" variant="ghost" onClick={() => setOpen(false)} className="text-rose-500 hover:text-rose-700 hover:bg-rose-100">
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isPending}
              className="bg-rose-500 hover:bg-rose-400 text-white shadow-[0_0_20px_rgba(232,121,160,0.2)] border-none"
            >
              {isPending ? 'Creating...' : 'Start Writing'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
