import type { Extension } from '@codemirror/state'
import type { EditorView } from '@codemirror/view'

/**
 * The declarations of Paper.js: the url of their entry file, from where the
 * files that it imports are loaded too, or the contents of the files by their
 * paths, with the path of their entry.
 */
export type Declarations = string | {
  files: Record<string, string>
  entry: string | null
}

/** An error of running the code, with its line counted from 1. */
export interface EditorError {
  line: number
  column?: number
  message: string
}

export interface EditorOptions {
  /** The code to edit. */
  code?: string
  /**
   * The indices of the lines with breakpoints. If given, the line numbers
   * toggle the breakpoints of their lines.
   */
  breakpoints?: number[]
  declarations?: Declarations
  /**
   * The texts of declarations of further globals that the host of the scripts
   * adds. Global variables that are named like handlers are handlers, e.g.
   * `declare var onEditOptions: (() => void) | null`.
   */
  globals?: string[]
  /** Whether the code can only be read. */
  readOnly?: boolean
  /** The amount of spaces to indent with, 2 by default. */
  tabSize?: number
  /** Functions to call for keys, by their names, e.g. `{ 'Mod-e': run }`. */
  keys?: Record<string, () => void>
  /** Further extensions for CodeMirror. */
  extensions?: Extension
  onChange?: (code: string) => void
  onBreakpointsChange?: (breakpoints: number[]) => void
}

export interface Editor {
  view: EditorView
  getCode(): string
  setCode(code: string): void
  setDeclarations(declarations?: Declarations, globals?: string[]): Promise<void>
  setReadOnly(readOnly: boolean): void
  /** Shows errors of running the code, and moves the cursor to the first. */
  setErrors(errors: EditorError[]): void
  focus(): void
  blur(): void
  destroy(): void
}

/** Creates a code editor for PaperScript inside the given parent element. */
export function createEditor(parent: Element, options?: EditorOptions): Editor
