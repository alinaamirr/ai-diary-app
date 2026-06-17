// FILE: src/app/api/documents/route.ts
// PURPOSE: API route for getting all documents and creating a new document

import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { documentCreateSchema } from '@/lib/validations/document'

export async function GET() {
  try {
    const supabase = await createClient()

    const { data: documents, error } = await supabase
      .from('documents')
      .select('id, title, updated_at, created_at')
      .order('updated_at', { ascending: false })

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json(documents)
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const supabase = await createClient()
    const json = await request.json().catch(() => ({}))
    
    // Validate request body
    const body = documentCreateSchema.parse(json)

    const { data: document, error } = await supabase
      .from('documents')
      .insert({
        title: body.title || 'Untitled Entry',
        content: body.content || {},
      })
      .select()
      .single()

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json(document, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
  }
}
