import { useEffect } from 'react'
import { getCalApi } from '@calcom/embed-react'
import { CalendarDays } from 'lucide-react'
import { booking } from '../../content/site'

const NAMESPACE = 'consultation'

/**
 * Button that opens your Cal.com booking calendar in a popup.
 * Set your link in src/content/site.js → booking.calLink.
 *
 *   <BookCallButton />                                  default label and style
 *   <BookCallButton className="btn btn-sm">Book a call</BookCallButton>
 */
export default function BookCallButton({ className = 'btn', children = 'Book free consultation', icon = true }) {
  // load Cal.com's popup script once the page is in the browser
  useEffect(() => {
    let cancelled = false
    getCalApi({ namespace: NAMESPACE }).then((cal) => {
      if (cancelled) return
      cal('ui', {
        theme: booking.theme,
        layout: 'month_view',
        hideEventTypeDetails: false,
        cssVarsPerTheme: {
          light: { 'cal-brand': booking.brandColor },
          dark: { 'cal-brand': booking.brandColor },
        },
      })
    })
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <button
      type="button"
      className={className}
      data-cal-namespace={NAMESPACE}
      data-cal-link={booking.calLink}
      data-cal-config={JSON.stringify({ layout: 'month_view', theme: booking.theme })}
    >
      {icon && <CalendarDays size={18} aria-hidden="true" />}
      {children}
    </button>
  )
}
