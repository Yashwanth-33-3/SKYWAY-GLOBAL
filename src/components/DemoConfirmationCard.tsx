import React from 'react'
import { motion } from 'framer-motion'
import {
  Calendar,
  CalendarPlus,
  Check,
  Clock,
  ExternalLink,
  Video,
} from 'lucide-react'
import { DemoBookingPayload } from '../data/bookingStorage'
import { CountryFlag } from './CountryFlag'

interface DemoConfirmationCardProps {
  booking: DemoBookingPayload
  onBackHome: () => void
}

export function buildGoogleCalendarUrl(booking: DemoBookingPayload): string {
  const [yearStr, monthStr, dayStr] = booking.selectedDateIso.split('-')
  const year = parseInt(yearStr, 10)
  const month = parseInt(monthStr, 10) - 1
  const day = parseInt(dayStr, 10)

  const match = booking.selectedTime.match(/^(\d{1,2}):(\d{2})\s(AM|PM)$/i)
  let hours = 10
  let minutes = 0
  if (match) {
    hours = parseInt(match[1], 10)
    minutes = parseInt(match[2], 10)
    const meridiem = match[3].toUpperCase()
    if (meridiem === 'PM' && hours !== 12) hours += 12
    if (meridiem === 'AM' && hours === 12) hours = 0
  }

  const startUtcMs =
    Date.UTC(year, month, day, hours, minutes, 0) -
    booking.timezoneOffsetMinutes * 60 * 1000
  const endUtcMs = startUtcMs + 30 * 60 * 1000

  const toGcalStamp = (ms: number) => {
    const d = new Date(ms)
    const pad = (n: number) => String(n).padStart(2, '0')
    return (
      `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}` +
      `T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}00Z`
    )
  }

  const query = new URLSearchParams({
    action: 'TEMPLATE',
    text: `SKYWAY GLOBAL Demo — ${booking.firstName} ${booking.lastName}`,
    dates: `${toGcalStamp(startUtcMs)}/${toGcalStamp(endUtcMs)}`,
    details: [
      `Booking Reference: #${booking.bookingId}`,
      `30-minute personalized walkthrough of SKYWAY GLOBAL (EOR, Global Payroll, HRIS & Skyway AI).`,
      `Attendee: ${booking.firstName} ${booking.lastName} (${booking.workEmail})`,
      `Team Size: ${booking.companySize} employees`,
      `Target Region: ${booking.country}`,
      `Timezone: ${booking.timezone}`,
    ].join('\n'),
  })

  return `https://calendar.google.com/calendar/render?${query.toString()}`
}

export const DemoConfirmationCard: React.FC<DemoConfirmationCardProps> = ({
  booking,
  onBackHome,
}) => {
  const calendarHref = buildGoogleCalendarUrl(booking)

  return (
    <div className="w-full bg-white border-2 border-[#0F1056]/[0.14] rounded-3xl p-6 sm:p-8 md:p-10 text-center shadow-[0_24px_60px_-15px_rgba(15,16,86,0.12)]">
      {/* 1. Animated Success Icon */}
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{
          type: 'spring',
          stiffness: 260,
          damping: 18,
          delay: 0.08,
        }}
        className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 border border-emerald-200 shadow-[0_0_28px_rgba(16,185,129,0.2)]"
      >
        <Check className="w-8 h-8 text-[#10B981]" strokeWidth={2.5} />
      </motion.div>

      {/* 2. Status Pill */}
      <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 border border-emerald-200 px-3.5 py-1 mb-4">
        <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
        <span className="font-instrument text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
          DEMO CONFIRMED · REF #{booking.bookingId}
        </span>
      </div>

      {/* 3. Headline */}
      <h2 className="font-display text-2xl sm:text-3xl font-extrabold leading-[1.28] tracking-tight text-[#0F1056]">
        {booking.firstName
          ? `You're All Set, ${booking.firstName}!`
          : 'Your Demo Is Scheduled!'}
      </h2>

      {/* 4. Subheadline */}
      <p className="mt-2.5 text-sm sm:text-[15px] text-[#475569] leading-relaxed">
        We&apos;ve booked your 30-minute walkthrough and prepared a calendar
        invite for{' '}
        <span className="text-[#0F1056] font-semibold">{booking.workEmail}</span>.
      </p>

      {/* 5. Highlighted Date & Time Card */}
      <div className="bg-[#F8FAFC] border-2 border-[#6366F1]/25 rounded-2xl p-5 sm:p-6 my-6 text-left">
        <div className="font-instrument text-[11px] font-semibold uppercase tracking-wider text-[#6366F1] mb-4">
          SCHEDULED SESSION
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#6366F1]/10 border border-[#6366F1]/25 text-[#6366F1]">
              <Calendar className="w-4 h-4" />
            </div>
            <div>
              <div className="font-instrument text-[10px] font-semibold uppercase tracking-wider text-[#475569]">
                Date
              </div>
              <div className="mt-0.5 text-sm font-bold text-[#0F1056] leading-snug">
                {booking.selectedDate}
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#6366F1]/10 border border-[#6366F1]/25 text-[#6366F1]">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <div className="font-instrument text-[10px] font-semibold uppercase tracking-wider text-[#475569]">
                Time
              </div>
              <div className="mt-0.5 flex flex-wrap items-baseline gap-x-2 gap-y-0.5 leading-snug">
                <span className="font-instrument text-sm font-bold text-[#0F1056] whitespace-nowrap">
                  {booking.selectedTime}
                </span>
                <span className="font-instrument text-xs font-semibold text-[#6366F1] whitespace-nowrap">
                  {booking.timezone}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="my-4 border-t border-[#0F1056]/10" />

        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-xs text-[#475569]">
          <span className="inline-flex items-center gap-1.5 text-[#0F1056] font-semibold">
            <Video className="w-3.5 h-3.5 text-[#10B981]" />
            <span>30 Minutes · Video Call</span>
          </span>
          <span>
            Attendee:{' '}
            <strong className="text-[#0F1056] font-semibold">
              {booking.firstName} {booking.lastName}
            </strong>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span>Region:</span>
            <CountryFlag
              code={booking.countryCode}
              className="w-4 h-3 rounded-[2px] shrink-0 overflow-hidden shadow-sm ring-1 ring-[#0F1056]/15"
            />
            <strong className="text-[#0F1056] font-semibold">
              {booking.country}
            </strong>
          </span>
        </div>
      </div>

      {/* 6. Compact "What Happens Next" Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-left mb-7">
        <div className="rounded-xl bg-[#F8FAFC] border border-[#0F1056]/10 p-3.5">
          <div className="font-instrument text-[11px] font-semibold uppercase tracking-wider text-[#6366F1]">
            01 / Calendar Invite
          </div>
          <p className="mt-1 text-xs text-[#475569] leading-relaxed">
            Check your mail{' '}
            <a
              href="https://mail.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#6366F1] hover:text-[#4F46E5] underline underline-offset-2 transition-colors"
            >
              inbox
            </a>{' '}
            for the meeting link.
          </p>
        </div>

        <div className="rounded-xl bg-[#F8FAFC] border border-[#0F1056]/10 p-3.5">
          <div className="font-instrument text-[11px] font-semibold uppercase tracking-wider text-[#6366F1]">
            02 / Cost Breakdown
          </div>
          <p className="mt-1 text-xs text-[#475569] leading-relaxed">
            We&apos;ll tailor EOR &amp; payroll pricing for{' '}
            <span className="text-[#0F1056] font-medium">
              {booking.country}
            </span>
            .
          </p>
        </div>

        <div className="rounded-xl bg-[#F8FAFC] border border-[#0F1056]/10 p-3.5">
          <div className="font-instrument text-[11px] font-semibold uppercase tracking-wider text-[#6366F1]">
            03 / Live Walkthrough
          </div>
          <p className="mt-1 text-xs text-[#475569] leading-relaxed">
            Explore EOR, Global Payroll, HRIS &amp; Skyway AI.
          </p>
        </div>
      </div>

      {/* 7. Primary CTA Button */}
      <button
        type="button"
        onClick={onBackHome}
        className="w-full sm:w-auto min-w-[240px] inline-flex items-center justify-center bg-[#6366F1] hover:bg-[#5254e6] text-white rounded-full px-8 py-3.5 text-sm sm:text-base font-semibold shadow-[0_12px_32px_-8px_rgba(99,102,241,0.55)] transition-all duration-200 active:scale-[0.99]"
      >
        Back to Home
      </button>

      {/* 8. Subtle Secondary Action */}
      <div className="mt-3">
        <a
          href={calendarHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-[#475569] hover:text-[#0F1056] transition-colors"
        >
          <CalendarPlus className="w-3.5 h-3.5 text-[#6366F1]" />
          <span>Add to Google Calendar</span>
          <ExternalLink className="w-3 h-3 opacity-70" />
        </a>
      </div>
    </div>
  )
}
