"use client";

import React from "react";
import type { SupportedUiLocale } from "@edujournal/feature-i18n";
import type { AppointmentCopy } from "./appointmentCopy";
import type {
  DirectoryProviderDto,
  TimefoldScheduleResponseDto,
} from "./appointmentTypes";
import {
  localizeOpeningWindow,
  resolveRecommendedSlotRange,
  toDateTimeLocalInput,
} from "./appointmentUtils";
import { DatePopoverPicker } from "./BookingCalendarPickers";

export interface TimefoldSlotPickerProps {
  locale: SupportedUiLocale;
  copy: AppointmentCopy;
  isProviderPortal: boolean;
  selectableProviders: DirectoryProviderDto[];
  timefoldTherapistUuid: string;
  setTimefoldTherapistUuid: (val: string) => void;
  timefoldDate: string;
  setTimefoldDate: (val: string) => void;
  timefoldDuration: number;
  setTimefoldDuration: (val: number) => void;
  timefoldPreferredTime: string;
  setTimefoldPreferredTime: (val: string) => void;
  timefoldResult: TimefoldScheduleResponseDto | null;
  timefoldLoading: boolean;
  onFetchSlots: () => void;
  onApplySlot: (slotStart: string, slotEnd: string) => void;
}

const PREFERRED_TIME_OPTIONS = [
  "08:00",
  "08:30",
  "09:00",
  "09:30",
  "10:00",
  "10:30",
  "11:00",
  "11:30",
  "12:00",
  "12:30",
  "13:00",
  "13:30",
  "14:00",
  "14:30",
  "15:00",
  "15:30",
  "16:00",
  "17:00",
  "18:00",
] as const;

export const TimefoldSlotPicker: React.FC<TimefoldSlotPickerProps> = ({
  locale,
  copy,
  isProviderPortal,
  selectableProviders,
  timefoldTherapistUuid,
  setTimefoldTherapistUuid,
  timefoldDate,
  setTimefoldDate,
  timefoldDuration,
  setTimefoldDuration,
  timefoldPreferredTime,
  setTimefoldPreferredTime,
  timefoldResult,
  timefoldLoading,
  onFetchSlots,
  onApplySlot,
}) => (
  <section
    className="rounded-2xl border border-teal-200 bg-teal-50/40 p-4 sm:p-5 space-y-4"
    data-testid="timefold-panel"
  >
    <div className="flex flex-wrap items-center justify-between gap-2">
      <div>
        <h3 className="text-sm font-bold text-slate-900 m-0 flex items-center gap-1.5">
          <i className="bi bi-cpu text-teal-700" aria-hidden="true" />
          {copy.timefoldTitle}
        </h3>
        <p className="text-xs text-slate-600 mt-0.5 mb-0">{copy.timefoldDesc}</p>
      </div>
      {timefoldResult?.workingHoursWindow && (
        <span className="rounded-full bg-white border border-teal-200 px-2.5 py-1 text-xs font-medium text-teal-800">
          {copy.openingHoursPrefix}:{" "}
          {localizeOpeningWindow(timefoldResult.workingHoursWindow, copy.closedLabel)}
        </span>
      )}
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end">
      <div className="flex flex-col gap-1">
        <label className="text-xs font-semibold text-slate-600">
          {copy.therapistLabel}
        </label>
        {selectableProviders.length > 0 ? (
          <select
            value={timefoldTherapistUuid}
            disabled={isProviderPortal}
            onChange={(e) => setTimefoldTherapistUuid(e.target.value)}
            data-testid="timefold-therapist"
            className="min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-600 focus:outline-none disabled:bg-slate-100"
          >
            {selectableProviders.map((p) => (
              <option key={p.userUuid} value={p.userUuid}>
                {p.displayName}
              </option>
            ))}
          </select>
        ) : (
          <input
            type="text"
            placeholder={copy.therapistUuidPlaceholder}
            value={timefoldTherapistUuid}
            onChange={(e) => setTimefoldTherapistUuid(e.target.value)}
            data-testid="timefold-therapist"
            className="min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-600 focus:outline-none"
          />
        )}
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-xs font-semibold text-slate-600">{copy.dateLabel}</label>
        <DatePopoverPicker
          value={timefoldDate}
          onChange={setTimefoldDate}
          placeholder={copy.calendarTitle}
          ariaLabel={copy.dateLabel}
          locale={locale}
          copy={copy}
          testId="timefold-date"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-xs font-semibold text-slate-600">
          {copy.durationLabel}
        </label>
        <select
          value={timefoldDuration}
          onChange={(e) => setTimefoldDuration(Number(e.target.value))}
          data-testid="timefold-duration"
          className="min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-600 focus:outline-none"
        >
          <option value={30}>30 {copy.minutesUnit}</option>
          <option value={45}>45 {copy.minutesUnit}</option>
          <option value={60}>60 {copy.minutesUnit}</option>
          <option value={90}>90 {copy.minutesUnit}</option>
        </select>
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-xs font-semibold text-slate-600">
          {copy.preferredTimeLabel}
        </label>
        <select
          value={timefoldPreferredTime}
          onChange={(e) => setTimefoldPreferredTime(e.target.value)}
          data-testid="timefold-preferred-time"
          className="min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-600 focus:outline-none"
        >
          <option value="">{copy.anyTimeOption}</option>
          {PREFERRED_TIME_OPTIONS.map((hhmm) => (
            <option key={hhmm} value={hhmm}>
              {hhmm}
            </option>
          ))}
        </select>
      </div>

      <button
        type="button"
        onClick={onFetchSlots}
        disabled={timefoldLoading}
        data-testid="fetch-timefold-slots"
        className="min-h-11 inline-flex items-center justify-center gap-1.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white px-4 py-2.5 text-xs font-semibold shadow-xs transition-colors"
      >
        <i className="bi bi-search" aria-hidden="true" />
        {timefoldLoading ? copy.searchingSlots : copy.findSlotsBtn}
      </button>
    </div>

    {timefoldResult && (
      <div className="space-y-2.5 pt-2 border-t border-teal-200/70">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-medium text-slate-700">
            {timefoldResult.solver || "Timefold Solver"} ·{" "}
            {timefoldResult.feasible ? copy.feasibleSolution : copy.noFullSolution}
          </span>
          {timefoldResult.recommendedSlot && (
            <button
              type="button"
              onClick={() => {
                const { startTime: recStart, endTime: recEnd } =
                  resolveRecommendedSlotRange(
                    timefoldResult,
                    timefoldDate,
                    timefoldDuration
                  );
                onApplySlot(recStart, recEnd);
              }}
              data-testid="apply-recommended-slot"
              className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1 text-xs font-semibold shadow-xs"
            >
              <i className="bi bi-check2-circle" aria-hidden="true" />
              {copy.useRecommendedPrefix}: {timefoldResult.recommendedSlot.replace("T", " ")}
            </button>
          )}
        </div>

        {timefoldResult.slots && timefoldResult.slots.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {timefoldResult.slots.map((slot, idx) => {
              const available = slot.available !== false && !slot.overlaps && !slot.inPast;
              const labelClock =
                slot.slot ||
                `${toDateTimeLocalInput(slot.startTime).slice(11, 16)}–${toDateTimeLocalInput(slot.endTime).slice(11, 16)}`;
              return (
                <button
                  key={`${slot.startTime}-${idx}`}
                  type="button"
                  disabled={!available}
                  onClick={() => onApplySlot(slot.startTime, slot.endTime)}
                  data-testid={`slot-pill-${idx}`}
                  title={slot.reason || undefined}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    slot.recommended
                      ? "border-emerald-500 bg-emerald-50 text-emerald-900 hover:bg-emerald-100"
                      : available
                        ? "border-teal-200 bg-white text-slate-800 hover:border-teal-500 hover:bg-teal-50"
                        : "border-slate-200 bg-slate-100 text-slate-400"
                  }`}
                >
                  {slot.recommended && (
                    <i className="bi bi-star-fill text-emerald-600" aria-hidden="true" />
                  )}
                  <span>{labelClock}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    )}
  </section>
);
