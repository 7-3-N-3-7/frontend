import {
  ErrorCode,
  FrontendDomainException,
  ProblemDetail,
} from "@edujournal/core/domain";
import type { SupportedUiLocale } from "@edujournal/feature-i18n";
import type {
  AppointmentDto,
  AppointmentStatusFilter,
  ClinicClientOptionDto,
  DirectoryProviderDto,
  DirectoryServiceDto,
  TimefoldScheduleResponseDto,
} from "./appointmentTypes";

export const CALENDAR_LABELS_BY_LOCALE: Record<
  SupportedUiLocale,
  { months: readonly string[]; weekdays: readonly string[]; dayDot: string }
> = {
  da: {
    months: [
      "JAN",
      "FEB",
      "MAR",
      "APR",
      "MAJ",
      "JUN",
      "JUL",
      "AUG",
      "SEP",
      "OKT",
      "NOV",
      "DEC",
    ],
    weekdays: ["søn", "man", "tir", "ons", "tor", "fre", "lør"],
    dayDot: ".",
  },
  en: {
    months: [
      "JAN",
      "FEB",
      "MAR",
      "APR",
      "MAY",
      "JUN",
      "JUL",
      "AUG",
      "SEP",
      "OCT",
      "NOV",
      "DEC",
    ],
    weekdays: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    dayDot: "",
  },
  fr: {
    months: [
      "JAN",
      "FÉV",
      "MAR",
      "AVR",
      "MAI",
      "JUN",
      "JUL",
      "AOÛ",
      "SEP",
      "OCT",
      "NOV",
      "DÉC",
    ],
    weekdays: ["dim", "lun", "mar", "mer", "jeu", "ven", "sam"],
    dayDot: "",
  },
  es: {
    months: [
      "ENE",
      "FEB",
      "MAR",
      "ABR",
      "MAY",
      "JUN",
      "JUL",
      "AGO",
      "SEP",
      "OCT",
      "NOV",
      "DIC",
    ],
    weekdays: ["dom", "lun", "mar", "mié", "jue", "vie", "sáb"],
    dayDot: "",
  },
  de: {
    months: [
      "JAN",
      "FEB",
      "MÄR",
      "APR",
      "MAI",
      "JUN",
      "JUL",
      "AUG",
      "SEP",
      "OKT",
      "NOV",
      "DEZ",
    ],
    weekdays: ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"],
    dayDot: ".",
  },
};

// Prefix check distinguishing live backend UUIDs from synthetic offline/test IDs (e.g. "user-1").
export const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-/i;

export function getTodayIsoDate(): string {
  const dt = new Date();
  return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}`;
}

export function getTomorrowIsoDate(): string {
  const dt = new Date();
  dt.setDate(dt.getDate() + 1);
  return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}`;
}

const MONTH_NAMES_BY_LOCALE: Record<SupportedUiLocale, readonly string[]> = {
  da: [
    "Januar",
    "Februar",
    "Marts",
    "April",
    "Maj",
    "Juni",
    "Juli",
    "August",
    "September",
    "Oktober",
    "November",
    "December",
  ],
  en: [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ],
  fr: [
    "Janvier",
    "Février",
    "Mars",
    "Avril",
    "Mai",
    "Juin",
    "Juillet",
    "Août",
    "Septembre",
    "Octobre",
    "Novembre",
    "Décembre",
  ],
  es: [
    "Enero",
    "Febrero",
    "Marzo",
    "Abril",
    "Mayo",
    "Junio",
    "Julio",
    "Agosto",
    "Septiembre",
    "Octubre",
    "Noviembre",
    "Diciembre",
  ],
  de: [
    "Januar",
    "Februar",
    "März",
    "April",
    "Mai",
    "Juni",
    "Juli",
    "August",
    "September",
    "Oktober",
    "November",
    "Dezember",
  ],
};

/**
 * Normaliserer en ISO-dato/tid-streng til `<input type="datetime-local">` format (`YYYY-MM-DDTHH:mm`).
 */
export function toDateTimeLocalInput(value?: string | null): string {
  if (!value) return "";
  const match = value.match(/^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2})/);
  return match ? match[1] : value;
}

/**
 * Beregner en lokal `YYYY-MM-DDTHH:mm` sluttid ved at lægge `minutes` til `isoLocal` uden UTC-forskydning.
 */
export function addMinutesToIsoLocal(
  isoLocal: string,
  minutes: number
): string {
  const match = isoLocal.match(
    /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/
  );
  if (!match || !Number.isFinite(minutes)) return "";
  const [, yStr, mStr, dStr, hStr, minStr] = match;
  const dt = new Date(
    Number(yStr),
    Number(mStr) - 1,
    Number(dStr),
    Number(hStr),
    Number(minStr) + minutes,
    0,
    0
  );
  const yyyy = dt.getFullYear();
  const mm = String(dt.getMonth() + 1).padStart(2, "0");
  const dd = String(dt.getDate()).padStart(2, "0");
  const hh = String(dt.getHours()).padStart(2, "0");
  const min = String(dt.getMinutes()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}T${hh}:${min}`;
}

/**
 * Konverterer Timefold-svarets `recommendedSlot` (f.eks. `"10:00"` eller ISO) til lokale ISO start-/sluttider.
 */
export function resolveRecommendedSlotRange(
  result: TimefoldScheduleResponseDto,
  fallbackDate: string,
  durationMinutes: number
): { startTime: string; endTime: string } {
  const raw = (result.recommendedSlot || "").trim();
  const matched = raw
    ? result.slots?.find((s) => s.slot === raw || s.startTime === raw)
    : undefined;

  let startTime = "";
  if (matched?.startTime) {
    startTime = toDateTimeLocalInput(matched.startTime);
  } else if (/^\d{2}:\d{2}$/.test(raw)) {
    const datePrefix = (result.date || fallbackDate).trim();
    startTime = datePrefix ? `${datePrefix}T${raw}` : raw;
  } else if (raw) {
    startTime = toDateTimeLocalInput(raw);
  }

  const endTime =
    (matched?.endTime ? toDateTimeLocalInput(matched.endTime) : "") ||
    addMinutesToIsoLocal(startTime, durationMinutes) ||
    startTime;

  return { startTime, endTime };
}

function formatHumanMonth(rawMonth: string, locale: SupportedUiLocale): string {
  const lower = rawMonth.toLowerCase();
  if (locale === "en" || locale === "de") {
    return lower.charAt(0).toUpperCase() + lower.slice(1);
  }
  return lower;
}

/**
 * Udtrækker lokaliserede kalenderbadge-dele og tidsinterval fra `startTime` og `endTime`.
 */
export function formatAppointmentDateParts(
  startTime?: string,
  endTime?: string,
  locale: SupportedUiLocale = "da"
): {
  monthShort: string;
  dayNumber: string;
  weekdayShort: string;
  timeRange: string;
  fullDate: string;
} {
  const startMatch = startTime?.match(
    /^(\d{4})-(\d{2})-(\d{2})[T ](\d{2}):(\d{2})/
  );
  if (!startMatch) {
    return {
      monthShort: "---",
      dayNumber: "--",
      weekdayShort: "",
      timeRange: startTime || "--:--",
      fullDate: startTime || "",
    };
  }
  const cal = CALENDAR_LABELS_BY_LOCALE[locale];
  const [, yStr, mStr, dStr, hStr, minStr] = startMatch;
  const monthIdx = Math.max(0, Math.min(11, Number(mStr) - 1));
  const dt = new Date(Number(yStr), monthIdx, Number(dStr), Number(hStr), Number(minStr));
  const weekdayShort = cal.weekdays[dt.getDay()];
  const startClock = `${hStr}:${minStr}`;
  const endMatch = endTime?.match(/T(\d{2}):(\d{2})/);
  const endClock = endMatch ? `${endMatch[1]}:${endMatch[2]}` : "";
  return {
    monthShort: cal.months[monthIdx],
    dayNumber: dStr,
    weekdayShort,
    timeRange: endClock ? `${startClock} – ${endClock}` : startClock,
    fullDate: `${Number(dStr)}${cal.dayDot} ${formatHumanMonth(cal.months[monthIdx], locale)} ${yStr}`,
  };
}

/**
 * Deduplikerer behandlerliste på normaliseret nøgle (`userUuid` -> `id` -> normaliseret `displayName`).
 */
export function deduplicateProviders(
  providers: DirectoryProviderDto[] | null | undefined
): DirectoryProviderDto[] {
  if (!Array.isArray(providers) || providers.length === 0) return [];
  const seenIds = new Set<string>();
  const seenNames = new Map<string, number>();
  const result: DirectoryProviderDto[] = [];
  for (const p of providers) {
    if (!p || typeof p !== "object") continue;
    const idKey = (p.userUuid || p.id || "").trim();
    const nameKey = (p.displayName || "").trim().toLowerCase();
    if ((!idKey && !nameKey) || (idKey && seenIds.has(idKey))) {
      continue;
    }
    if (nameKey && seenNames.has(nameKey)) {
      if (!idKey) {
        continue;
      }
      // On name collision with a valid ID, upgrade the earlier stub in place while keeping its original displayName.
      const existingIdx = seenNames.get(nameKey)!;
      seenIds.add(idKey);
      result[existingIdx] = {
        ...p,
        displayName: result[existingIdx].displayName,
      };
      continue;
    }
    if (idKey) seenIds.add(idKey);
    if (nameKey) seenNames.set(nameKey, result.length);
    result.push(p);
  }
  return result;
}

/**
 * Deduplikerer ydelsesliste både på `id` og på normaliseret `${name}|${duration}|${providerProfileId}`.
 */
export function deduplicateServices(
  services: DirectoryServiceDto[] | null | undefined
): DirectoryServiceDto[] {
  if (!Array.isArray(services) || services.length === 0) return [];
  const seenIds = new Set<string>();
  const seenSignatures = new Set<string>();
  const result: DirectoryServiceDto[] = [];
  for (const s of services) {
    if (!s || typeof s !== "object") continue;
    const idKey = (s.id || "").trim();
    const signature = `${(s.name || "").trim().toLowerCase()}|${s.durationMinutes ?? 0}|${(s.providerProfileId || "").trim()}`;
    if ((idKey && seenIds.has(idKey)) || seenSignatures.has(signature)) {
      continue;
    }
    if (idKey) seenIds.add(idKey);
    seenSignatures.add(signature);
    result.push(s);
  }
  return result;
}

/**
 * Filtrerer aftaler efter status-fane (`active`, `cancelled`, `all`), valgfrit datointerval (`fromDate`..`toDate`)
 * samt valgfri fritekst-søgning på klient, titel, behandler, klinik eller lokation.
 */
export function filterAppointments(
  appointments: AppointmentDto[],
  statusFilter: AppointmentStatusFilter,
  fromDate?: string,
  toDate?: string,
  searchQuery?: string
): AppointmentDto[] {
  const fromKey = fromDate?.trim() || "";
  const toKey = toDate?.trim() || "";
  const query = searchQuery?.trim().toLowerCase() || "";

  return appointments
    .filter((item) => {
      const status = item.status ?? "SCHEDULED";
      if (statusFilter === "active" && status === "CANCELLED") {
        return false;
      }
      if (statusFilter === "cancelled" && status !== "CANCELLED") {
        return false;
      }
      const datePart = item.startTime.slice(0, 10);
      if (fromKey && /^\d{4}-\d{2}-\d{2}$/.test(datePart) && datePart < fromKey) {
        return false;
      }
      if (toKey && /^\d{4}-\d{2}-\d{2}$/.test(datePart) && datePart > toKey) {
        return false;
      }
      if (query) {
        const haystack = [
          item.clientName,
          item.title,
          item.therapistName,
          item.organisationName,
          item.location,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(query)) {
          return false;
        }
      }
      return true;
    })
    .sort((a, b) => a.startTime.localeCompare(b.startTime));
}

/**
 * Opbygger en mandag-startende 6-ugers (42 celler) kalendermatrix for `(year, monthIndex0)`
 * med `null` for tomme celler, så kalenderhøjden forbliver stabil på tværs af alle måneder.
 */
export function buildCalendarMonthCells(
  year: number,
  monthIndex0: number
): Array<string | null> {
  const firstDay = new Date(year, monthIndex0, 1);
  const mondayOffset = (firstDay.getDay() + 6) % 7;
  const daysInMonth = new Date(year, monthIndex0 + 1, 0).getDate();
  const cells: Array<string | null> = Array.from(
    { length: mondayOffset },
    () => null
  );
  const mm = String(monthIndex0 + 1).padStart(2, "0");
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push(`${year}-${mm}-${String(d).padStart(2, "0")}`);
  }
  while (cells.length < 42) {
    cells.push(null);
  }
  return cells;
}

export function formatMonthYearHeading(
  year: number,
  monthIndex0: number,
  locale: SupportedUiLocale = "da"
): string {
  const idx = ((monthIndex0 % 12) + 12) % 12;
  return `${MONTH_NAMES_BY_LOCALE[locale][idx]} ${year}`;
}

export function formatIsoDateHuman(
  isoDate?: string | null,
  locale: SupportedUiLocale = "da"
): string {
  const match = isoDate?.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!match) return "";
  const [, yStr, mStr, dStr] = match;
  const cal = CALENDAR_LABELS_BY_LOCALE[locale];
  const monthIdx = Math.max(0, Math.min(11, Number(mStr) - 1));
  return `${Number(dStr)}${cal.dayDot} ${formatHumanMonth(cal.months[monthIdx], locale)} ${yStr}`;
}

// Flatten nested organisation/provider objects returned by /clinic/directory vs. flat fields from /clinic/services.
export function normalizeDirectoryProvider(
  raw: DirectoryProviderDto & {
    organisation?: { id?: string; name?: string };
  }
): DirectoryProviderDto {
  return {
    ...raw,
    organisationId: raw.organisationId || raw.organisation?.id,
    organisationName: raw.organisationName || raw.organisation?.name,
  };
}

export function normalizeDirectoryService(
  raw: DirectoryServiceDto & {
    provider?: { id?: string };
    organisation?: { id?: string };
    active?: boolean;
  }
): DirectoryServiceDto {
  return {
    ...raw,
    providerProfileId: raw.providerProfileId || raw.provider?.id,
    organisationId: raw.organisationId || raw.organisation?.id,
    isActive: raw.isActive ?? raw.active ?? true,
  };
}

// Backend Timefold workingHoursWindow emits canonical Danish "Lukket" for closed days.
export function localizeOpeningWindow(
  windowText: string,
  closedLabel: string
): string {
  return windowText.replaceAll("Lukket", closedLabel);
}

// Strip technical JGit [Branch:...] tags and rewrite embedded ISO timestamps into localized human dates.
export function formatGitCommitSummary(
  rawMessage: string,
  locale: SupportedUiLocale
): string {
  const withoutBranch = (rawMessage || "")
    .replace(/\s*\[Branch:[^\]]+\]\s*/gi, " ")
    .replace(/\s{2,}/g, " ")
    .trim();
  return withoutBranch.replace(
    /(\d{4}-\d{2}-\d{2})T(\d{2}:\d{2})(?::\d{2}(?:\.\d+)?)?(?:Z)?/g,
    (_, datePart: string, timePart: string) =>
      `${formatIsoDateHuman(datePart, locale)} · ${timePart}`
  );
}

export function formatBookingClientLabel(
  client: Pick<ClinicClientOptionDto, "fullName" | "email">
): string {
  const trimmedEmail = client.email?.trim();
  return trimmedEmail ? `${client.fullName} (${trimmedEmail})` : client.fullName;
}

export function filterBookingClients(
  clients: readonly ClinicClientOptionDto[],
  query: string
): ClinicClientOptionDto[] {
  const needle = query.trim().toLowerCase();
  if (!needle) return [...clients];
  return clients.filter((client) => {
    const haystack = `${client.fullName} ${client.email ?? ""}`.toLowerCase();
    return haystack.includes(needle);
  });
}

export function toProblemDetail(err: unknown): ProblemDetail {
  if (err instanceof FrontendDomainException) {
    return err.problem;
  }
  return {
    type: "about:blank",
    title: "Booking Error",
    status: 500,
    detail: err instanceof Error ? err.message : "Unexpected error",
    errorCode: ErrorCode.INTERNAL_ERROR,
    timestamp: new Date().toISOString(),
  };
}
