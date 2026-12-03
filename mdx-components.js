import { useMDXComponents as getThemeComponents } from 'nextra-theme-docs'

// Default components from the docs theme (headings, code blocks, links...)
const themeComponents = getThemeComponents()

export function useMDXComponents(components) {
  return {
    ...themeComponents,
    ...components
  }
}
