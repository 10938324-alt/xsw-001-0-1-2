const STORAGE_KEY = 'village-swap-board'

export function loadState(fallbackState) {
  const raw = window.localStorage.getItem(STORAGE_KEY)

  if (!raw) {
    return fallbackState
  }

  try {
    const parsed = JSON.parse(raw)
    return {
      items: Array.isArray(parsed.items) ? parsed.items : fallbackState.items,
      villagers: Array.isArray(parsed.villagers) ? parsed.villagers : fallbackState.villagers,
      reviews: Array.isArray(parsed.reviews) ? parsed.reviews : fallbackState.reviews,
      intents: Array.isArray(parsed.intents) ? parsed.intents : fallbackState.intents
    }
  } catch {
    return fallbackState
  }
}

export function saveState(state) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}
