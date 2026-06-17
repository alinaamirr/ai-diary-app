// FILE: src/lib/validations/document.ts
// PURPOSE: Zod schemas for document API validation

import { z } from 'zod'

export const documentCreateSchema = z.object({
  title: z.string().optional(),
  content: z.record(z.string(), z.any()).optional(),
})

export const documentUpdateSchema = z.object({
  title: z.string().optional(),
  content: z.record(z.string(), z.any()).optional(),
})
