import ts from 'typescript'
import { LanguageService } from './LanguageService.js'

// TypeScript's lib files for scripts that run in pages, by their names:
const libs = Object.fromEntries(
  Object.entries(
    import.meta.glob(
      [
        '/node_modules/typescript/lib/lib.*.d.ts',
        '!**/lib.webworker.*',
        '!**/lib.scripthost.*'
      ],
      { query: '?raw', import: 'default', eager: true }
    )
  ).map(([path, text]) => [path.split('/').at(-1), text])
)

const service = new LanguageService(libs)

const methods = {
  // Sets the declarations of Paper.js, either as the url of their entry,
  // from where they are loaded along with all the files that it refers to,
  // or as an object with the contents of the `files` by their paths and the
  // path of their `entry`, along with further declarations of the host.
  async setDeclarations(declarations, hostDeclarations) {
    const { files, entry } = typeof declarations === 'string'
      ? await loadDeclarations(declarations)
      : declarations || { files: {}, entry: null }
    service.setDeclarations(files, entry, hostDeclarations)
  }
}

self.onmessage = async ({ data: { id, method, args } }) => {
  try {
    const result = await (methods[method] || service[method]).apply(
      service,
      args
    )
    self.postMessage({ id, result })
  } catch (error) {
    self.postMessage({ id, error: error.message })
  }
}

// Loads the declarations at the given url and all the files that they refer
// to, and returns them as `files` by their paths, with the path of their
// `entry`.
async function loadDeclarations(url) {
  const files = {}
  const getPath = url => `/declarations${new URL(url).pathname}`

  const load = async url => {
    const path = getPath(url)
    if (!(path in files)) {
      files[path] = ''
      // Go on without the files that fail to load, also if offline:
      const response = await fetch(url).catch(() => null)
      if (response?.ok) {
        const text = files[path] = await response.text()
        const { importedFiles, referencedFiles } = ts.preProcessFile(text)
        await Promise.all(
          [...importedFiles, ...referencedFiles]
            .filter(({ fileName }) => /^\.\.?\//.test(fileName))
            .map(({ fileName }) => load(
              // Declarations import each other as `.ts`, `.js` or without
              // an extension:
              new URL(
                fileName.replace(/(\.d)?(\.[jt]s)?$/, '.d.ts'),
                url
              ).href
            ))
        )
      }
    }
  }

  await load(url)
  // Without the entry, there is nothing that `paper` could resolve to:
  const path = getPath(url)
  return { files, entry: files[path] ? path : null }
}
