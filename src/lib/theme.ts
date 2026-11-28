// Theme helpers: data-theme on <html> overrides the OS setting; the choice is remembered.
export function isDarkTheme(): boolean {
  const t = document.documentElement.dataset.theme
  if (t === 'dark') return true
  if (t === 'light') return false
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

export function setTheme(dark: boolean) {
  document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  try { localStorage.setItem('sa-theme', dark ? 'dark' : 'light') } catch { /* storage unavailable */ }
  window.dispatchEvent(new CustomEvent('sa-theme'))
}

export function onThemeChange(cb: (dark: boolean) => void): () => void {
  const mq = window.matchMedia('(prefers-color-scheme: dark)')
  const fire = () => cb(isDarkTheme())
  mq.addEventListener('change', fire)
  window.addEventListener('sa-theme', fire)
  return () => { mq.removeEventListener('change', fire); window.removeEventListener('sa-theme', fire) }
}

export function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}
