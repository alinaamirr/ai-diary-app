// FILE: src/components/editor/Toolbar.tsx
// PURPOSE: TipTap rich text formatting toolbar

import { type Editor } from '@tiptap/react'
import {
  Bold, Italic, Underline as UnderlineIcon, Strikethrough,
  Undo, Redo
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'

interface ToolbarProps {
  editor: Editor | null
}

export function Toolbar({ editor }: ToolbarProps) {
  if (!editor) return null

  return (
    <div className="flex flex-wrap items-center gap-0.5 bg-white/80 backdrop-blur-sm p-2 mx-auto max-w-4xl">
      <ToolbarButton
        tooltip="Bold"
        isActive={editor.isActive('bold')}
        onClick={() => editor.chain().focus().toggleBold().run()}
        disabled={!editor.can().chain().focus().toggleBold().run()}
        icon={<Bold size={15} />}
      />
      <ToolbarButton
        tooltip="Italic"
        isActive={editor.isActive('italic')}
        onClick={() => editor.chain().focus().toggleItalic().run()}
        disabled={!editor.can().chain().focus().toggleItalic().run()}
        icon={<Italic size={15} />}
      />
      <ToolbarButton
        tooltip="Underline"
        isActive={editor.isActive('underline')}
        onClick={() => editor.chain().focus().toggleUnderline().run()}
        disabled={!editor.can().chain().focus().toggleUnderline().run()}
        icon={<UnderlineIcon size={15} />}
      />
      <ToolbarButton
        tooltip="Strikethrough"
        isActive={editor.isActive('strike')}
        onClick={() => editor.chain().focus().toggleStrike().run()}
        disabled={!editor.can().chain().focus().toggleStrike().run()}
        icon={<Strikethrough size={15} />}
      />

      <div className="w-px h-5 bg-rose-200 mx-1" />

      <ToolbarButton
        tooltip="Undo"
        onClick={() => editor.chain().focus().undo().run()}
        disabled={!editor.can().chain().focus().undo().run()}
        icon={<Undo size={15} />}
      />
      <ToolbarButton
        tooltip="Redo"
        onClick={() => editor.chain().focus().redo().run()}
        disabled={!editor.can().chain().focus().redo().run()}
        icon={<Redo size={15} />}
      />
    </div>
  )
}

function ToolbarButton({
  icon,
  tooltip,
  isActive = false,
  onClick,
  disabled = false
}: {
  icon: React.ReactNode,
  tooltip: string,
  isActive?: boolean,
  onClick: () => void,
  disabled?: boolean
}) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className={`h-7 w-7 text-rose-500 hover:text-rose-700 hover:bg-rose-100 transition-colors ${
            isActive ? 'bg-rose-100 text-rose-700 shadow-[0_0_12px_rgba(232,121,160,0.15)]' : ''
          }`}
          onClick={onClick}
          disabled={disabled}
        >
          {icon}
        </Button>
      </TooltipTrigger>
      <TooltipContent side="bottom" className="bg-white border-rose-200 text-rose-700 shadow-md">
        <p className="text-xs font-[family-name:var(--font-dm-sans)]">{tooltip}</p>
      </TooltipContent>
    </Tooltip>
  )
}
