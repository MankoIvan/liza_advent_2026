// A reload would discard wins or records held only in this tab.
export let hasUnsavedProgress = false

export function saveProgress(key: string, value: string) {
  try {
    localStorage.setItem(key, value)
  } catch {
    hasUnsavedProgress = true
  }
}
