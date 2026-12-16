import { useLayoutEffect } from 'react'
import { readAccess, type AccessRole } from '../access'
import { untilMoscowMidnight } from './dates'
import { hasUnsavedProgress } from './storage'

declare const __BUILD_VERSION__: number

const interval = 5 * 60_000
const day = 86_400_000

export function useSiteUpdates(role: AccessRole, inCalendar: boolean) {
  useLayoutEffect(() => {
    if (!inCalendar) return
    if (import.meta.env.DEV && !new URLSearchParams(location.search).has('checkUpdates')) return

    let request: AbortController | undefined
    let midnightTimer: number
    let retry: number

    function safeToUpdate() {
      return !document.hidden && !hasUnsavedProgress && readAccess() === role
        && !/^#(collection|game-|postcard-|day-)/.test(location.hash)
    }

    async function check() {
      if (request || !safeToUpdate()) return
      const controller = new AbortController()
      request = controller
      const timeout = window.setTimeout(() => controller.abort(), 10_000)
      try {
        const response = await fetch(`${import.meta.env.BASE_URL}version.json?t=${Date.now()}`, {
          cache: 'no-store', signal: controller.signal,
        })
        if (!response.ok) return
        const version = (await response.json()).version
        if (!Number.isSafeInteger(version) || version <= __BUILD_VERSION__) return
        if (controller.signal.aborted || !safeToUpdate()) return

        // Give the countdown and the lock animation time to finish.
        const until = untilMoscowMidnight(new Date())
        if (until <= 5000 || day - until < 3000) {
          window.clearTimeout(retry)
          retry = window.setTimeout(check, (until <= 5000 ? until : until - day) + 3000)
          return
        }

        // A CDN can briefly serve the previous HTML after publishing version.json.
        const key = 'advent-update-at'
        const last = Number(sessionStorage.getItem(key))
        if (last && Math.abs(Date.now() - last) < 60_000) return
        sessionStorage.setItem(key, String(Date.now()))
        const url = new URL(location.href)
        url.searchParams.set('adventBuild', String(version))
        location.replace(url)
      } catch {
        // Offline or incomplete deployment. Keep the current page and try again later.
      } finally {
        window.clearTimeout(timeout)
        request = undefined
      }
    }

    function scheduleMidnightCheck() {
      const delay = untilMoscowMidnight(new Date()) - 60_000
      midnightTimer = window.setTimeout(() => {
        void check()
        scheduleMidnightCheck()
      }, delay > 0 ? delay : delay + day)
    }

    void check()
    scheduleMidnightCheck()
    const timer = window.setInterval(check, interval)
    document.addEventListener('visibilitychange', check)
    window.addEventListener('online', check)
    return () => {
      request?.abort()
      window.clearInterval(timer)
      window.clearTimeout(midnightTimer)
      window.clearTimeout(retry)
      document.removeEventListener('visibilitychange', check)
      window.removeEventListener('online', check)
    }
  }, [role, inCalendar])
}
