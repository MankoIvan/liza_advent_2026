import { useEffect, useState } from 'react'
import type { AccessRole } from '../access'
import { decemberDate, defaultPreviewDay, getAvailableDay, windowPositions } from '../calendar'
import { AdventRoom } from '../components/AdventRoom'
import { CalendarDialog } from '../components/CalendarDialog'
import { DateText, PrimaryButton } from '../components/CalendarDialog/styles'
import { DayPreview } from '../components/DayPreview'
import { GamePage } from '../components/GamePage'
import { MemoryGame } from '../components/MemoryGame'
import { MemoryTimes } from '../components/MemoryTimes'
import { Postcard } from '../components/Postcard'
import { dayConfig } from '../dayConfig'
import { readMemoryRecord, saveMemoryRecord } from '../memoryRecord'

type Screen = {
  kind: 'day' | 'hint'
  day: number
}

type GameView = 'game' | 'postcard'

function progressKey(day: number) {
  return `advent-preview-day-${day}`
}

function readProgress() {
  const completed = new Set<number>()
  try {
    for (let day = 1; day <= windowPositions.length; day++) {
      if (localStorage.getItem(progressKey(day)) === 'won') completed.add(day)
    }
  } catch {
    // Local storage may be unavailable in this browser.
  }
  return completed
}

export default function App({ role }: { role: AccessRole }) {
  const [activeDay] = useState(() => {
    if (role === 'admin') return windowPositions.length
    const override = import.meta.env.DEV
      ? new URLSearchParams(window.location.search).get('day') ?? String(defaultPreviewDay)
      : null
    return getAvailableDay(new Date(), override)
  })
  const [wonDays, setWonDays] = useState(readProgress)
  const [memoryBest, setMemoryBest] = useState(readMemoryRecord)
  const [lastRun, setLastRun] = useState<{ day: number; elapsed: number; isRecord: boolean } | null>(null)
  const [screen, setScreen] = useState<Screen | null>(null)
  const [hash, setHash] = useState(() => window.location.hash)
  const selectedDay = screen ? dayConfig[screen.day] : undefined
  const hint = selectedDay?.hint

  useEffect(() => {
    function syncHash() {
      setScreen(null)
      setHash(window.location.hash)
    }

    window.addEventListener('popstate', syncHash)
    return () => window.removeEventListener('popstate', syncHash)
  }, [])

  function openDay(day: number) {
    const config = dayConfig[day]
    if (!config || day > activeDay) return
    setScreen({ kind: role === 'admin' && config.hint ? 'hint' : 'day', day })
  }

  function openGamePage(kind: GameView, day: number) {
    const nextHash = `#${kind}-${day}`
    window.history.pushState({ fromCalendar: true }, '', nextHash)
    setScreen(null)
    setLastRun(null)
    setHash(nextHash)
  }

  function returnToCalendar() {
    if (window.history.state?.fromCalendar) {
      window.history.back()
    } else {
      window.history.replaceState(null, '', window.location.pathname + window.location.search)
      setHash('')
    }
  }

  function completeGame(day: number, elapsed: number) {
    const { best, isRecord } = saveMemoryRecord(elapsed, memoryBest)
    setMemoryBest(best)
    setLastRun({ day, elapsed, isRecord })
    setWonDays((previous) => new Set(previous).add(day))
    try {
      localStorage.setItem(progressKey(day), 'won')
    } catch {
      // The result remains available during this visit.
    }
    const nextHash = `#postcard-${day}`
    window.history.replaceState(window.history.state, '', nextHash)
    setHash(nextHash)
  }

  function closeDialog() {
    setScreen(null)
  }

  const route = /^#(game|postcard)-(\d+)$/.exec(hash)
  const gameDay = Number(route?.[2])
  const gameConfig = dayConfig[gameDay]

  if (gameConfig && gameDay <= activeDay && (route?.[1] === 'game' || wonDays.has(gameDay))) {
    const showingPostcard = route?.[1] === 'postcard'

    return (
      <GamePage key={hash} date={decemberDate(gameDay)} onBack={returnToCalendar}>
        {showingPostcard ? (
          <Postcard
            hint={gameConfig.hint?.text}
            result={memoryBest !== null ? (
              <MemoryTimes
                elapsed={lastRun?.day === gameDay ? lastRun.elapsed : undefined}
                best={memoryBest}
                isRecord={lastRun?.day === gameDay && lastRun.isRecord}
              />
            ) : undefined}
          />
        ) : (
          <MemoryGame
            title={gameConfig.gameTitle}
            bestTime={memoryBest}
            onWin={(elapsed) => completeGame(gameDay, elapsed)}
          />
        )}
      </GamePage>
    )
  }

  return (
    <>
      <AdventRoom activeDay={activeDay} wonDays={wonDays} onOpenDay={openDay} />

      {screen && selectedDay && (
        <CalendarDialog screen={screen.kind} onClose={closeDialog}>
          {screen.kind === 'day' && (
            <DayPreview
              gameTitle={selectedDay.gameTitle}
              date={decemberDate(screen.day)}
              completed={wonDays.has(screen.day) || hint !== undefined}
              onPlay={() => openGamePage('game', screen.day)}
              onGift={hint !== undefined ? () => setScreen({ kind: 'hint', day: screen.day }) : undefined}
              onPostcard={wonDays.has(screen.day) ? () => openGamePage('postcard', screen.day) : undefined}
            />
          )}
          {screen.kind === 'hint' && (
            <>
              <h2 id="dialog-title">Где искать подарок</h2>
              <DateText>{decemberDate(screen.day)} декабря</DateText>
              <p>{hint?.text}</p>
              <PrimaryButton
                type="button"
                onClick={() => setScreen({ kind: 'day', day: screen.day })}
                data-initial-focus
              >
                К игре дня
              </PrimaryButton>
            </>
          )}
        </CalendarDialog>
      )}
    </>
  )
}
