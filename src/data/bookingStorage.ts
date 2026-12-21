export interface DemoBookingPayload {
  bookingId: string
  selectedDate: string
  selectedDateIso: string
  selectedTime: string
  timezone: string
  timezoneOffsetMinutes: number
  firstName: string
  lastName: string
  workEmail: string
  country: string
  countryCode: string
  phoneNumber: string
  companySize: string
  website: string
}

const BOOKING_STORAGE_KEY = 'skyway_demo_booking_v1'

export function generateBookingId(): string {
  const num = Math.floor(1000 + Math.random() * 9000)
  return `SWG-${num}`
}

export function saveDemoBooking(payload: DemoBookingPayload): void {
  try {
    window.sessionStorage.setItem(BOOKING_STORAGE_KEY, JSON.stringify(payload))
  } catch {
    // Ignore storage quota or private browsing errors
  }
}

export function loadDemoBooking(): DemoBookingPayload | null {
  try {
    const historyState = window.history.state as
      | Partial<DemoBookingPayload>
      | null
    if (
      historyState &&
      typeof historyState === 'object' &&
      typeof historyState.bookingId === 'string' &&
      typeof historyState.selectedDate === 'string' &&
      typeof historyState.selectedTime === 'string'
    ) {
      return historyState as DemoBookingPayload
    }

    const raw = window.sessionStorage.getItem(BOOKING_STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Partial<DemoBookingPayload>
    if (
      parsed &&
      typeof parsed.bookingId === 'string' &&
      typeof parsed.selectedDate === 'string' &&
      typeof parsed.selectedTime === 'string'
    ) {
      return parsed as DemoBookingPayload
    }
    return null
  } catch {
    return null
  }
}
