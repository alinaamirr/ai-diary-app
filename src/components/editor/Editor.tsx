// FILE: src/components/editor/Editor.tsx
// PURPOSE: Main TipTap editor wrapper

'use client'

import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Underline from '@tiptap/extension-underline'
import Placeholder from '@tiptap/extension-placeholder'
import { Toolbar } from './Toolbar'
import { AutocompleteExtension, clearAutocompleteSuggestion, setAutocompleteSuggestion } from './AutocompleteExtension'
import { useAutoSave } from '@/hooks/useAutoSave'
import { useEditorStore } from '@/stores/editorStore'
import { Document } from '@/types'
import { useEffect, useRef, useState } from 'react'
import { Check, Cloud, CloudOff, Loader2 } from 'lucide-react'

interface EditorProps {
  document: Document
}

export function Editor({ document }: EditorProps) {
  const debouncedSave = useAutoSave(document.id)
  const saveStatus = useEditorStore((state) => state.saveStatus)
  const [wordCount, setWordCount] = useState(0)
  const autocompleteRequestId = useRef(0)
  const autocompleteTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const countWords = (text: string) =>
    text.trim() ? text.trim().split(/\s+/).length : 0

  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      Placeholder.configure({
        placeholder: 'Pour your heart onto the page…',
        emptyEditorClass: 'is-editor-empty',
      }),
      AutocompleteExtension.configure({
        onAccept: () => {
          autocompleteRequestId.current += 1
        },
      }),
    ],
    content: document.content && Object.keys(document.content).length > 0 ? document.content : '',
    editorProps: {
      attributes: {
        class:
          'prose prose-lg max-w-none focus:outline-none min-h-[calc(100vh-320px)] py-4 ' +
          'prose-p:text-[#2d0a1e] prose-p:font-[family-name:var(--font-lora)] prose-p:leading-relaxed ' +
          'prose-headings:font-[family-name:var(--font-cormorant)] prose-headings:text-[#4a1030] prose-headings:font-semibold ' +
          'prose-a:text-[#9e2a5e] prose-a:no-underline hover:prose-a:underline ' +
          'prose-blockquote:border-[#e879a0] prose-blockquote:text-[#4a1030]/80 prose-blockquote:italic ' +
          'prose-code:text-[#4a1030] prose-code:bg-[#f5b8d4]/30 prose-code:px-1 prose-code:py-0.5 prose-code:rounded ' +
          'prose-pre:bg-rose-100 prose-pre:text-rose-800 prose-pre:border prose-pre:border-rose-200',
      },
    },
    onUpdate: ({ editor }) => {
      debouncedSave({ content: editor.getJSON() })
      setWordCount(countWords(editor.getText()))

      clearAutocompleteSuggestion(editor)

      if (autocompleteTimer.current) {
        clearTimeout(autocompleteTimer.current)
      }

      const requestText = editor.getText()
      if (!requestText.trim()) {
        return
      }

      const requestId = ++autocompleteRequestId.current

      autocompleteTimer.current = setTimeout(async () => {
        console.log('⏱ Timer fired, requestId match:', requestId === autocompleteRequestId.current)
        
        if (requestId !== autocompleteRequestId.current || editor.isDestroyed) return
      
        try {
          console.log('📤 Sending request with text:', requestText)
          
          const response = await fetch('/api/autocomplete', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ text: requestText }),
          })
      
          console.log('📥 Response status:', response.status)
          
          const data = await response.json()
          console.log('💡 Suggestion received:', data.suggestion)
          console.log('🔍 Checks:', {
            hasSuggestion: !!data.suggestion,
            requestIdMatch: requestId === autocompleteRequestId.current,
            editorNotDestroyed: !editor.isDestroyed,
            textMatch: editor.getText() === requestText,
          })
      
          const suggestion = typeof data.suggestion === 'string' ? data.suggestion.trim() : ''
      
          if (suggestion && requestId === autocompleteRequestId.current && !editor.isDestroyed) {
            console.log('✅ Setting suggestion:', suggestion)
            setAutocompleteSuggestion(editor, suggestion)
          }
        } catch (err) {
          console.error('❌ Autocomplete error:', err)
        }
      }, 500)
    },
    onSelectionUpdate: ({ editor }) => {
      if (!editor.state.selection.empty) {
        clearAutocompleteSuggestion(editor)
      }
    },
    onCreate: ({ editor }) => {
      setWordCount(countWords(editor.getText()))
    },
    immediatelyRender: false,
  })

  useEffect(() => {
    return () => {
      if (autocompleteTimer.current) {
        clearTimeout(autocompleteTimer.current)
      }
    }
  }, [])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault()
        if (editor) {
          debouncedSave({ content: editor.getJSON() })
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [editor, debouncedSave])

  return (
    <div className="flex flex-col h-full w-full max-w-4xl mx-auto relative animate-in fade-in duration-500">
      <div className="sticky top-0 z-10 bg-white/90 backdrop-blur-md border-b border-rose-200">
        <Toolbar editor={editor} />
      </div>

      <div className="flex-1 overflow-y-auto bg-[#fffcf9] px-8 sm:px-12 py-8 shadow-[0_0_40px_rgba(232,121,160,0.06)] border-x border-rose-200">
        <EditorContent
          editor={editor}
          className="font-[family-name:var(--font-lora)] text-[16px] leading-relaxed text-[#2d0a1e]"
        />
      </div>

      <div className="sticky bottom-0 border-t border-rose-200 bg-white/90 backdrop-blur-md px-6 py-3">
        <div className="flex items-center justify-between text-xs font-[family-name:var(--font-dm-sans)] text-rose-500">
          <div className="flex items-center gap-2">
            {saveStatus === 'idle' && (
              <>
                <Cloud size={14} />
                <span>Ready</span>
              </>
            )}
            {saveStatus === 'saving' && (
              <>
                <Loader2 size={14} className="animate-spin text-rose-400" />
                <span>Saving…</span>
              </>
            )}
            {saveStatus === 'saved' && (
              <>
                <Check size={14} className="text-rose-500" />
                <span className="text-rose-600">All changes saved</span>
              </>
            )}
            {saveStatus === 'error' && (
              <>
                <CloudOff size={14} className="text-red-500" />
                <span className="text-red-500">Error saving — try again</span>
              </>
            )}
          </div>
          <div className="text-rose-400">
            {wordCount} {wordCount === 1 ? 'word' : 'words'}
          </div>
        </div>
      </div>
    </div>
  )
}
