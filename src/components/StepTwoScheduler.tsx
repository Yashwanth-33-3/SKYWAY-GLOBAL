import React, { useMemo, useState } from 'react'
import {
  ArrowLeft,
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Clock,
  Globe,
} from 'lucide-react'
import {
  DEMO_COUNTRIES,
  DEMO_TIME_SLOTS,
  DEMO_TIMEZONES,
} from '../data/countryData'
import {
  DemoBookingPayload,
  generateBookingId,
  saveDemoBooking,
} from '../data/bookingStorage'
import { DemoFormData } from './StepOneForm'

interface StepTwoSchedulerProps {
  formData: DemoFormData
  selectedDate: Date | null
  selectedSlot: string | null
  timezoneId: string
  onSelectDate: (date: Date) => void
  onSelectSlot: (slot: string) => void
  onChangeTimezone: (tzId: string) => void
  onBack: () => void
  onScheduleSuccess: (payload: DemoBookingPayload) => void
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

function startOfDay(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate())
}

function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  )
}

export const StepTwoScheduler: React.FC<StepTwoSchedulerProps> = ({
  formData,
  selectedDate,
  selectedSlot,
  timezoneId,
  onSelectDate,
  onSelectSlot,
  onChangeTimezone,
  onBack,
  onScheduleSuccess,
}) => {
  const [submitError, setSubmitError] = useState<string | null>(null)
  const today = useMemo(() => startOfDay(new Date()), [])
  const [viewMonth, setViewMonth] = useState<Date>(() => {
    const base = selectedDate || today
    return new Date(base.getFullYear(), base.getMonth(), 1)
  })

  const canGoPrevMonth =
    viewMonth.getFullYear() > today.getFullYear() ||
    (viewMonth.getFullYear() === today.getFullYear() &&
      viewMonth.getMonth() > today.getMonth())

  const calendarDays = useMemo(() => {
    const year = viewMonth.getFullYear()
    const month = viewMonth.getMonth()
    const firstDayIndex = new Date(year, month, 1).getDay()
    const daysInMonth = new Date(year, month + 1, 0).getDate()

    const cells: (Date | null)[] = []
    for (let i = 0; i < firstDayIndex; i += 1) cells.push(null)
    for (let day = 1; day <= daysInMonth; day += 1) {
      cells.push(new Date(year, month, day))
    }
    return cells
  }, [viewMonth])

  const monthTitle = viewMonth.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  })

  const canSchedule = Boolean(selectedDate && selectedSlot)

  const handleScheduleDemo = () => {
    setSubmitError(null)
    if (!selectedDate || !selectedSlot) {
      setSubmitError('Please select both a date and a time slot.')
      return
    }

    const countryMatch =
      DEMO_COUNTRIES.find((c) => c.code === formData.countryCode) ||
      DEMO_COUNTRIES[0]
    const tzMatch =
      DEMO_TIMEZONES.find((tz) => tz.id === timezoneId) || DEMO_TIMEZONES[0]

    const pad = (n: number) => String(n).padStart(2, '0')
    const selectedDateIso = `${selectedDate.getFullYear()}-${pad(
      selectedDate.getMonth() + 1
    )}-${pad(selectedDate.getDate())}`

    const formattedDate = selectedDate.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    })

    const payload: DemoBookingPayload = {
      bookingId: generateBookingId(),
      selectedDate: formattedDate,
      selectedDateIso,
      selectedTime: selectedSlot,
      timezone: tzMatch.label,
      timezoneOffsetMinutes: tzMatch.offsetMinutes,
      firstName: formData.firstName.trim(),
      lastName: formData.lastName.trim(),
      workEmail: formData.workEmail.trim(),
      country: countryMatch.name,
      countryCode: countryMatch.code,
      phoneNumber: `${formData.dialCode} ${formData.phone}`.trim(),
      companySize: formData.companySize,
      website: formData.website.trim(),
    }

    saveDemoBooking(payload)
    onScheduleSuccess(payload)
  }

  return (
    <div className="rounded-2xl bg-white border-2 border-[#0F1056]/[0.14] p-6 sm:p-8 shadow-[0_20px_50px_-15px_rgba(15,16,86,0.08)] space-y-6">
      {/* Top Header + Edit Details */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl sm:text-[1.75rem] font-extrabold leading-[1.3] tracking-tight text-[#0F1056]">
            Select a Date &amp; Time
          </h2>
          <p className="mt-1 text-sm text-[#475569]">
            Choose a 30-minute window with our global expansion specialists.
          </p>
        </div>

        <button
          type="button"
          onClick={onBack}
          className="self-start sm:self-auto inline-flex items-center gap-1.5 rounded-full border border-[#0F1056]/15 bg-[#F8FAFC] hover:bg-slate-100 px-3.5 py-1.5 text-xs font-semibold text-[#0F1056] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Edit Details</span>
        </button>
      </div>

      {/* Summary Chip */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#6366F1]/25 bg-[#6366F1]/[0.06] px-4 py-2.5 text-xs">
        <div className="flex items-center gap-2 text-[#0F1056] font-medium">
          <span className="h-2 w-2 rounded-full bg-[#10B981]" />
          <span>
            30-Min Skyway Global Demo for{' '}
            <strong className="font-semibold">
              {formData.firstName.trim()}
            </strong>
          </span>
        </div>
        <span className="font-instrument text-xs font-medium text-[#6366F1] truncate">
          {formData.workEmail}
        </span>
      </div>

      {/* 2-Column Scheduler UI */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Left: Interactive Monthly Calendar */}
        <div className="md:col-span-7 rounded-2xl border border-[#0F1056]/10 bg-[#F8FAFC] p-4 sm:p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#0F1056]">
              <CalendarIcon className="w-4 h-4 text-[#6366F1]" />
              <span>{monthTitle}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={!canGoPrevMonth}
                onClick={() =>
                  setViewMonth(
                    new Date(viewMonth.getFullYear(), viewMonth.getMonth() - 1, 1)
                  )
                }
                aria-label="Previous month"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#0F1056]/15 bg-white text-[#0F1056] hover:bg-slate-50 disabled:opacity-35 disabled:pointer-events-none transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setViewMonth(
                    new Date(viewMonth.getFullYear(), viewMonth.getMonth() + 1, 1)
                  )
                }
                aria-label="Next month"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#0F1056]/15 bg-white text-[#0F1056] hover:bg-slate-50 transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-1 mb-2">
            {WEEKDAYS.map((day) => (
              <div
                key={day}
                className="py-1 text-center font-instrument text-[11px] font-semibold uppercase tracking-wider text-slate-400"
              >
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1.5">
            {calendarDays.map((dateObj, idx) => {
              if (!dateObj) {
                return <div key={`empty-${idx}`} className="h-9" />
              }

              const dayOfWeek = dateObj.getDay()
              const isWeekend = dayOfWeek === 0 || dayOfWeek === 6
              const isPast = dateObj < today
              const disabled = isWeekend || isPast
              const isToday = isSameDay(dateObj, today)
              const isSelected = selectedDate
                ? isSameDay(dateObj, selectedDate)
                : false

              return (
                <button
                  key={dateObj.toISOString()}
                  type="button"
                  disabled={disabled}
                  onClick={() => {
                    setSubmitError(null)
                    onSelectDate(dateObj)
                  }}
                  className={`relative h-9 rounded-lg font-instrument text-xs font-semibold transition-all duration-150 ${
                    isSelected
                      ? 'bg-[#6366F1] text-white shadow-[0_8px_20px_-4px_rgba(99,102,241,0.55)] font-bold'
                      : disabled
                        ? 'text-slate-300 cursor-not-allowed'
                        : isToday
                          ? 'bg-white text-[#6366F1] ring-1 ring-[#6366F1]/50 hover:bg-[#6366F1]/10'
                          : 'text-[#0F1056] hover:bg-white hover:shadow-sm'
                  }`}
                >
                  {dateObj.getDate()}
                  {isToday && !isSelected && (
                    <span className="absolute bottom-1 left-1/2 -translate-x-1/2 h-1 w-1 rounded-full bg-[#6366F1]" />
                  )}
                </button>
              )
            })}
          </div>

          <p className="mt-3 font-instrument text-[11px] font-medium text-[#475569]">
            Mon–Fri availability · Instant calendar invite
          </p>
        </div>

        {/* Right: Time Slot Picker + Timezone */}
        <div className="md:col-span-5 flex flex-col justify-between gap-4 rounded-2xl border border-[#0F1056]/10 bg-[#F8FAFC] p-4 sm:p-5">
          <div>
            <div className="flex items-center gap-2 text-sm font-semibold text-[#0F1056] mb-3">
              <Clock className="w-4 h-4 text-[#6366F1]" />
              <span>Available Slots</span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-1 gap-2">
              {DEMO_TIME_SLOTS.map((slot) => {
                const active = selectedSlot === slot
                return (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => {
                      setSubmitError(null)
                      onSelectSlot(slot)
                    }}
                    className={`rounded-xl border px-3.5 py-2.5 font-instrument text-xs font-semibold transition-all text-center ${
                      active
                        ? 'border-[#6366F1] bg-[#6366F1] text-white shadow-[0_8px_20px_-4px_rgba(99,102,241,0.45)]'
                        : 'border-[#0F1056]/10 bg-white text-[#0F1056] hover:border-[#6366F1]/50 hover:bg-indigo-50/40'
                    }`}
                  >
                    {slot}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Auto-detected Timezone Selector */}
          <div className="pt-3 border-t border-[#0F1056]/10">
            <label
              htmlFor="demo-timezone"
              className="flex items-center gap-1.5 font-instrument text-[11px] font-semibold uppercase tracking-wider text-[#475569] mb-1.5"
            >
              <Globe className="w-3.5 h-3.5 text-[#6366F1]" />
              <span>Timezone</span>
            </label>
            <select
              id="demo-timezone"
              value={timezoneId}
              onChange={(e) => onChangeTimezone(e.target.value)}
              className="w-full rounded-xl bg-white border border-[#0F1056]/15 px-3 py-2 font-instrument text-xs font-medium text-[#0F1056] focus:border-[#6366F1] focus:ring-2 focus:ring-[#6366F1]/20 focus:outline-none cursor-pointer"
            >
              {DEMO_TIMEZONES.map((tz) => (
                <option
                  key={tz.id}
                  value={tz.id}
                  className="bg-white text-[#0F1056]"
                >
                  {tz.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {submitError && (
        <p className="text-xs text-rose-600 text-center">{submitError}</p>
      )}

      {/* Primary CTA */}
      <button
        type="button"
        disabled={!canSchedule}
        onClick={handleScheduleDemo}
        className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#6366F1] hover:bg-[#5254e6] disabled:opacity-40 disabled:pointer-events-none px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-[0_12px_32px_-8px_rgba(99,102,241,0.65)] transition-all duration-200 active:scale-[0.99]"
      >
        <span>Schedule Demo</span>
      </button>
    </div>
  )
}
