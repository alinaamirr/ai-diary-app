import { Extension } from '@tiptap/core'
import { Plugin, PluginKey } from '@tiptap/pm/state'
import type { EditorState, Transaction } from '@tiptap/pm/state'
import { Decoration, DecorationSet } from '@tiptap/pm/view'

export const autocompletePluginKey = new PluginKey<{ suggestion: string; decorations: DecorationSet }>(
  'autocomplete',
)

export interface AutocompleteOptions {
  onAccept?: () => void
}

declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    autocomplete: {
      setSuggestion: (suggestion: string) => ReturnType
      clearSuggestion: () => ReturnType
    }
  }
}

function buildDecorations(state: EditorState, suggestion: string): DecorationSet {
  if (!suggestion || !state.selection.empty) {
    return DecorationSet.empty
  }

  const { from } = state.selection

  return DecorationSet.create(state.doc, [
    Decoration.widget(
      from,
      () => {
        const span = document.createElement('span')
        span.className = 'autocomplete-ghost'
        span.textContent = suggestion
        span.setAttribute('data-autocomplete', 'true')
        return span
      },
      { side: 1, key: `autocomplete-${suggestion}` },
    ),
  ])
}

export function setAutocompleteSuggestion(
  editor: { view: { state: EditorState; dispatch: (tr: Transaction) => void } },
  suggestion: string,
) {
  const { view } = editor
  view.dispatch(view.state.tr.setMeta(autocompletePluginKey, { suggestion }))
}

export function clearAutocompleteSuggestion(
  editor: { view: { state: EditorState; dispatch: (tr: Transaction) => void } },
) {
  setAutocompleteSuggestion(editor, '')
}

export const AutocompleteExtension = Extension.create<AutocompleteOptions>({
  name: 'autocomplete',

  addOptions() {
    return {
      onAccept: undefined,
    }
  },

  addCommands() {
    return {
      setSuggestion:
        (suggestion: string) =>
        ({ editor }) => {
          setAutocompleteSuggestion(editor, suggestion)
          return true
        },
      clearSuggestion:
        () =>
        ({ editor }) => {
          clearAutocompleteSuggestion(editor)
          return true
        },
    }
  },

  addProseMirrorPlugins() {
    const extension = this

    return [
      new Plugin<{ suggestion: string; decorations: DecorationSet }>({
        key: autocompletePluginKey,
        state: {
          init: (_, state) => ({
            suggestion: '',
            decorations: DecorationSet.empty,
          }),
          apply(tr, pluginState, _oldState, newState) {
            let { suggestion } = pluginState

            const meta = tr.getMeta(autocompletePluginKey) as { suggestion: string } | undefined
            if (meta !== undefined) {
              suggestion = meta.suggestion
            } else if (tr.docChanged) {
              suggestion = ''
            }

            return {
              suggestion,
              decorations: buildDecorations(newState, suggestion),
            }
          },
        },
        props: {
          decorations(state) {
            return autocompletePluginKey.getState(state)?.decorations ?? DecorationSet.empty
          },
          handleKeyDown(view, event) {
            const pluginState = autocompletePluginKey.getState(view.state)
            const suggestion = pluginState?.suggestion

            if (event.key === 'Tab' && suggestion) {
              event.preventDefault()
              const { from } = view.state.selection

              view.dispatch(
                view.state.tr
                  .insertText(suggestion, from)
                  .setMeta(autocompletePluginKey, { suggestion: '' }),
              )

              extension.options.onAccept?.()
              return true
            }

            if (suggestion && event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
              view.dispatch(view.state.tr.setMeta(autocompletePluginKey, { suggestion: '' }))
            }

            return false
          },
        },
      }),
    ]
  },
})
