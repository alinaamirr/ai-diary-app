// FILE: src/hooks/useDocument.ts
// PURPOSE: React Query hook for single document CRUD

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Document } from '@/types'

export function useDocument(id: string) {
  const queryClient = useQueryClient()

  const query = useQuery({
    queryKey: ['document', id],
    queryFn: async (): Promise<Document> => {
      const response = await fetch(`/api/documents/${id}`)
      if (!response.ok) {
        throw new Error('Failed to fetch document')
      }
      return response.json()
    },
    enabled: !!id && id !== 'new',
  })

  const updateMutation = useMutation({
    mutationFn: async (updates: Partial<Document>) => {
      const response = await fetch(`/api/documents/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updates),
      })
      if (!response.ok) {
        throw new Error('Failed to update document')
      }
      return response.json()
    },
    onSuccess: (data) => {
      queryClient.setQueryData(['document', id], data)
      queryClient.invalidateQueries({ queryKey: ['documents'] })
    },
  })

  const deleteMutation = useMutation({
    mutationFn: async () => {
      const response = await fetch(`/api/documents/${id}`, {
        method: 'DELETE',
      })
      if (!response.ok) {
        throw new Error('Failed to delete document')
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['documents'] })
    },
  })

  return {
    document: query.data,
    isLoading: query.isLoading,
    isError: query.isError,
    updateDocument: updateMutation.mutate,
    updateDocumentAsync: updateMutation.mutateAsync,
    deleteDocument: deleteMutation.mutate,
    isDeleting: deleteMutation.isPending,
  }
}

export function useCreateDocument() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (data: Partial<Document> = {}) => {
      const response = await fetch('/api/documents', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })
      if (!response.ok) {
        throw new Error('Failed to create document')
      }
      return response.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['documents'] })
    },
  })
}
