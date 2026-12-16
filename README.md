# paperscript-editor

A code editor for [PaperScript](http://paperjs.org/tutorials/getting-started/working-with-paper-js/), built on CodeMirror 6. Completion, hints, hover and type checking come from TypeScript's language service, which runs in a worker and reads the declarations of Paper.js. It understands PaperScript's operators on points, sizes and colors, and its globals and handlers.

```js
import { createEditor } from 'paperscript-editor'

const editor = createEditor(document.querySelector('.editor'), {
  code: 'var path = new Path.Circle(view.center, 50)',
  declarations: 'https://unpkg.com/paper@0.17.0/dist/paper.d.ts',
  onChange(code) {}
})
```

## Options

- `code`: the code to edit.
- `declarations`: the declarations of Paper.js, either as the url of their entry file, from where the files that it imports are loaded too, or as `{ files, entry }` with the contents of the files by their paths and the path of the entry.
- `globals`: the texts of declarations of further globals that the host of the scripts adds. Global variables that are named like handlers are handlers, e.g. `declare var onEditOptions: (() => void) | null`.
- `readOnly`: whether the code can only be read.
- `breakpoints`: the indices of the lines with breakpoints. If given, the line numbers toggle breakpoints, and `onBreakpointsChange` receives the indices when they change.
- `tabSize`: the amount of spaces to indent with, 2 by default.
- `keys`: functions to call for keys, e.g. `{ 'Mod-e': run }`.
- `extensions`: further extensions for CodeMirror.
- `onChange`: called with the code when it changes.

## Editor

`createEditor()` returns an object with `getCode()`, `setCode(code)` to open another script with an undo history of its own, `setDeclarations(declarations, globals)` to set these once they have loaded, `setReadOnly(readOnly)`, `setErrors(errors)` for errors of running the code as `{ line, column, message }`, `focus()`, `blur()` and `destroy()`, along with CodeMirror's `view`.

## Colors

The colors are those of the Lehni Syntax Light theme. Change them through css variables on the editor's parent or above:

`--editor-background`, `--editor-text`, `--editor-selection`, `--editor-cursor`, `--editor-active-line`, `--editor-gutter-background`, `--editor-gutter-text`, `--editor-gutter-active-text`, `--editor-gutter-border`, `--editor-breakpoint`, `--editor-tooltip-background`, `--editor-tooltip-text`, `--editor-tooltip-border`, and for the code `--editor-keyword`, `--editor-operator`, `--editor-separator`, `--editor-number`, `--editor-string`, `--editor-regexp`, `--editor-comment`, `--editor-parameter`, `--editor-function`, `--editor-type`, `--editor-self`, `--editor-invalid`.

The font and its size are inherited from the parent element.

## Development

`npm run build` builds the worker into `dist/worker.js`, along with TypeScript and its lib files. The other modules are used as they are. `npm test` tests the language service in Node.js.

To release a version, run `npm version patch` (or `minor`, `major`) and `git push --follow-tags`. The Release workflow then publishes the tag to npm.
