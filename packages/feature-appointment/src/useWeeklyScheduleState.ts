"use client";

import { useState } from "react";
import type { ProblemDetail } from "@edujournal/core/domain";
import type { SupportedUiLocale } from "@edujournal/feature-i18n";
import type { AppointmentCopy } from "./appointmentCopy";
import type {
  TimeInterval,
  WeekdayKey,
  WeeklyScheduleConfig,
} from "./appointmentTypes";
import { toProblemDetail } from "./appointmentUtils";
import { appointmentApi } from "./AppointmentApiService";
import {
  formatMinutes,
  getDefaultWeeklySchedule,
  minutesToTime,
  recomputeSchedule,
  serializeWeeklySchedule,
  timeToMinutes,
} from "./weeklyScheduleUtils";

const INVALID_INTERVAL_MSG = (
  locale: SupportedUiLocale,
  nextStart: string,
  nextEnd: string
): string => {
  const messages: Record<SupportedUiLocale, string> = {
    da: `Ugyldigt tidsrum (${nextStart}–${nextEnd}): Sluttidspunktet skal være efter starttidspunktet.`,
    en: `Invalid interval (${nextStart}–${nextEnd}): End time must be after start time.`,
    fr: `Plage invalide (${nextStart}–${nextEnd}) : l'heure de fin doit suivre l'heure de début.`,
    es: `Intervalo inválido (${nextStart}–${nextEnd}): la hora de fin debe ser posterior a la de inicio.`,
    de: `Ungültiges Zeitfenster (${nextStart}–${nextEnd}): Die Endzeit muss nach der Startzeit liegen.`,
  };
  return messages[locale];
};

export function useWeeklyScheduleState(params: {
  locale: SupportedUiLocale;
  copy: AppointmentCopy;
  clearError: () => void;
  setError: (problem: ProblemDetail) => void;
}) {
  const { locale, copy, clearError, setError } = params;

  const [showSchedulePanel, setShowSchedulePanel] = useState(false);
  const [weeklySchedule, setWeeklySchedule] = useState<WeeklyScheduleConfig>(
    () => getDefaultWeeklySchedule()
  );
  const [scheduleSaving, setScheduleSaving] = useState(false);
  const [scheduleSavedMsg, setScheduleSavedMsg] = useState<string | null>(null);
  const [scheduleValidationError, setScheduleValidationError] = useState<string | null>(
    null
  );

  const updateDayEnabled = (dayKey: WeekdayKey, enabled: boolean) => {
    setWeeklySchedule((prev) =>
      recomputeSchedule({
        ...prev,
        days: prev.days.map((d) =>
          d.day === dayKey
            ? {
                ...d,
                enabled,
                intervals:
                  enabled && d.intervals.length === 0
                    ? [{ id: `${dayKey}-int-1`, start: "08:30", end: "16:00" }]
                    : d.intervals,
              }
            : d
        ),
      })
    );
    setScheduleSavedMsg(null);
  };

  const updateDayInterval = (
    dayKey: WeekdayKey,
    currentIntv: TimeInterval,
    patch: Partial<TimeInterval>
  ) => {
    const nextStart = patch.start ?? currentIntv.start;
    const nextEnd = patch.end ?? currentIntv.end;
    // Pass isEnd=true so "00:00" resolves to 1440; reject inverted intervals without mutating state.
    if (timeToMinutes(nextEnd, true) <= timeToMinutes(nextStart)) {
      setScheduleValidationError(INVALID_INTERVAL_MSG(locale, nextStart, nextEnd));
      setScheduleSavedMsg(null);
      return;
    }
    setScheduleValidationError(null);
    setWeeklySchedule((prev) =>
      recomputeSchedule({
        ...prev,
        days: prev.days.map((d) =>
          d.day === dayKey
            ? {
                ...d,
                intervals: d.intervals.map((intv) =>
                  intv.id === currentIntv.id ? { ...intv, ...patch } : intv
                ),
              }
            : d
        ),
      })
    );
    setScheduleSavedMsg(null);
  };

  const addDayInterval = (dayKey: WeekdayKey) => {
    setWeeklySchedule((prev) =>
      recomputeSchedule({
        ...prev,
        days: prev.days.map((d) => {
          if (d.day !== dayKey) return d;
          const lastEnd = d.intervals[d.intervals.length - 1]?.end || "12:00";
          // Default new window: 30m break after previous end, 3h span, clamped to 23:00 (1380m) start and 23:55 (1435m) end.
          const nextStartMins = Math.min(1380, timeToMinutes(lastEnd) + 30);
          const nextEndMins = Math.min(1435, nextStartMins + 180);
          return {
            ...d,
            enabled: true,
            intervals: [
              ...d.intervals,
              {
                id: `${dayKey}-int-${d.intervals.length + 1}`,
                start: minutesToTime(nextStartMins),
                end: minutesToTime(nextEndMins),
              },
            ],
          };
        }),
      })
    );
    setScheduleSavedMsg(null);
  };

  const removeDayInterval = (dayKey: WeekdayKey, intervalId: string) => {
    setWeeklySchedule((prev) =>
      recomputeSchedule({
        ...prev,
        days: prev.days.map((d) =>
          d.day === dayKey
            ? {
                ...d,
                intervals: d.intervals.filter((intv) => intv.id !== intervalId),
              }
            : d
        ),
      })
    );
    setScheduleSavedMsg(null);
  };

  const handleSaveWeeklySchedule = async () => {
    setScheduleSaving(true);
    clearError();
    setScheduleSavedMsg(null);
    setScheduleValidationError(null);
    try {
      const serialized = serializeWeeklySchedule(weeklySchedule);
      await appointmentApi.saveWorkingHours(serialized);
      setScheduleSavedMsg(
        `${copy.scheduleSavedPrefix} (${formatMinutes(weeklySchedule.totalWorkMinutes, locale !== "da")} ${copy.perWeekSuffix})`
      );
    } catch (err) {
      setError(toProblemDetail(err));
    } finally {
      setScheduleSaving(false);
    }
  };

  return {
    showSchedulePanel,
    setShowSchedulePanel,
    weeklySchedule,
    setWeeklySchedule,
    scheduleSaving,
    scheduleSavedMsg,
    scheduleValidationError,
    updateDayEnabled,
    updateDayInterval,
    addDayInterval,
    removeDayInterval,
    handleSaveWeeklySchedule,
  };
}
