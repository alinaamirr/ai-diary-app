// FILE: src/hooks/useAutoSave.ts
// PURPOSE: Debounced auto-save hook

import { useEffect, useRef, useCallback } from 'react'
import { useEditorStore } from '@/stores/editorStore'
import { useDocument } from './useDocument'
import { AUTOSAVE_DELAY } from '@/constants'
import { Document } from '@/types'

export function useAutoSave(documentId: string) {
  const { updateDocumentAsync } = useDocument(documentId)
  const setSaveStatus = useEditorStore((state) => state.setSaveStatus)
  const timeoutRef = useRef<NodeJS.Timeout>(null)
  const savedTimeoutRef = useRef<NodeJS.Timeout>(null)

  const save = useCallback(
    async (updates: Partial<Document>) => {
      if (!documentId) return

      try {
        setSaveStatus('saving')
        await updateDocumentAsync(updates)
        setSaveStatus('saved')
        if (savedTimeoutRef.current) {
          clearTimeout(savedTimeoutRef.current)
        }
        savedTimeoutRef.current = setTimeout(() => {
          setSaveStatus('idle')
        }, 2500)
      } catch (error) {
        console.error('Failed to save document:', error)
        setSaveStatus('error')
      }
    },
    [documentId, updateDocumentAsync, setSaveStatus]
  )

  const debouncedSave = useCallback(
    (updates: Partial<Document>) => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
      
      setSaveStatus('saving') // Immediately show saving when typed, though actual save is delayed
      // Actually, wait, "saving" should probably only show when the request is in flight to prevent flickering?
      // Or maybe show "Unsaved changes..." when typing, then "Saving...", then "Saved".
      // Let's just stick to the prompt: 'Saving…' / 'All changes saved' / 'Error saving'

      timeoutRef.current = setTimeout(() => {
        save(updates)
      }, AUTOSAVE_DELAY)
    },
    [save, setSaveStatus]
  )

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
      if (savedTimeoutRef.current) {
        clearTimeout(savedTimeoutRef.current)
      }
    }
  }, [])

  return debouncedSave
}
