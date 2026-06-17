// FILE: src/hooks/useDocuments.ts
// PURPOSE: React Query hook for listing documents

import { useQuery } from '@tanstack/react-query'
import { Document } from '@/types'

export function useDocuments() {
  return useQuery({
    queryKey: ['documents'],
    queryFn: async (): Promise<Document[]> => {
      const response = await fetch('/api/documents')
      if (!response.ok) {
        throw new Error('Failed to fetch documents')
      }
      return response.json()
    },
  })
}
