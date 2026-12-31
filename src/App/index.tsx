import { lazy, Suspense } from 'react'
import type { AccessRole } from '../access'
import type { TourState } from '../components/AuthGate'
import { steps, stepsBeforeStart, tourDayState } from '../components/CalendarTour/steps'
import { CalendarTour } from '../components/CalendarTour'
import { AdventRoom } from '../components/AdventRoom'
import { CalendarDialog } from '../components/CalendarDialog'
import { PrimaryButton } from '../ui/PrimaryButton'
import { Actions, SecondaryButton } from '../components/DayPreview/styles'
import { DayPreview } from '../components/DayPreview'
import { GamePage } from '../components/GamePage'
import { Postcard } from '../components/Postcard'
import { CalendarIcon } from '../components/CalendarIcon'
import { DayList } from '../components/DayList'
import { PostcardCollection } from '../components/PostcardCollection'
import { Coupons } from '../components/Coupons'
import { WrappedButton, CollectionButton, CouponsButton, InfoButton, ViewButton } from './styles'
import { games } from '../games/registry'
import { decemberDate } from '../calendar/dates'
import { useSiteUpdates } from '../calendar/useSiteUpdates'
import { useCalendarDays } from '../calendar/useCalendarDays'
import { useProgress } from '../calendar/useProgress'
import { useNavigation } from '../calendar/navigation'

import { getDayState } from '../calendar/dayState'
import { dayNumbers, days, type DayNumber, type PostcardContent } from '../calendar/days'

const AdventWrapped = lazy(() => import('../components/AdventWrapped'))

export default function App({ role, onOpenWelcome, onSignOut, tour, entering }: {
  entering: boolean
  tour: TourState
  role: AccessRole
  onOpenWelcome: () => void
  onSignOut: () => void
}) {
  const { availableDay, currentDay } = useCalendarDays(role)
  const { wonDays, markWon } = useProgress()
  const {
    hash, openWrapped, collection, day, selected, selectedDay, screen, listView: fromList, navigate, toggleView,
    returnToCalendar, goToRoom, openCollection, closePicture, coupons, openCoupons, closeCoupons,
  } = useNavigation(availableDay)
  const collected = dayNumbers.filter(number => {
    const { ready, postcardAvailable } = stateForDay(number)
    return ready && postcardAvailable
  })
  const showCollection = collection && collected.length > 0
  const tickets = collected.flatMap(day => {
    const { coupon }: PostcardContent = days[day].postcard
    return coupon ? [{ day, message: coupon }] : []
  })
  const couponDialog = coupons && tickets.length > 0 && <Coupons tickets={tickets} onClose={closeCoupons} />
  const albumFull = collected.length === dayNumbers.length
  const showingWrapped = hash === '#wrapped' && albumFull && tour.index === null
  useSiteUpdates(role, !showingWrapped && !couponDialog && !entering && tour.index === null && !selectedDay && !showCollection)
  const completed = wonDays.has(day)
  function stateForDay(number: DayNumber) {
    return getDayState(number, availableDay, currentDay, wonDays, role)
  }
  const postcardAvailable = selected && stateForDay(selected).postcardAvailable
  const showingPostcard = screen === 'postcard' && postcardAvailable

  const returnToGame = showingPostcard && window.history.state?.returnToGame === true

  if (selectedDay && (screen === 'game' || returnToGame)) {
    if (entering) return null
    const { Component, layout } = games[selectedDay.game]
    return (
      <GamePage key={day} layout={layout} backLabel={fromList ? 'К списку дней' : 'В гостиную'} date={decemberDate(day)} onBack={returnToCalendar}>
        <Suspense fallback={<p role="status">Загрузка игры…</p>}>
          <Component role={role} completed={completed} onWin={() => markWon(day)} onPostcard={postcardAvailable ? () => navigate('postcard', day, true) : undefined} />
        </Suspense>
        {returnToGame && (
          <CalendarDialog screen="postcard" onClose={() => window.history.back()}>
            <Postcard {...selectedDay.postcard} game={selectedDay.game} onCoupons={openCoupons} />
            <Actions>
              <PrimaryButton type="button" onClick={() => window.history.back()}>К игре</PrimaryButton>
              <SecondaryButton type="button" onClick={goToRoom}>В гостиную</SecondaryButton>
            </Actions>
          </CalendarDialog>
        )}
        {couponDialog}
      </GamePage>
    )
  }

  if (showingWrapped) {
    if (entering) return null
    return <Suspense fallback={<p role="status">Открываем декабрь…</p>}>
      <AdventWrapped won={wonDays} role={role} onClose={returnToCalendar} />
    </Suspense>
  }

  if (showCollection) {
    const pictureDay = collected.find(number => number === collection.day)
    return <PostcardCollection onWrapped={albumFull ? openWrapped : undefined} collected={collected} onBack={returnToCalendar}
      pictureDay={entering ? undefined : pictureDay} picture={collection.preview ? 'preview' : 'postcard'}
      onOpen={openCollection} onClose={closePicture} />
  }

  const tourSteps = availableDay === 0 ? stepsBeforeStart : steps
  const tourIndex = selectedDay || tour.index === null ? null : Math.min(tour.index, tourSteps.length - 1)
  const listView = tourIndex === null ? fromList : tourSteps[tourIndex].screen === 'list'
  return (
    <>
      <ViewButton data-tour="view" type="button" onClick={toggleView} aria-label={listView ? 'В гостиную' : 'Список дней'} title={listView ? 'В гостиную' : 'Список дней'}>
        <CalendarIcon name={listView ? 'room' : 'list'} />
      </ViewButton>
      {!listView && tourIndex === null && collected.length > 0 && (
        <CollectionButton type="button" onClick={() => openCollection()} aria-label="Коллекция открыток" title="Коллекция открыток">
          <CalendarIcon name="collection" />
        </CollectionButton>
      )}
      {!listView && tourIndex === null && tickets.length > 0 && (
        <CouponsButton type="button" onClick={openCoupons} aria-label="Купоны" title="Купоны" aria-haspopup="dialog">
          <CalendarIcon name="coupons" />
        </CouponsButton>
      )}
      {!listView && tourIndex === null && albumFull && (
        <WrappedButton type="button" onClick={openWrapped}>✦ Итоги</WrappedButton>
      )}
      <InfoButton data-tour="info" type="button" onClick={onOpenWelcome} aria-label="Приветственная открытка" title="Приветственная открытка" aria-haspopup="dialog">
        i
      </InfoButton>
      {listView ? (
        <DayList stateForDay={stateForDay}
          onPlay={day => navigate('game', day)} onPostcard={day => navigate('postcard', day)} onSignOut={onSignOut} />
      ) : (
        <AdventRoom currentDay={tourIndex === null ? currentDay : null} stateForDay={tourIndex === null ? stateForDay : tourDayState(tourIndex)} onOpenDay={day => navigate('day', day)} />
      )}
      {tourIndex !== null && <CalendarTour steps={tourSteps} index={tourIndex} onChange={tour.onChange} />}
      {selectedDay && (
        <CalendarDialog screen={showingPostcard ? 'postcard' : 'day'} onClose={returnToCalendar}>
          {showingPostcard ? (
            <>
              <Postcard key={day} {...selectedDay.postcard} game={selectedDay.game} onCoupons={openCoupons} />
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
      {couponDialog}
    </>
  )
}
