import assert from 'node:assert/strict'
import { test } from 'node:test'
import { compile, run } from '@mdx-js/mdx'
import * as runtime from 'react/jsx-runtime'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'

test('compiled Markdown/MDX renders with the React server runtime', async () => {
  const compiled = String(await compile('# A note\n\nA **short** body.', { outputFormat: 'function-body' }))
  const { default: Content } = await run(compiled, { ...runtime, baseUrl: import.meta.url })
  const html = renderToStaticMarkup(createElement(Content))

  assert.match(html, /<h1>A note<\/h1>/)
  assert.match(html, /<strong>short<\/strong>/)
})
