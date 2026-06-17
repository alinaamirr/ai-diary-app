// FILE: src/app/page.tsx
// PURPOSE: Landing page for Petal

import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-6 text-center bg-rose-50">
      <div className="max-w-3xl space-y-8 animate-in fade-in duration-700">
        <div className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-white/70 px-4 py-1.5 text-sm text-rose-600 shadow-sm">
          <span className="text-lg">🌸</span>
          <span>Your secret space</span>
        </div>
        <h1 className="font-[family-name:var(--font-cormorant)] text-5xl font-semibold tracking-tight text-rose-800 sm:text-7xl">
          Welcome to <span className="text-rose-500">Petal!</span>
        </h1>
        <p className="mx-auto max-w-xl font-[family-name:var(--font-lora)] text-lg text-rose-700/80 sm:text-xl leading-relaxed">
          A private digital diary — soft, intimate, and yours alone.
          Pour your heart onto the page, safely kept just for you.
        </p>
        <div className="flex justify-center pt-8">
          <Link href="/documents">
            <Button
              size="lg"
              className="rounded-full px-10 text-base font-medium transition-all hover:scale-105 active:scale-95 bg-rose-500 hover:bg-rose-400 text-white shadow-[0_0_20px_rgba(232,121,160,0.25)] border-none font-[family-name:var(--font-dm-sans)]"
            >
              Open your diary
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
