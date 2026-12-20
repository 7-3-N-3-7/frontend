import type {
  BreakInfo,
  DaySchedule,
  TimeInterval,
  WeekdayKey,
  WeeklyScheduleConfig,
} from "./appointmentTypes";

export const WEEKDAY_ORDER: WeekdayKey[] = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
];

export const WEEKDAY_LABELS: Record<
  WeekdayKey,
  { da: string; en: string; shortDa: string; shortEn: string }
> = {
  monday: { da: "Mandag", en: "Monday", shortDa: "Man", shortEn: "Mon" },
  tuesday: { da: "Tirsdag", en: "Tuesday", shortDa: "Tir", shortEn: "Tue" },
  wednesday: { da: "Onsdag", en: "Wednesday", shortDa: "Ons", shortEn: "Wed" },
  thursday: { da: "Torsdag", en: "Thursday", shortDa: "Tor", shortEn: "Thu" },
  friday: { da: "Fredag", en: "Friday", shortDa: "Fre", shortEn: "Fri" },
  saturday: { da: "Lørdag", en: "Saturday", shortDa: "Lør", shortEn: "Sat" },
  sunday: { da: "Søndag", en: "Sunday", shortDa: "Søn", shortEn: "Sun" },
};

/**
 * Afrunder et HH:mm klokkeslæt til nærmeste 5-minutters interval (00:00 – 23:55).
 * Bruges til at normalisere terapeutens arbejdstidsintervaller.
 */
export function roundTo5Min(timeStr: string): string {
  if (!timeStr || !timeStr.includes(":")) return "09:00";
  const parts = timeStr.split(":");
  let h = parseInt(parts[0], 10);
  let m = parseInt(parts[1], 10);
  if (isNaN(h)) h = 9;
  if (isNaN(m)) m = 0;

  m = Math.round(m / 5) * 5;
  if (m >= 60) {
    h = (h + 1) % 24;
    m = 0;
  }
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

/**
 * Konverterer et HH:mm klokkeslæt til minutter siden midnat (0 – 1440).
 */
export function timeToMinutes(timeStr: string, isEnd: boolean = false): number {
  if (!timeStr || !timeStr.includes(":")) return 0;
  if (timeStr === "24:00") return 1440;
  const [h, m] = timeStr.split(":").map(Number);
  const total = (h || 0) * 60 + (m || 0);
  // Treat "00:00" as 1440 when used as an interval end time so late-evening windows ending at midnight remain valid.
  if (isEnd && (total === 0 || timeStr === "00:00")) {
    return 1440;
  }
  return total;
}

/**
 * Konverterer minutter siden midnat tilbage til strengformatet HH:mm.
 */
export function minutesToTime(minutes: number): string {
  const clamped = Math.max(0, Math.min(1440, minutes));
  // Map the midnight end-of-day sentinel (1440m) back to "00:00" for display.
  if (clamped === 1440) return "00:00";
  const h = Math.floor(clamped / 60);
  const m = clamped % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

/**
 * Formatterer et antal minutter til læsbar dansk eller engelsk tekst (fx "7t 15m").
 */
export function formatMinutes(
  totalMinutes: number,
  isEn: boolean = false
): string {
  if (totalMinutes <= 0) return isEn ? "0 hrs" : "0 timer";
  const h = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;
  if (h === 0) return `${m} min`;
  if (m === 0) return isEn ? `${h} hrs` : `${h} timer`;
  return isEn ? `${h}h ${m}m` : `${h}t ${m}m`;
}

/**
 * Beregner indlagte pauser (f.eks. frokostpause) som huller >= 5 min mellem en dags arbejdsintervaller.
 */
export function getBreaksForDay(day: DaySchedule): BreakInfo[] {
  if (!day.enabled || !day.intervals || day.intervals.length < 2) return [];

  const sorted = [...day.intervals].sort(
    (a, b) => timeToMinutes(a.start) - timeToMinutes(b.start)
  );
  const breaks: BreakInfo[] = [];

  for (let i = 0; i < sorted.length - 1; i++) {
    const currentEndM = timeToMinutes(sorted[i].end, true);
    const nextStartM = timeToMinutes(sorted[i + 1].start);
    if (nextStartM > currentEndM) {
      const duration = nextStartM - currentEndM;
      if (duration >= 5) {
        breaks.push({
          start: sorted[i].end,
          end: sorted[i + 1].start,
          durationMinutes: duration,
        });
      }
    }
  }

  return breaks;
}

/**
 * Undersøger om et ønsket booking-tidspunkt kolliderer med en af terapeutens pauser.
 */
export function checkCollisionWithBreak(
  day: DaySchedule | null | undefined,
  timeSlot: string,
  durationMinutes: number = 45
): { collides: boolean; breakInfo?: BreakInfo } {
  if (!day || !day.enabled) return { collides: false };
  const slotStartM = timeToMinutes(timeSlot);
  const slotEndM = slotStartM + durationMinutes;

  const breaks = getBreaksForDay(day);
  for (const b of breaks) {
    const bStartM = timeToMinutes(b.start);
    const bEndM = timeToMinutes(b.end, true);
    if (slotStartM < bEndM && slotEndM > bStartM) {
      return { collides: true, breakInfo: b };
    }
  }
  return { collides: false };
}

const JS_DAY_TO_KEY: Record<number, WeekdayKey> = {
  0: "sunday",
  1: "monday",
  2: "tuesday",
  3: "wednesday",
  4: "thursday",
  5: "friday",
  6: "saturday",
};

/**
 * Returnerer true hvis klinikken holder lukket på den angivne dato.
 */
export function isDayClosed(
  schedule: WeeklyScheduleConfig | null | undefined,
  dateOrStr: Date | string
): boolean {
  if (!schedule || !schedule.days) return false;
  const d = typeof dateOrStr === "string" ? new Date(dateOrStr) : dateOrStr;
  const key = JS_DAY_TO_KEY[d.getDay()];
  const daySched = schedule.days.find((ds) => ds.day === key);
  return !daySched || !daySched.enabled || daySched.intervals.length === 0;
}

/**
 * Finder dagens arbejdsskema for en given dato ("YYYY-MM-DD" eller Date).
 */
export function getScheduleForDate(
  schedule: WeeklyScheduleConfig | null | undefined,
  dateOrStr: Date | string
): DaySchedule | null {
  if (!schedule || !schedule.days) return null;
  const d = typeof dateOrStr === "string" ? new Date(dateOrStr) : dateOrStr;
  const key = JS_DAY_TO_KEY[d.getDay()];
  return schedule.days.find((ds) => ds.day === key) || null;
}

/**
 * Genberegner ugentlig arbejdstid, pausetid, ydre tidsvindue (til Timefold) og opsummeringstekst.
 */
export function recomputeSchedule(
  config: WeeklyScheduleConfig
): WeeklyScheduleConfig {
  let totalWorkM = 0;
  let totalBreakM = 0;
  let minStartM = 24 * 60;
  let maxEndM = 0;
  const summaryParts: string[] = [];

  const days = config.days.map((day) => {
    if (!day.enabled || !day.intervals || day.intervals.length === 0) {
      return { ...day, intervals: [] };
    }

    const sorted = [...day.intervals]
      .filter((int) => timeToMinutes(int.end, true) > timeToMinutes(int.start))
      .sort((a, b) => timeToMinutes(a.start) - timeToMinutes(b.start));

    for (const int of sorted) {
      const sM = timeToMinutes(int.start);
      const eM = timeToMinutes(int.end, true);
      totalWorkM += Math.max(0, eM - sM);
      if (sM < minStartM) minStartM = sM;
      if (eM > maxEndM) maxEndM = eM;
    }

    for (const b of getBreaksForDay({ ...day, intervals: sorted })) {
      totalBreakM += b.durationMinutes;
    }

    const intervalTexts = sorted
      .map((int) => `${int.start} - ${int.end}`)
      .join(", ");
    summaryParts.push(`${day.labelDa}: ${intervalTexts}`);

    return { ...day, intervals: sorted };
  });

  const overallStart = minStartM < 24 * 60 ? minutesToTime(minStartM) : "08:30";
  const overallEnd = maxEndM > 0 ? minutesToTime(maxEndM) : "16:00";
  const overallWindow = `${overallStart} - ${overallEnd}`;

  const enabledCount = days.filter(
    (d) => d.enabled && d.intervals.length > 0
  ).length;
  // Keep canonical Danish summary phrasing here; appointmentCopy.localizeScheduleSummary matches these exact tokens.
  let summaryText = summaryParts.join(" | ");
  if (
    enabledCount === 5 &&
    days.slice(0, 5).every((d) => d.enabled && d.intervals.length > 0)
  ) {
    const firstMon = days[0].intervals
      .map((i) => `${i.start}-${i.end}`)
      .join(",");
    const allMatch = days
      .slice(1, 5)
      .every(
        (d) =>
          d.intervals.map((i) => `${i.start}-${i.end}`).join(",") === firstMon
      );
    if (allMatch) {
      const intTxt = days[0].intervals
        .map((i) => `${i.start} - ${i.end}`)
        .join(", ");
      summaryText = `Mandag - Fredag: ${intTxt} | Weekend: Lukket`;
    }
  }

  return {
    version: 1,
    overallWindow,
    summaryText: summaryText || `${overallWindow} (Alle hverdage)`,
    totalWorkMinutes: totalWorkM,
    totalBreakMinutes: totalBreakM,
    days,
  };
}

/**
 * Bygger standard-arbejdsskema (Mandag–Fredag 08:30–12:00 & 12:45–16:00, Weekend lukket).
 */
export function getDefaultWeeklySchedule(): WeeklyScheduleConfig {
  const defaultIntervals: TimeInterval[] = [
    { id: "int-1", start: "08:30", end: "12:00" },
    { id: "int-2", start: "12:45", end: "16:00" },
  ];

  const days: DaySchedule[] = WEEKDAY_ORDER.map((key) => ({
    day: key,
    labelDa: WEEKDAY_LABELS[key].da,
    labelEn: WEEKDAY_LABELS[key].en,
    enabled: key !== "saturday" && key !== "sunday",
    intervals:
      key !== "saturday" && key !== "sunday"
        ? defaultIntervals.map((i) => ({ ...i, id: `${key}-${i.id}` }))
        : [],
  }));

  return recomputeSchedule({
    version: 1,
    overallWindow: "08:30 - 16:00",
    summaryText:
      "Mandag - Fredag: 08:30 - 12:00, 12:45 - 16:00 | Weekend: Lukket",
    totalWorkMinutes: 0,
    totalBreakMinutes: 0,
    days,
  });
}

function applyWindowToWeekdays(start: string, end: string): WeeklyScheduleConfig {
  const sched = getDefaultWeeklySchedule();
  sched.days = sched.days.map((d) => {
    if (d.day === "saturday" || d.day === "sunday") {
      return { ...d, enabled: false, intervals: [] };
    }
    return {
      ...d,
      enabled: true,
      intervals: [{ id: `${d.day}-int-1`, start, end }],
    };
  });
  return recomputeSchedule(sched);
}

/**
 * Parser enten et JSON-gemt ugeskema eller en fritekst-arbejdstid (fx "09:00 - 17:00")
 * til en fuldt valideret `WeeklyScheduleConfig`.
 */
export function parseWeeklySchedule(
  input: string | null | undefined
): WeeklyScheduleConfig {
  if (!input || !input.trim()) {
    return getDefaultWeeklySchedule();
  }
  const trimmed = input.trim();

  if (trimmed.startsWith("{") && trimmed.endsWith("}")) {
    try {
      const parsed = JSON.parse(trimmed);
      if (
        parsed.version === 1 &&
        Array.isArray(parsed.days) &&
        parsed.days.length === 7
      ) {
        return recomputeSchedule(parsed);
      }
      // Salvage legacy non-v1 JSON objects containing an "HH:mm - HH:mm" span before falling back to defaults.
      const match = trimmed.match(/(\d{2}:\d{2})\s*-\s*(\d{2}:\d{2})/);
      if (match) {
        return applyWindowToWeekdays(roundTo5Min(match[1]), roundTo5Min(match[2]));
      }
    } catch {
      // Fortsæt til tekst-baseret fallback nedenfor
    }
  }

  const textMatch = trimmed.match(/(\d{2}:\d{2})\s*-\s*(\d{2}:\d{2})/);
  if (textMatch) {
    return applyWindowToWeekdays(
      roundTo5Min(textMatch[1]),
      roundTo5Min(textMatch[2])
    );
  }

  return getDefaultWeeklySchedule();
}

/**
 * Serialiserer et genberegnet ugeskema til JSON til lagring på `ProviderProfile.workingHoursJson`.
 */
export function serializeWeeklySchedule(config: WeeklyScheduleConfig): string {
  return JSON.stringify(recomputeSchedule(config));
}
