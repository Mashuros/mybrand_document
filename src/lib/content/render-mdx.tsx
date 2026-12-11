import "server-only";

import { compile, run } from "@mdx-js/mdx";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import type { MDXComponents } from "mdx/types";
import { createElement, type ReactElement } from "react";

export async function renderMdx(source: string, components?: MDXComponents): Promise<ReactElement> {
  // MDX can execute JavaScript, so callers must only render reviewed repository content.
  const compiled = String(await compile(source, { outputFormat: "function-body" }));
  const { default: Content } = await run(compiled, {
    Fragment,
    jsx,
    jsxs,
    baseUrl: import.meta.url,
  });
  return createElement(Content, { components });
}
