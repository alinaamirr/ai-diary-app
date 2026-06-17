// FILE: src/stores/editorStore.ts
// PURPOSE: Zustand store for editor save status

import { create } from 'zustand'
import { SaveStatus } from '@/types'

interface EditorState {
  saveStatus: SaveStatus
  setSaveStatus: (status: SaveStatus) => void
}

export const useEditorStore = create<EditorState>((set) => ({
  saveStatus: 'idle',
  setSaveStatus: (status) => set({ saveStatus: status }),
}))
