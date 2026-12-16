import { EditorView } from '@codemirror/view'
import { HighlightStyle, syntaxHighlighting } from '@codemirror/language'
import { tags } from '@lezer/highlight'

// The colors of the Lehni Syntax Light theme for VS Code. Hosts change them
// and those of the editor below through the css variables `--editor-…`, set
// on the editor's parent or above.
const highlightStyle = HighlightStyle.define([
  { tag: tags.keyword, color: 'var(--editor-keyword, #fa8d3e)' },
  { tag: tags.operator, color: 'var(--editor-operator, #ed9366)' },
  { tag: [tags.number, tags.bool, tags.null, tags.atom], color: 'var(--editor-number, #ff9940)' },
  { tag: tags.string, color: 'var(--editor-string, #86b300)' },
  { tag: [tags.regexp, tags.escape], color: 'var(--editor-regexp, #4cbf99)' },
  { tag: tags.comment, color: 'var(--editor-comment, #abb0b6)', fontStyle: 'italic' },
  { tag: tags.derefOperator, color: 'var(--editor-operator, #ed9366)' },
  { tag: tags.local(tags.variableName), color: 'var(--editor-parameter, #a37acc)' },
  {
    tag: [
      tags.function(tags.variableName),
      tags.function(tags.propertyName),
      tags.function(tags.definition(tags.variableName)),
      tags.className
    ],
    color: 'var(--editor-function, #f2ae49)'
  },
  { tag: tags.typeName, color: 'var(--editor-type, #399ee6)' },
  { tag: tags.self, color: 'var(--editor-self, #55b4d4)', fontStyle: 'italic' },
  { tag: tags.separator, color: 'var(--editor-separator, #6c7680b3)' },
  { tag: tags.invalid, color: 'var(--editor-invalid, #f51818)' }
])

// The chevron of lines that can be folded, pointing down:
const chevron = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 8">' +
  '<path d="M1 2.5l3 3 3-3" fill="none" stroke="#000" stroke-width=".8"/></svg>'
)}`

export const theme = [
  syntaxHighlighting(highlightStyle),
  EditorView.theme({
    '&': {
      height: '100%',
      color: 'var(--editor-text, #6c7680)',
      backgroundColor: 'var(--editor-background, #fff)'
    },
    '&.cm-focused': {
      outline: 'none'
    },
    '.cm-scroller': {
      fontFamily: 'inherit',
      lineHeight: 'inherit'
    },
    '.cm-gutters': {
      color: 'var(--editor-gutter-text, #a0a0a0)',
      backgroundColor: 'var(--editor-gutter-background, #fff)',
      borderRight: '1px solid var(--editor-gutter-border, #ddd)'
    },
    '.cm-gutter-lint': {
      position: 'relative',
      zIndex: 1,
      width: '18px'
    },
    '.cm-gutter-lint .cm-gutterElement': {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 0
    },
    '.cm-gutter-lint .cm-lint-marker': {
      width: '12px',
      height: '12px'
    },
    '.cm-foldGutter .cm-gutterElement': {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'flex-end',
      width: '21px',
      paddingRight: '5px',
      color: '#666',
      cursor: 'pointer'
    },
    '.cm-foldGutter .cm-gutterElement:hover': {
      color: '#000'
    },
    '.cm-foldGutter span': {
      flex: 'none',
      width: '10px',
      height: '10px',
      backgroundColor: 'currentColor',
      mask: `url('${chevron}') center / contain no-repeat`
    },
    '.cm-foldGutter .cm-fold-closed': {
      transform: 'rotate(-90deg)'
    },
    '.cm-foldPlaceholder': {
      margin: '0 3px',
      padding: '0 4px',
      color: '#666',
      backgroundColor: '#e8e8e8',
      border: 'none',
      borderRadius: '3px'
    },
    '.cm-activeLine': {
      backgroundColor: 'var(--editor-active-line, #f5f5f5)'
    },
    '.cm-activeLineGutter': {
      color: 'var(--editor-gutter-active-text, #333)',
      backgroundColor: 'var(--editor-active-line, #f5f5f5)'
    },
    '&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground': {
      backgroundColor: 'var(--editor-selection, Highlight)'
    },
    '.cm-selectionBackground': {
      backgroundColor: '#eee'
    },
    '.cm-cursor': {
      borderLeft: '2px solid var(--editor-cursor, #7c7c7c)'
    },
    '&.cm-focused .cm-matchingBracket': {
      backgroundColor: 'transparent',
      outline: '1px solid #b6b6b6'
    },
    '.cm-selectionMatch': {
      backgroundColor: 'transparent',
      outline: '1px solid var(--editor-selection, Highlight)'
    },
    '.cm-tooltip': {
      color: 'var(--editor-tooltip-text, #333)',
      maxWidth: '480px',
      border: '1px solid var(--editor-tooltip-border, #c4c4c4)',
      borderRadius: '4px',
      backgroundColor: 'var(--editor-tooltip-background, #fcfcfc)',
      boxShadow: '0 2px 10px rgba(0, 0, 0, 0.15)',
      overflow: 'hidden'
    },
    '.cm-tooltip-documentation': {
      padding: '5px 9px'
    },
    // The list of completions, and the documentation beside it:
    '.cm-tooltip.cm-tooltip-autocomplete': {
      overflow: 'visible'
    },
    '.cm-tooltip.cm-tooltip-autocomplete > ul': {
      minWidth: '180px',
      padding: '3px',
      borderRadius: '4px',
      fontFamily: 'inherit'
    },
    '.cm-tooltip.cm-tooltip-autocomplete > ul > li': {
      padding: '1px 8px 1px 3px',
      borderRadius: '3px'
    },
    '.cm-tooltip.cm-tooltip-autocomplete > ul > li[aria-selected]': {
      color: 'inherit',
      backgroundColor: 'var(--editor-selection, Highlight)'
    },
    '.cm-completionIcon': {
      width: '1.2em',
      paddingRight: '0.5em',
      opacity: 0.45
    },
    '.cm-completionMatchedText': {
      fontWeight: 'bold',
      textDecoration: 'none'
    },
    '.cm-tooltip.cm-completionInfo': {
      margin: '0 6px',
      padding: 0
    },
    '.cm-tooltip-documentation pre': {
      margin: 0,
      whiteSpace: 'pre-wrap',
      fontFamily: 'inherit'
    },
    '.cm-tooltip-documentation p': {
      margin: '4px 0 0',
      whiteSpace: 'pre-wrap',
      color: '#555'
    },
    '.cm-tooltip-documentation p span': {
      fontFamily: 'sans-serif'
    },
    '.cm-tooltip-documentation p code': {
      fontFamily: 'inherit',
      fontSize: '0.9em',
      color: '#333'
    },
    // The overloads of a signature, wrapped with a hanging indent:
    '.cm-tooltip-signatures pre': {
      padding: '1px 0 1px 2ch',
      textIndent: '-2ch',
      color: '#999',
      cursor: 'pointer'
    },
    '.cm-tooltip-signatures pre:hover': {
      color: '#555'
    },
    '.cm-tooltip-signatures pre.cm-tooltip-selected': {
      color: 'inherit',
      cursor: 'default'
    },
    '.cm-tooltip-signatures b': {
      color: 'var(--editor-type, #399ee6)'
    },
    '.cm-tooltip-signatures p': {
      marginTop: '6px',
      borderTop: '1px solid #ddd',
      paddingTop: '4px'
    }
  })
]
