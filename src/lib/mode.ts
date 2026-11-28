import { modes, type ModeId } from '../data/content'

// The art mode is stored on <html data-mode="…"> and remembered for the visitor.
export function getMode(): ModeId {
  const m = document.documentElement.dataset.mode as ModeId | undefined
  return m && modes.some((x) => x.id === m) ? m : 'ajrakh'
}
export function setMode(m: ModeId) {
  document.documentElement.dataset.mode = m
  try { localStorage.setItem('sa-mode', m) } catch { /* storage unavailable */ }
  window.dispatchEvent(new CustomEvent('sa-mode'))
}
export function onModeChange(cb: (m: ModeId) => void): () => void {
  const fire = () => cb(getMode())
  window.addEventListener('sa-mode', fire)
  return () => window.removeEventListener('sa-mode', fire)
}
export const modeBg = (m: ModeId) => `art/bg/${modes.find((x) => x.id === m)!.bg}.webp`
