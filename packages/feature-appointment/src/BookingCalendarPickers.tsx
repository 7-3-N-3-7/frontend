"use client";

import React, { useEffect, useMemo, useState } from "react";
import type { SupportedUiLocale } from "@edujournal/feature-i18n";
import type { AppointmentCopy } from "./appointmentCopy";
import type { WeeklyScheduleConfig } from "./appointmentTypes";
import {
  CALENDAR_LABELS_BY_LOCALE,
  buildCalendarMonthCells,
  formatIsoDateHuman,
  formatMonthYearHeading,
  getTodayIsoDate,
} from "./appointmentUtils";
import { isDayClosed } from "./weeklyScheduleUtils";

export interface BookingCalendarGridProps {
  selectedDate: string;
  onSelectDate: (isoDate: string) => void;
  locale: SupportedUiLocale;
  copy: AppointmentCopy;
  minDate?: string;
  weeklySchedule?: WeeklyScheduleConfig | null;
  allowClosedDays?: boolean;
  compact?: boolean;
  testId?: string;
}

export const BookingCalendarGrid: React.FC<BookingCalendarGridProps> = ({
  selectedDate,
  onSelectDate,
  locale,
  copy,
  minDate,
  weeklySchedule = null,
  allowClosedDays,
  compact = false,
  testId,
}) => {
  const todayIso = getTodayIsoDate();
  const anchorIso = /^\d{4}-\d{2}-\d{2}$/.test(selectedDate)
    ? selectedDate
    : todayIso;
  const anchorParts = anchorIso.split("-").map(Number);

  const [viewYear, setViewYear] = useState<number>(anchorParts[0]);
  const [viewMonth, setViewMonth] = useState<number>(anchorParts[1] - 1);

  useEffect(() => {
    if (/^\d{4}-\d{2}-\d{2}$/.test(selectedDate)) {
      const [y, m] = selectedDate.split("-").map(Number);
      setViewYear(y);
      setViewMonth(m - 1);
    }
  }, [selectedDate]);

  const cells = useMemo(
    () => buildCalendarMonthCells(viewYear, viewMonth),
    [viewYear, viewMonth]
  );

  const calLabels = CALENDAR_LABELS_BY_LOCALE[locale];
  // Rotate Sunday-indexed weekday labels to Monday-first to match buildCalendarMonthCells().
  const monFirstWeekdays = [1, 2, 3, 4, 5, 6, 0].map(
    (idx) => calLabels.weekdays[idx]
  );

  const goPrevMonth = () => {
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const goNextMonth = () => {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  return (
    <div
      data-testid={testId}
      className={`rounded-2xl border border-slate-200 bg-white ${
        compact ? "p-2 sm:p-3 shadow-lg" : "p-2 sm:p-3.5 shadow-xs"
      }`}
    >
      <div className="flex items-center justify-between gap-2 mb-2.5">
        <button
          type="button"
          onClick={goPrevMonth}
          aria-label={copy.prevMonthAria}
          data-testid={`${testId}-prev-month`}
          className="min-h-11 min-w-11 inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700"
        >
          <i className="bi bi-chevron-left text-xs" aria-hidden="true" />
        </button>
        <span
          className="text-xs font-bold text-slate-900 tracking-tight"
          data-testid={`${testId}-month-label`}
        >
          {formatMonthYearHeading(viewYear, viewMonth, locale)}
        </span>
        <button
          type="button"
          onClick={goNextMonth}
          aria-label={copy.nextMonthAria}
          data-testid={`${testId}-next-month`}
          className="min-h-11 min-w-11 inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700"
        >
          <i className="bi bi-chevron-right text-xs" aria-hidden="true" />
        </button>
      </div>

      <div className="overflow-x-auto">
        <div className="min-w-[314px] sm:min-w-0">
          <div className="grid grid-cols-7 gap-0.5 sm:gap-1 mb-1">
            {monFirstWeekdays.map((wd) => (
              <div
                key={wd}
                className="text-center text-[10px] font-bold uppercase text-slate-400 py-1"
              >
                {wd}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-0.5 sm:gap-1">
            {cells.map((iso, idx) => {
              if (!iso) {
                return <div key={`empty-${idx}`} className="h-11" />;
              }
              const dayNum = Number(iso.slice(8, 10));
              const isBeforeMin = Boolean(minDate && iso < minDate);
              // Closed clinic days remain selectable in filter pickers and when providers enable outside-hours booking.
              const isClosed =
                !allowClosedDays &&
                Boolean(weeklySchedule && isDayClosed(weeklySchedule, iso));
              const disabled = isBeforeMin || isClosed;
              const isSelected = iso === selectedDate;
              const isToday = iso === todayIso;

              return (
                <button
                  key={iso}
                  type="button"
                  disabled={disabled}
                  onClick={() => onSelectDate(iso)}
                  data-testid={`${testId}-day-${iso}`}
                  className={`min-h-11 min-w-11 w-full rounded-xl text-xs font-semibold transition-colors ${
                    isSelected
                      ? "bg-teal-700 text-white shadow-xs"
                      : disabled
                        ? "bg-slate-50 text-slate-300 cursor-not-allowed"
                        : isToday
                          ? "border border-teal-500 bg-teal-50/70 text-teal-900 hover:bg-teal-100"
                          : "bg-white text-slate-700 hover:bg-teal-50 hover:text-teal-900"
                  }`}
                >
                  {dayNum}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export interface DatePopoverPickerProps {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  ariaLabel: string;
  locale: SupportedUiLocale;
  copy: AppointmentCopy;
  testId: string;
  minDate?: string;
}

export const DatePopoverPicker: React.FC<DatePopoverPickerProps> = ({
  value,
  onChange,
  placeholder,
  ariaLabel,
  locale,
  copy,
  testId,
  minDate,
}) => {
  const [open, setOpen] = useState(false);
  const displayLabel = value ? formatIsoDateHuman(value, locale) : placeholder;

  return (
    <div className="relative">
      {/* Hidden ISO input keeps direct value binding for tests alongside the popover calendar trigger. */}
      <input
        type="text"
        aria-label={ariaLabel}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        data-testid={testId}
        tabIndex={-1}
        className="sr-only"
      />
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        data-testid={`${testId}-trigger`}
        aria-label={ariaLabel}
        className="min-h-11 w-full inline-flex items-center justify-between gap-2 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-800 hover:border-teal-500 transition-colors"
      >
        <span className={value ? "font-semibold text-slate-800" : "text-slate-400"}>
          {displayLabel}
        </span>
        <i className="bi bi-calendar3 text-teal-700" aria-hidden="true" />
      </button>

      {open && (
        <div
          className="absolute z-30 mt-1.5 w-72 right-0 sm:left-0 sm:right-auto rounded-2xl bg-white shadow-xl border border-slate-200 p-2 space-y-2"
          data-testid={`${testId}-popover`}
        >
          <BookingCalendarGrid
            selectedDate={value}
            onSelectDate={(iso) => {
              onChange(iso);
              setOpen(false);
            }}
            locale={locale}
            copy={copy}
            minDate={minDate}
            allowClosedDays
            compact
            testId={`${testId}-calendar`}
          />
          {value && (
            <div className="flex justify-end px-1 pb-1">
              <button
                type="button"
                onClick={() => {
                  onChange("");
                  setOpen(false);
                }}
                data-testid={`${testId}-clear`}
                className="min-h-9 rounded-lg px-2.5 py-1 text-xs font-semibold text-rose-600 hover:bg-rose-50"
              >
                {copy.clearDateBtn}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
