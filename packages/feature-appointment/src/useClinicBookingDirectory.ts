"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import type { AuthenticatedUser } from "@edujournal/core/domain";
import type {
  ClinicClientOptionDto,
  DirectoryProviderDto,
  DirectoryServiceDto,
  TimefoldScheduleResponseDto,
  WeeklyScheduleConfig,
} from "./appointmentTypes";
import {
  deduplicateProviders,
  deduplicateServices,
  normalizeDirectoryProvider,
  normalizeDirectoryService,
} from "./appointmentUtils";
import { appointmentApi } from "./AppointmentApiService";
import { isDayClosed, parseWeeklySchedule } from "./weeklyScheduleUtils";

export interface UseClinicBookingDirectoryParams {
  authUser: AuthenticatedUser | null | undefined;
  hasLiveUuid: boolean;
  isClientMode: boolean;
  isProviderPortal: boolean;
  showSchedulePanel: boolean;
  weeklySchedule: WeeklyScheduleConfig;
  setWeeklySchedule: (config: WeeklyScheduleConfig) => void;
  selectedTherapistUuid: string;
  setSelectedTherapistUuid: React.Dispatch<React.SetStateAction<string>>;
  setTimefoldTherapistUuid: React.Dispatch<React.SetStateAction<string>>;
  selectedServiceId: string;
  setSelectedServiceId: React.Dispatch<React.SetStateAction<string>>;
  setTitle: (val: string) => void;
  startTime: string;
  setStartTime: (val: string) => void;
  setEndTime: (val: string) => void;
  bookingDate: string;
  setBookingDate: (val: string) => void;
  timefoldDuration: number;
  setTimefoldDuration: (val: number) => void;
  includeOutsideHours: boolean;
  slotsRefreshTick: number;
}

export function useClinicBookingDirectory(params: UseClinicBookingDirectoryParams) {
  const {
    authUser,
    hasLiveUuid,
    isClientMode,
    isProviderPortal,
    showSchedulePanel,
    weeklySchedule,
    setWeeklySchedule,
    selectedTherapistUuid,
    setSelectedTherapistUuid,
    setTimefoldTherapistUuid,
    selectedServiceId,
    setSelectedServiceId,
    setTitle,
    startTime,
    setStartTime,
    setEndTime,
    bookingDate,
    setBookingDate,
    timefoldDuration,
    setTimefoldDuration,
    includeOutsideHours,
    slotsRefreshTick,
  } = params;

  const [providers, setProviders] = useState<DirectoryProviderDto[]>([]);
  const [services, setServices] = useState<DirectoryServiceDto[]>([]);
  const [therapistServices, setTherapistServices] = useState<DirectoryServiceDto[]>([]);
  const [servicesLoading, setServicesLoading] = useState(false);
  const [clinicClients, setClinicClients] = useState<ClinicClientOptionDto[]>([]);
  const [directoryLoaded, setDirectoryLoaded] = useState(false);
  const [bookingSlots, setBookingSlots] =
    useState<TimefoldScheduleResponseDto | null>(null);
  const [bookingSlotsLoading, setBookingSlotsLoading] = useState(false);

  // Lås behandler til indlogget terapeut i Behandlerportalen og indlæs klientliste (ekskl. sig selv)
  useEffect(() => {
    if (isProviderPortal && authUser?.id) {
      setSelectedTherapistUuid(authUser.id);
      setTimefoldTherapistUuid((prev) => prev || authUser.id);
      let cancelled = false;
      appointmentApi
        .getClinicClients()
        .then((rows) => {
          if (cancelled) return;
          const ownEmail = authUser.email?.toLowerCase();
          const filtered = rows.filter(
            (c) =>
              c.userId !== authUser.id &&
              (!ownEmail || c.email?.toLowerCase() !== ownEmail)
          );
          setClinicClients(filtered);
        })
        .catch(() => {
          // Valgfri klientliste; manuelt klientnavn virker stadig
        });
      return () => {
        cancelled = true;
      };
    }
  }, [
    isProviderPortal,
    authUser?.id,
    authUser?.email,
    setSelectedTherapistUuid,
    setTimefoldTherapistUuid,
  ]);

  const loadDirectory = useCallback(async () => {
    setDirectoryLoaded(true);
    try {
      const dir = await appointmentApi.getClinicDirectory();
      const loadedProviders = deduplicateProviders(
        Array.isArray(dir?.providers)
          ? dir.providers.map((p) => normalizeDirectoryProvider(p))
          : []
      );
      const loadedServices = deduplicateServices(
        Array.isArray(dir?.services)
          ? dir.services.map((s) => normalizeDirectoryService(s))
          : []
      );
      setProviders(loadedProviders);
      setServices(loadedServices);

      // Exclude self in client mode and prefer a provider with an ACTIVE GDPR handshake over the first directory entry.
      const pool = isProviderPortal
        ? loadedProviders.filter((p) => p.userUuid === authUser?.id)
        : isClientMode && hasLiveUuid
          ? loadedProviders.filter((p) => p.userUuid !== authUser?.id)
          : loadedProviders;

      if (pool.length > 0) {
        let preferred = pool[0];
        if (isClientMode && hasLiveUuid && authUser?.id) {
          try {
            const hsRes = await fetch(
              `/api/backend/clinic/handshakes/client/${encodeURIComponent(authUser.id)}`,
              { credentials: "same-origin", cache: "no-store" }
            );
            if (hsRes.ok) {
              const hsList = (await hsRes.json()) as Array<{
                therapistUuid?: string;
                status?: string;
              }>;
              if (Array.isArray(hsList)) {
                const activeMatch = hsList.find(
                  (h) =>
                    String(h?.status || "").toUpperCase() === "ACTIVE" &&
                    pool.some((p) => p.userUuid === h.therapistUuid)
                );
                const foundProvider = activeMatch
                  ? pool.find((p) => p.userUuid === activeMatch.therapistUuid)
                  : undefined;
                if (foundProvider) {
                  preferred = foundProvider;
                }
              }
            }
          } catch {
            // Optional ACTIVE handshake pre-selection
          }
        }
        setSelectedTherapistUuid((prev) => prev || preferred.userUuid);
        setTimefoldTherapistUuid((prev) => prev || preferred.userUuid);
        if (preferred.workingHoursJson && isProviderPortal) {
          setWeeklySchedule(parseWeeklySchedule(preferred.workingHoursJson));
        }
      } else if (isClientMode && hasLiveUuid) {
        setSelectedTherapistUuid("");
        setTimefoldTherapistUuid("");
      }
    } catch {
      // Directory er valgfri; booking fungerer også uden kataloget
    }
  }, [
    authUser?.id,
    isClientMode,
    isProviderPortal,
    hasLiveUuid,
    setWeeklySchedule,
    setSelectedTherapistUuid,
    setTimefoldTherapistUuid,
  ]);

  useEffect(() => {
    if (hasLiveUuid && !directoryLoaded) {
      void loadDirectory();
    }
  }, [hasLiveUuid, directoryLoaded, loadDirectory]);

  const selectableProviders = useMemo(() => {
    if (isProviderPortal && authUser?.id) {
      const own = providers.find((p) => p.userUuid === authUser.id);
      return [
        own ?? {
          userUuid: authUser.id,
          displayName: authUser.name || authUser.email || authUser.id,
        },
      ];
    }
    if (isClientMode && hasLiveUuid) {
      return providers.filter((p) => p.userUuid !== authUser?.id);
    }
    return providers;
  }, [
    providers,
    isProviderPortal,
    isClientMode,
    hasLiveUuid,
    authUser?.id,
    authUser?.name,
    authUser?.email,
  ]);

  const effectiveTherapistUuid = isProviderPortal
    ? authUser!.id
    : selectedTherapistUuid;

  // Dynamisk hentning af valgte behandlers aktive ydelser
  useEffect(() => {
    if (!hasLiveUuid) return;
    if (!effectiveTherapistUuid) {
      setTherapistServices([]);
      setSelectedServiceId("");
      return;
    }
    let cancelled = false;
    setServicesLoading(true);
    appointmentApi
      .getTherapistServices(effectiveTherapistUuid)
      .then((fetched) => {
        if (cancelled) return;
        setTherapistServices(fetched);
        if (fetched.length === 0) {
          setSelectedServiceId("");
          setTitle("");
          setStartTime("");
          setEndTime("");
        } else {
          setSelectedServiceId((prev) => {
            const match = fetched.find((s) => s.id === prev) ?? fetched[0];
            setTitle(match.name);
            if (match.durationMinutes && match.durationMinutes > 0) {
              setTimefoldDuration(match.durationMinutes);
            }
            return match.id;
          });
        }
      })
      .catch(() => {
        if (cancelled) return;
        setTherapistServices([]);
        setSelectedServiceId("");
      })
      .finally(() => {
        if (!cancelled) setServicesLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [
    hasLiveUuid,
    effectiveTherapistUuid,
    setSelectedServiceId,
    setTitle,
    setStartTime,
    setEndTime,
    setTimefoldDuration,
  ]);

  const filteredServices = useMemo(() => {
    if (hasLiveUuid && effectiveTherapistUuid) {
      return deduplicateServices(therapistServices);
    }
    return deduplicateServices(services);
  }, [hasLiveUuid, effectiveTherapistUuid, therapistServices, services]);

  const selectedService = useMemo(
    () => filteredServices.find((s) => s.id === selectedServiceId) || null,
    [filteredServices, selectedServiceId]
  );

  const activeDurationMinutes =
    selectedService?.durationMinutes && selectedService.durationMinutes > 0
      ? selectedService.durationMinutes
      : timefoldDuration;

  // Preview unsaved schedule edits live for providers; ignore legacy plain-text hours lacking per-day closed flags.
  const selectedProviderSchedule = useMemo<WeeklyScheduleConfig | null>(() => {
    if (isProviderPortal && showSchedulePanel) {
      return weeklySchedule;
    }
    const prov = providers.find((p) => p.userUuid === effectiveTherapistUuid);
    const rawJson = prov?.workingHoursJson?.trim();
    if (rawJson && rawJson.startsWith("{") && rawJson.includes('"days"')) {
      return parseWeeklySchedule(rawJson);
    }
    return null;
  }, [
    isProviderPortal,
    showSchedulePanel,
    weeklySchedule,
    providers,
    effectiveTherapistUuid,
  ]);

  // Advance closed default dates to the next open day (capped at 14 days); anchor at 12:00Z to avoid DST drift.
  useEffect(() => {
    if (!selectedProviderSchedule || startTime || !bookingDate) return;
    if (!isDayClosed(selectedProviderSchedule, bookingDate)) return;
    const baseMs = Date.parse(`${bookingDate}T12:00:00Z`);
    if (Number.isNaN(baseMs)) return;
    for (let offset = 1; offset <= 14; offset += 1) {
      const candidateIso = new Date(baseMs + offset * 86400000)
        .toISOString()
        .slice(0, 10);
      if (!isDayClosed(selectedProviderSchedule, candidateIso)) {
        setBookingDate(candidateIso);
        break;
      }
    }
  }, [selectedProviderSchedule, bookingDate, startTime, setBookingDate]);

  // Hent live Timefold AI ledige tidsslots når behandler, dato eller ydelse skifter
  useEffect(() => {
    if (!hasLiveUuid || !effectiveTherapistUuid || !bookingDate) {
      setBookingSlots(null);
      return;
    }
    let cancelled = false;
    setBookingSlotsLoading(true);
    appointmentApi
      .getOptimalSlots({
        therapistUuid: effectiveTherapistUuid,
        date: bookingDate,
        durationMinutes: activeDurationMinutes,
        includeOutsideHours: isProviderPortal && includeOutsideHours,
      })
      .then((res) => {
        if (!cancelled) setBookingSlots(res);
      })
      .catch(() => {
        if (!cancelled) setBookingSlots(null);
      })
      .finally(() => {
        if (!cancelled) setBookingSlotsLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [
    hasLiveUuid,
    effectiveTherapistUuid,
    bookingDate,
    activeDurationMinutes,
    isProviderPortal,
    includeOutsideHours,
    slotsRefreshTick,
  ]);

  return {
    providers,
    clinicClients,
    directoryLoaded,
    loadDirectory,
    selectableProviders,
    effectiveTherapistUuid,
    filteredServices,
    selectedService,
    servicesLoading,
    activeDurationMinutes,
    selectedProviderSchedule,
    bookingSlots,
    bookingSlotsLoading,
  };
}
