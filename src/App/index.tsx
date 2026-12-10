import { Suspense } from 'react'
import type { AccessRole } from '../access'
import { AdventRoom } from '../components/AdventRoom'
import { CalendarDialog } from '../components/CalendarDialog'
import { PrimaryButton } from '../ui/PrimaryButton'
import { Actions, SecondaryButton } from '../components/DayPreview/styles'
import { DayPreview } from '../components/DayPreview'
import { GamePage } from '../components/GamePage'
import { Postcard } from '../components/Postcard'
import { CalendarIcon } from '../components/CalendarIcon'
import { DayList } from '../components/DayList'
import { InfoButton, ViewButton } from './styles'
import { games } from '../games/registry'
import { decemberDate } from '../calendar/dates'
import { useCalendarDays } from '../calendar/useCalendarDays'
import { useProgress } from '../calendar/useProgress'
import { useNavigation } from '../calendar/navigation'

export default function App({ role, onOpenWelcome, onSignOut }: {
  role: AccessRole
  onOpenWelcome: () => void
  onSignOut: () => void
}) {
  const { availableDay, currentDay } = useCalendarDays(role)
  const { wonDays, markWon } = useProgress()
  const { day, selectedDay, screen, listView, navigate, toggleView, returnToCalendar, goToRoom } = useNavigation(availableDay)
  const completed = wonDays.has(day)
  function canOpenPostcard(day: number) {
    return day <= availableDay && (role === 'admin' || wonDays.has(day))
  }
  const postcardAvailable = canOpenPostcard(day)
  const showingPostcard = screen === 'postcard' && postcardAvailable

  const returnToGame = showingPostcard && window.history.state?.returnToGame === true

  if (selectedDay && (screen === 'game' || returnToGame)) {
    const { Component, layout } = games[selectedDay.game]
    return (
      <GamePage key={day} layout={layout} backLabel={listView ? 'К списку дней' : 'В гостиную'} date={decemberDate(day)} onBack={returnToCalendar}>
        <Suspense fallback={<p role="status">Загрузка игры…</p>}>
          <Component role={role} completed={completed} onWin={() => markWon(day)} onPostcard={postcardAvailable ? () => navigate('postcard', day, true) : undefined} />
        </Suspense>
        {returnToGame && (
          <CalendarDialog screen="postcard" onClose={() => window.history.back()}>
            <Postcard {...selectedDay.postcard} game={selectedDay.game} />
            <Actions>
              <PrimaryButton type="button" onClick={() => window.history.back()}>К игре</PrimaryButton>
              <SecondaryButton type="button" onClick={goToRoom}>В гостиную</SecondaryButton>
            </Actions>
          </CalendarDialog>
        )}
      </GamePage>
    )
  }

  return (
    <>
      <ViewButton type="button" onClick={toggleView} aria-label={listView ? 'В гостиную' : 'Список дней'} title={listView ? 'В гостиную' : 'Список дней'}>
        <CalendarIcon name={listView ? 'room' : 'list'} />
      </ViewButton>
      <InfoButton type="button" onClick={onOpenWelcome} aria-label="Приветственная открытка" title="Приветственная открытка" aria-haspopup="dialog">
        i
      </InfoButton>
      {listView ? (
        <DayList canOpenPostcard={canOpenPostcard} availableDay={availableDay} currentDay={currentDay} wonDays={wonDays} showAllGameIcons={role === 'admin'}
          onPlay={day => navigate('game', day)} onPostcard={day => navigate('postcard', day)} onSignOut={onSignOut} />
      ) : (
        <AdventRoom activeDay={availableDay} currentDay={currentDay} wonDays={wonDays} showAllGameIcons={role === 'admin'} onOpenDay={day => navigate('day', day)} />
      )}
      {selectedDay && (
        <CalendarDialog screen={showingPostcard ? 'postcard' : 'day'} onClose={returnToCalendar}>
          {showingPostcard ? (
            <>
              <Postcard key={day} {...selectedDay.postcard} game={selectedDay.game} />
              <PrimaryButton type="button" onClick={() => navigate('day', day)}>К карточке дня</PrimaryButton>
            </>
          ) : (
            <DayPreview
              day={day}
              game={selectedDay.game}
              date={decemberDate(day)}
              completed={completed}
              onPlay={() => navigate('game', day)}
              onPostcard={postcardAvailable ? () => navigate('postcard', day) : undefined}
            />
          )}
        </CalendarDialog>
      )}
    </>
  )
}
