// Each genre gets a stable "spine" colour, so the catalogue reads like a shelf.
const SPINES = ['#1f4a3f', '#6b2f3a', '#2d4a6b', '#7a5a1e', '#4a3a6b', '#3b5e2b', '#8a3b1f', '#2b5a60']

export function spineFor(name = '') {
  let h = 0
  for (const c of name) h = (h * 31 + c.charCodeAt(0)) >>> 0
  return SPINES[h % SPINES.length]
}
