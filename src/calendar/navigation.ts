import { useEffect, useState } from 'react'
import { days, dayNumbers } from './days'

export function useNavigation(availableDay: number) {
  const [hash, setHash] = useState(() => window.location.hash)
  useEffect(() => {
    function syncHash() {
      setHash(window.location.hash)
    }

    window.addEventListener('popstate', syncHash)
    window.addEventListener('hashchange', syncHash)
    return () => {
      window.removeEventListener('popstate', syncHash)
      window.removeEventListener('hashchange', syncHash)
    }
  }, [])

  const collection = /^#collection(?:-(\d+)-(preview|postcard))?$/.exec(hash)
  const coupons = hash === '#coupons'
  const route = /^#(game|postcard|day)-(\d+)$/.exec(coupons ? window.history.state?.couponOrigin : hash)
  const day = Number(route?.[2])
  const selected = dayNumbers.find(number => number === day && day <= availableDay)
  const selectedDay = selected && days[selected]
  const listView = hash === '#list' || Boolean(hash && window.history.state?.fromList)

  function toggleView() {
    const nextHash = listView ? '' : '#list'
    window.history.replaceState(null, '', window.location.pathname + window.location.search + nextHash)
    setHash(nextHash)
  }

  function navigate(kind: 'day' | 'game' | 'postcard', day: number, returnToGame?: true) {
    const nextHash = `#${kind}-${day}`
    if (returnToGame) {
      window.history.pushState({ ...window.history.state, returnToGame: true }, '', nextHash)
    } else if (selectedDay) {
      window.history.replaceState(window.history.state, '', nextHash)
    } else {
      window.history.pushState({ fromCalendar: true, fromList: listView }, '', nextHash)
    }
    setHash(nextHash)
  }

  function openCoupons() {
    window.history.pushState({ ...window.history.state, couponOrigin: hash }, '', '#coupons')
    setHash('#coupons')
  }

  function closeCoupons() {
    if (window.history.state?.couponOrigin !== undefined) window.history.back()
    else goToRoom()
  }

  function openWrapped() {
    window.history.pushState({ fromCalendar: true }, '', '#wrapped')
    setHash('#wrapped')
  }

  function openCollection(picture?: string) {
    const nextHash = picture ? `#collection-${picture}` : '#collection'
    window.history.pushState({ fromCollection: Boolean(picture), fromCalendar: !picture }, '', nextHash)
    setHash(nextHash)
  }

  function closePicture() {
    if (window.history.state?.fromCollection) {
      window.history.back()
    } else {
      window.history.replaceState(null, '', '#collection')
      setHash('#collection')
    }
  }

  function goToRoom() {
    window.history.replaceState(null, '', window.location.pathname + window.location.search)
    setHash('')
  }

  function returnToCalendar() {
    if (window.history.state?.fromCalendar) {
      window.history.back()
    } else {
      goToRoom()
    }
  }

  return {
    hash, openWrapped, day, selected, selectedDay, screen: route?.[1], listView, navigate, toggleView, returnToCalendar, goToRoom,
    collection: collection && { day: Number(collection[1]), preview: collection[2] === 'preview' },
    openCollection, closePicture, coupons, openCoupons, closeCoupons,
  }
}
