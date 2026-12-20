"use client";

import React from "react";
import type { SupportedUiLocale } from "@edujournal/feature-i18n";
import { type AppointmentCopy, localizeScheduleSummary } from "./appointmentCopy";
import type {
  TimeInterval,
  WeekdayKey,
  WeeklyScheduleConfig,
} from "./appointmentTypes";
import {
  formatMinutes,
  getBreaksForDay,
  roundTo5Min,
} from "./weeklyScheduleUtils";

export interface WeeklyScheduleEditorProps {
  locale: SupportedUiLocale;
  copy: AppointmentCopy;
  weeklySchedule: WeeklyScheduleConfig;
  scheduleSaving: boolean;
  scheduleSavedMsg: string | null;
  scheduleValidationError: string | null;
  onSaveSchedule: () => void;
  onUpdateDayEnabled: (dayKey: WeekdayKey, enabled: boolean) => void;
  onUpdateDayInterval: (
    dayKey: WeekdayKey,
    currentIntv: TimeInterval,
    patch: Partial<TimeInterval>
  ) => void;
  onAddDayInterval: (dayKey: WeekdayKey) => void;
  onRemoveDayInterval: (dayKey: WeekdayKey, intervalId: string) => void;
}

export const WeeklyScheduleEditor: React.FC<WeeklyScheduleEditorProps> = ({
  locale,
  copy,
  weeklySchedule,
  scheduleSaving,
  scheduleSavedMsg,
  scheduleValidationError,
  onSaveSchedule,
  onUpdateDayEnabled,
  onUpdateDayInterval,
  onAddDayInterval,
  onRemoveDayInterval,
}) => (
  <section
    className="rounded-2xl border border-sky-200 bg-sky-50/40 p-4 sm:p-5 space-y-4"
    data-testid="weekly-schedule-panel"
  >
    <div className="flex flex-wrap items-center justify-between gap-2">
      <div>
        <h3 className="text-sm font-bold text-slate-900 m-0 flex items-center gap-1.5">
          <i className="bi bi-calendar-week text-sky-700" aria-hidden="true" />
          {copy.weeklyScheduleTitle}
        </h3>
        <p className="text-xs text-slate-600 mt-0.5 mb-0">
          {localizeScheduleSummary(weeklySchedule.summaryText, copy)} ·{" "}
          <strong>{formatMinutes(weeklySchedule.totalWorkMinutes, locale !== "da")}</strong>{" "}
          {copy.activeWorkSuffix} /{" "}
          {formatMinutes(weeklySchedule.totalBreakMinutes, locale !== "da")}{" "}
          {copy.breakWorkSuffix}
        </p>
      </div>
      <button
        type="button"
        onClick={onSaveSchedule}
        disabled={scheduleSaving}
        data-testid="save-weekly-schedule"
        className="inline-flex items-center gap-1.5 rounded-xl bg-sky-700 hover:bg-sky-800 text-white px-4 py-2 text-xs font-semibold shadow-xs transition-colors"
      >
        <i className="bi bi-cloud-check" aria-hidden="true" />
        {scheduleSaving ? copy.savingSchedule : copy.saveScheduleBtn}
      </button>
    </div>

    {scheduleValidationError && (
      <div
        role="alert"
        className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-800"
        data-testid="weekly-schedule-error"
      >
        {scheduleValidationError}
      </div>
    )}

    {scheduleSavedMsg && (
      <div
        className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-800"
        data-testid="weekly-schedule-saved"
      >
        {scheduleSavedMsg}
      </div>
    )}

    <div className="space-y-2">
      {weeklySchedule.days.map((day) => {
        const breaks = getBreaksForDay(day);
        return (
          <div
            key={day.day}
            className="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 flex flex-col gap-2 md:flex-row md:items-center md:justify-between"
          >
            <label className="inline-flex items-center gap-2 min-w-32 text-xs font-semibold text-slate-800 cursor-pointer">
              <input
                type="checkbox"
                checked={day.enabled}
                onChange={(e) => onUpdateDayEnabled(day.day, e.target.checked)}
                data-testid={`day-enabled-${day.day}`}
                className="h-4 w-4 accent-teal-700 rounded"
              />
              <span>{copy.weekdays[day.day]}</span>
            </label>

            {day.enabled ? (
              <div className="flex-1 flex flex-wrap items-center gap-2">
                {day.intervals.map((intv) => (
                  <div
                    key={intv.id}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1"
                  >
                    {/* Snap edits to 5-minute increments to align with Timefold slot quantization and >= 5m break detection. */}
                    <input
                      type="time"
                      value={intv.start}
                      onChange={(e) =>
                        onUpdateDayInterval(day.day, intv, {
                          start: roundTo5Min(e.target.value),
                        })
                      }
                      className="!py-1 !px-2 !text-xs"
                    />
                    <span className="text-xs text-slate-400">–</span>
                    <input
                      type="time"
                      value={intv.end}
                      onChange={(e) =>
                        onUpdateDayInterval(day.day, intv, {
                          end: roundTo5Min(e.target.value),
                        })
                      }
                      className="!py-1 !px-2 !text-xs"
                    />
                    {day.intervals.length > 1 && (
                      <button
                        type="button"
                        onClick={() => onRemoveDayInterval(day.day, intv.id)}
                        className="rounded-md px-1.5 py-0.5 text-xs text-rose-600 hover:bg-rose-50"
                        title={copy.removeIntervalTitle}
                      >
                        ×
                      </button>
                    )}
                  </div>
                ))}

                {breaks.map((br, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1 rounded-full bg-amber-50 border border-amber-200 px-2.5 py-0.5 text-[11px] font-medium text-amber-800"
                  >
                    {copy.breakBadgePrefix} {br.start}–{br.end} ({br.durationMinutes}m)
                  </span>
                ))}

                <button
                  type="button"
                  onClick={() => onAddDayInterval(day.day)}
                  data-testid={`add-interval-${day.day}`}
                  className="inline-flex items-center gap-1 rounded-lg border border-dashed border-sky-300 bg-sky-50/70 hover:bg-sky-100 text-sky-800 px-2.5 py-1 text-xs font-medium"
                >
                  {copy.addIntervalBtn}
                </button>
              </div>
            ) : (
              <span className="text-xs italic text-slate-400">{copy.closedLabel}</span>
            )}
          </div>
        );
      })}
    </div>
  </section>
);
