import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { transformSkinCss } from '../src/core/css-safety/transform.ts'

interface ReadingSurfaceCase {
  id: string
  mode: string
  surfaceVar: string
  raisedVar: string
  surface: string
  raised: string
  ink: string
  muted: string
}

const CASES: ReadingSurfaceCase[] = [
  { id: 'whale-fantasy', mode: 'dark', surfaceVar: '--ff-surface-solid', raisedVar: '--ff-surface-raised', surface: '#0a1020fc', raised: '#142847fc', ink: '#E8F1FF', muted: '#8FA8CC' },
  { id: 'whale-song', mode: 'light', surfaceVar: '--ws-reading-surface', raisedVar: '--ws-reading-raised', surface: '#f0f6fcfc', raised: '#e5f0f9fc', ink: '#0a1e4a', muted: '#16315f' },
  { id: 'whale-song', mode: 'dark', surfaceVar: '--ws-reading-surface', raisedVar: '--ws-reading-raised', surface: '#12244cfc', raised: '#172c58fc', ink: '#d8e5f5', muted: '#a5b3da' },
  { id: 'xinghai-heart', mode: 'dark', surfaceVar: '--xh-surface-solid', raisedVar: '--xh-surface-raised', surface: '#081a3cfc', raised: '#122a55fc', ink: '#e9f2fb', muted: '#9db8d6' },
]

const SECONDARY_SELECTORS = [
  "body [data-dockkit-content]",
  "body [role='dialog']",
  "body [aria-modal='true']",
  'body .dsh-timeline',
  'body .timeline-summary',
]

function cssFor(id: string): string {
  return readFileSync(new URL(`../skins/${id}/patches.css`, import.meta.url), 'utf8')
}

function block(css: string, selector: string, last = false): string {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const matches = [...css.matchAll(new RegExp('^' + escaped + ' \\{', 'gm'))]
  const match = last ? matches.at(-1) : matches[0]
  expect(match, 'rule not found: ' + selector).toBeDefined()
  const start = css.indexOf('{', match!.index)
  return css.slice(start + 1, css.indexOf('}', start))
}

function channel(value: number): number {
  const c = value / 255
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
}

function luminance(hex: string): number {
  const rgb = hex.slice(0, 7)
  const match = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(rgb)
  if (match === null) throw new Error('not a hex colour: ' + hex)
  return 0.2126 * channel(parseInt(match[1]!, 16))
    + 0.7152 * channel(parseInt(match[2]!, 16))
    + 0.0722 * channel(parseInt(match[3]!, 16))
}

function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number]
  return (hi + 0.05) / (lo + 0.05)
}

function alpha(hex: string): number {
  expect(hex).toMatch(/^#[0-9a-f]{6}[0-9a-f]{2}$/i)
  return parseInt(hex.slice(-2), 16) / 255
}

describe('secondary reading surfaces', () => {
  it.each(CASES)('$id $mode: keeps docks, dialogs, timeline roots and report cards opaque', (entry) => {
    // Given the shipped patched stylesheet for one theme variant
    const css = cssFor(entry.id)
    const surface = lastOrCurrent(css, entry)
    const raised = block(css, 'body .timeline-task-card', true)
    // When its reading-surface declarations are inspected
    // Then the tokens are near opaque and every secondary surface consumes them
    expect(alpha(entry.surface)).toBeGreaterThanOrEqual(0.985)
    expect(alpha(entry.raised)).toBeGreaterThanOrEqual(0.985)
    expect(surface).toContain(`${entry.surfaceVar}: ${entry.surface};`)
    expect(surface).toContain(`${entry.raisedVar}: ${entry.raised};`)
    const secondary = block(css, SECONDARY_SELECTORS.join(',\n'), true)
    expect(secondary).toContain(`background-color: var(${entry.surfaceVar}) !important;`)
    expect(secondary).not.toContain('data-conversation')
    expect(block(css, 'body [data-pane=\'details\']::before', true)).toContain(
      `background-color: var(${entry.surfaceVar}) !important;`,
    )
    expect(block(css, 'body .timeline-task-card', true)).toContain(
      `background-color: var(${entry.raisedVar}) !important;`,
    )
  })

  it.each(CASES)('$id $mode: keeps primary and secondary text legible on each surface', (entry) => {
    // Given the opaque reading surfaces and the skin's text palette
    const surfaces = [entry.surface, entry.raised]
    // When contrast is computed against both ink levels
    for (const surface of surfaces) {
      expect(contrast(surface, entry.ink), 'primary ink on ' + surface).toBeGreaterThanOrEqual(10)
      expect(contrast(surface, entry.muted), 'secondary ink on ' + surface).toBeGreaterThanOrEqual(6)
    }
  })

  it.each([...new Set(CASES.map(entry => entry.id))])('%s: survives serve-time scoping with the new reading surfaces intact', (id) => {
    // Given the stylesheet the skin center serves scoped to a skin root
    const { code } = transformSkinCss(cssFor(id), { skinId: id, filename: 'patches.css' })
    // When the transformed rules are inspected
    // Then the reading surfaces remain scoped under the requested skin root
    expect(code).toMatch(new RegExp(`html\\[data-dsh-skin=["']?${id}["']?\\]`))
    expect(code).toContain('.dsh-timeline')
    expect(code).toContain('[data-dockkit-content]')
  })
})

function lastOrCurrent(css: string, entry: ReadingSurfaceCase): string {
  if (entry.mode === 'dark' && entry.id === 'whale-song') {
    return block(css, 'body[data-ds-dark-theme]', true)
  }
  return block(css, 'body', true)
}
