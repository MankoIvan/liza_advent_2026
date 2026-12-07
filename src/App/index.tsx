import { useEffect, useState } from 'react'
import type { AccessRole } from '../access'
import { decemberDate, defaultPreviewDay, getCalendarDays, windowPositions } from '../calendar'
import { AdventRoom } from '../components/AdventRoom'
import { CalendarDialog } from '../components/CalendarDialog'
import { PrimaryButton } from '../components/CalendarDialog/styles'
import { DayPreview } from '../components/DayPreview'
import { GamePage } from '../components/GamePage'
import { MemoryGame } from '../components/MemoryGame'
import { readSnakeRecord, saveSnakeRecord } from '../components/SnakeGame/record'
import { target } from '../components/SnakeGame/game'
import { SnakeGame } from '../components/SnakeGame'
import { Postcard } from '../components/Postcard'
import { CalendarIcon } from '../components/CalendarIcon'
import { DayList } from '../components/DayList'
import { ViewButton } from './styles'
import { Game, gameTitles } from '../games'
import { dayConfig } from '../dayConfig'
import { readMemoryRecord, saveMemoryRecord } from '../memoryRecord'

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
  const [{ currentDay, availableDay }] = useState(() => {
    if (role === 'admin') return { currentDay: windowPositions.length, availableDay: windowPositions.length }
    const override = import.meta.env.DEV
      ? new URLSearchParams(window.location.search).get('day') ?? String(defaultPreviewDay)
      : null
    return getCalendarDays(new Date(), override)
  })
  const [wonDays, setWonDays] = useState(readProgress)
  const [snakeBest, setSnakeBest] = useState(readSnakeRecord)
  const [memoryBest, setMemoryBest] = useState(readMemoryRecord)
  const [hash, setHash] = useState(() => window.location.hash)
  useEffect(() => {
    function syncHash() {
      setHash(window.location.hash)
    }

    window.addEventListener('popstate', syncHash)
    return () => window.removeEventListener('popstate', syncHash)
  }, [])

  const listView = hash === '#list' || Boolean(hash && window.history.state?.fromList)

  function toggleView() {
    const nextHash = listView ? '' : '#list'
    window.history.replaceState(null, '', window.location.pathname + window.location.search + nextHash)
    setHash(nextHash)
  }

  function navigate(kind: 'day' | 'game' | 'postcard', day: number) {
    const nextHash = `#${kind}-${day}`
    if (selectedDay) {
      window.history.replaceState(window.history.state, '', nextHash)
    } else {
      window.history.pushState({ fromCalendar: true, fromList: listView }, '', nextHash)
    }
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

  function markWon(day: number) {
    setWonDays((previous) => new Set(previous).add(day))
    try {
      localStorage.setItem(progressKey(day), 'won')
    } catch {
      // The result remains available during this visit.
    }
  }

  const route = /^#(game|postcard|day)-(\d+)$/.exec(hash)
  const day = Number(route?.[2])
  const selectedDay = day <= availableDay ? dayConfig[day] : undefined
  const completed = wonDays.has(day)
  function canOpenPostcard(day: number) {
    return day <= availableDay && (role === 'admin' || wonDays.has(day))
  }
  const openPostcard = canOpenPostcard(day) ? () => navigate('postcard', day) : undefined
  const showingPostcard = route?.[1] === 'postcard' && openPostcard !== undefined

  if (selectedDay && route?.[1] === 'game') {
    return (
      <GamePage key={hash} backLabel={listView ? 'К списку дней' : 'В гостиную'} date={decemberDate(day)} onBack={returnToCalendar}>
        {selectedDay.game === Game.Snake ? (
          <SnakeGame
            completed={completed}
            best={Math.max(snakeBest, completed ? target : 0)}
            onRecord={score => setSnakeBest(saveSnakeRecord(score))}
            onWin={() => markWon(day)}
            onPostcard={openPostcard}
          />
        ) : (
          <MemoryGame
            title={gameTitles[selectedDay.game]}
            previewPostcard={role === 'admin'}
            bestTime={memoryBest}
            onPostcard={openPostcard}
            onWin={elapsed => {
              const { best, isRecord } = saveMemoryRecord(elapsed, memoryBest)
              setMemoryBest(best)
              markWon(day)
              return isRecord
            }}
          />
        )}
      </GamePage>
    )
  }

  return (
    <>
      <ViewButton type="button" onClick={toggleView} aria-label={listView ? 'В гостиную' : 'Список дней'} title={listView ? 'В гостиную' : 'Список дней'}>
        <CalendarIcon name={listView ? 'room' : 'list'} />
      </ViewButton>
      {listView ? (
        <DayList canOpenPostcard={canOpenPostcard} availableDay={availableDay} currentDay={currentDay} wonDays={wonDays}
          onPlay={day => navigate('game', day)} onPostcard={day => navigate('postcard', day)} />
      ) : (
        <AdventRoom activeDay={availableDay} currentDay={currentDay} wonDays={wonDays} onOpenDay={day => navigate('day', day)} />
      )}
      {selectedDay && (
        <CalendarDialog screen={showingPostcard ? 'postcard' : 'day'} onClose={returnToCalendar}>
          {showingPostcard ? (
            <>
              <Postcard {...selectedDay.postcard} />
              <PrimaryButton type="button" onClick={() => navigate('day', day)}>К карточке дня</PrimaryButton>
            </>
          ) : (
            <DayPreview
              day={day}
              gameTitle={gameTitles[selectedDay.game]}
              date={decemberDate(day)}
              completed={completed}
              onPlay={() => navigate('game', day)}
              onPostcard={openPostcard}
            />
          )}
        </CalendarDialog>
      )}
    </>
  )
}
