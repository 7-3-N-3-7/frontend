"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useBaseCrud, useOptionalAuth } from "@edujournal/core/ui";
import { useUiLocale } from "@edujournal/feature-i18n";
import { APPOINTMENT_COPY } from "./appointmentCopy";
import type {
  AppointmentDto,
  AppointmentGitCommitDto,
  AppointmentStatusFilter,
  TimefoldScheduleResponseDto,
  TimefoldSlotSuggestionDto,
} from "./appointmentTypes";
import {
  UUID_PATTERN,
  addMinutesToIsoLocal,
  filterAppointments,
  getTomorrowIsoDate,
  toDateTimeLocalInput,
  toProblemDetail,
} from "./appointmentUtils";
import { appointmentApi } from "./AppointmentApiService";
import { useClinicBookingDirectory } from "./useClinicBookingDirectory";
import { useWeeklyScheduleState } from "./useWeeklyScheduleState";

const APPOINTMENTS_PAGE_SIZE = 10;

export function useAppointmentController(portalMode?: "client" | "provider") {
  const auth = useOptionalAuth();
  const locale = useUiLocale();
  const copy = APPOINTMENT_COPY[locale];
  // Explicit portalMode overrides role inference; isProviderPortal requires a live UUID,
  // while !auth keeps weekly schedule editing testable outside AuthProvider.
  const hasLiveUuid = Boolean(auth?.user.id && UUID_PATTERN.test(auth.user.id));
  const isTherapist = Boolean(auth?.hasRole("PROVIDER"));
  const isClientMode =
    portalMode === "client" ||
    (portalMode !== "provider" && Boolean(auth && !isTherapist));
  const isProviderPortal = !isClientMode && isTherapist && hasLiveUuid;
  const canEditWeeklySchedule = !isClientMode && (isTherapist || !auth);

  const {
    items,
    loading,
    error,
    fetchAll,
    create,
    update,
    remove,
    clearError,
    setError,
  } = useBaseCrud(appointmentApi);

  const schedule = useWeeklyScheduleState({
    locale,
    copy,
    clearError,
    setError,
  });

  // Formular-tilstand
  const [clientName, setClientName] = useState("");
  const [clientSearch, setClientSearch] = useState("");
  const [selectedClientUuid, setSelectedClientUuid] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [title, setTitle] = useState("");
  const [selectedTherapistUuid, setSelectedTherapistUuid] = useState("");
  const [selectedServiceId, setSelectedServiceId] = useState("");
  const [bookingDate, setBookingDate] = useState(() => getTomorrowIsoDate());
  const [includeOutsideHours, setIncludeOutsideHours] = useState(false);
  const [slotsRefreshTick, setSlotsRefreshTick] = useState(0);

  // Filter-, søge-, paginerings- & fanetilstand
  const [statusFilter, setStatusFilter] =
    useState<AppointmentStatusFilter>("active");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [windowItems, setWindowItems] = useState<AppointmentDto[] | null>(null);
  const [filterLoading, setFilterLoading] = useState(false);

  // Bekræftelsesdialog før aflysning + succesbesked ved ny booking
  const [pendingCancelAppointment, setPendingCancelAppointment] =
    useState<AppointmentDto | null>(null);
  const [bookingSuccessMsg, setBookingSuccessMsg] = useState<string | null>(null);
  const [locallyCancelledItems, setLocallyCancelledItems] = useState<AppointmentDto[]>([]);

  // Timefold AI-panel
  const [showTimefold, setShowTimefold] = useState(false);
  const [timefoldTherapistUuid, setTimefoldTherapistUuid] = useState("");
  const [timefoldDate, setTimefoldDate] = useState(() => getTomorrowIsoDate());
  const [timefoldDuration, setTimefoldDuration] = useState(60);
  const [timefoldPreferredTime, setTimefoldPreferredTime] = useState("10:00");
  const [timefoldResult, setTimefoldResult] =
    useState<TimefoldScheduleResponseDto | null>(null);
  const [timefoldLoading, setTimefoldLoading] = useState(false);

  // Inline Ombook + Ændringshistorik
  const [rescheduleId, setRescheduleId] = useState<string | null>(null);
  const [rescheduleDate, setRescheduleDate] = useState("");
  const [rescheduleDuration, setRescheduleDuration] = useState(60);
  const [rescheduleSlots, setRescheduleSlots] =
    useState<TimefoldScheduleResponseDto | null>(null);
  const [rescheduleSlotsLoading, setRescheduleSlotsLoading] = useState(false);
  const [rescheduleStart, setRescheduleStart] = useState("");
  const [rescheduleEnd, setRescheduleEnd] = useState("");
  const [gitHistoryById, setGitHistoryById] = useState<
    Record<string, AppointmentGitCommitDto[] | undefined>
  >({});
  const [openHistoryId, setOpenHistoryId] = useState<string | null>(null);
  const [historyLoadingId, setHistoryLoadingId] = useState<string | null>(null);

  const directory = useClinicBookingDirectory({
    authUser: auth?.user,
    hasLiveUuid,
    isClientMode,
    isProviderPortal,
    showSchedulePanel: schedule.showSchedulePanel,
    weeklySchedule: schedule.weeklySchedule,
    setWeeklySchedule: schedule.setWeeklySchedule,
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
  });

  // Prefill og lås klientnavn i Klientportalen
  useEffect(() => {
    if (isClientMode && auth?.user.name) {
      setClientName(auth.user.name);
      setIncludeOutsideHours(false);
    }
  }, [isClientMode, auth?.user.name]);

  // Beregn altid sluttidspunktet automatisk ud fra starttid + valgte ydelses varighed
  useEffect(() => {
    if (startTime && directory.selectedService) {
      const computedEnd = addMinutesToIsoLocal(
        startTime,
        directory.activeDurationMinutes
      );
      if (computedEnd && computedEnd !== endTime) {
        setEndTime(computedEnd);
      }
    }
  }, [
    startTime,
    directory.selectedService,
    directory.activeDurationMinutes,
    endTime,
  ]);

  // Hent ledige Timefold-tider ved inline Ombook
  useEffect(() => {
    if (!hasLiveUuid || !rescheduleId || !rescheduleDate) {
      setRescheduleSlots(null);
      return;
    }
    const targetApt = items.find((a) => a.id === rescheduleId);
    const targetTherapist =
      targetApt?.therapistUuid || directory.effectiveTherapistUuid;
    if (!targetTherapist) {
      setRescheduleSlots(null);
      return;
    }
    let cancelled = false;
    setRescheduleSlotsLoading(true);
    appointmentApi
      .getOptimalSlots({
        therapistUuid: targetTherapist,
        date: rescheduleDate,
        durationMinutes: rescheduleDuration,
        // Exclude the appointment being rescheduled so Timefold does not treat its current slot as a conflict.
        excludeAppointmentId: rescheduleId,
        includeOutsideHours: isProviderPortal && includeOutsideHours,
      })
      .then((res) => {
        if (!cancelled) setRescheduleSlots(res);
      })
      .catch(() => {
        if (!cancelled) setRescheduleSlots(null);
      })
      .finally(() => {
        if (!cancelled) setRescheduleSlotsLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [
    hasLiveUuid,
    rescheduleId,
    rescheduleDate,
    rescheduleDuration,
    items,
    directory.effectiveTherapistUuid,
    isProviderPortal,
    includeOutsideHours,
  ]);

  // Keep locally cancelled appointments visible under the Cancelled tab after useBaseCrud.remove() drops them from items.
  const rawSourceItems = useMemo(() => {
    const baseList = windowItems ?? items;
    if (locallyCancelledItems.length === 0) return baseList;
    const existingIds = new Set(baseList.map((a) => a.id).filter(Boolean));
    const extras = locallyCancelledItems.filter((c) => c.id && !existingIds.has(c.id));
    return extras.length > 0 ? [...baseList, ...extras] : baseList;
  }, [windowItems, items, locallyCancelledItems]);

  // Scope appointments to the current user while allowing ownerless legacy/unit-test fixtures through.
  const activeSourceItems = useMemo(() => {
    if (!hasLiveUuid || !auth?.user.id) return rawSourceItems;
    return rawSourceItems.filter((a) =>
      isClientMode
        ? !a.clientUuid || a.clientUuid === auth.user.id
        : !a.therapistUuid || a.therapistUuid === auth.user.id
    );
  }, [rawSourceItems, hasLiveUuid, auth?.user.id, isClientMode]);

  const activeCount = useMemo(
    () =>
      activeSourceItems.filter((a) => (a.status ?? "SCHEDULED") !== "CANCELLED")
        .length,
    [activeSourceItems]
  );

  const cancelledCount = useMemo(
    () => activeSourceItems.filter((a) => a.status === "CANCELLED").length,
    [activeSourceItems]
  );

  const displayedAppointments = useMemo(
    () =>
      filterAppointments(
        activeSourceItems,
        statusFilter,
        dateFrom,
        dateTo,
        searchQuery
      ),
    [activeSourceItems, statusFilter, dateFrom, dateTo, searchQuery]
  );

  const totalPages = Math.max(
    1,
    Math.ceil(displayedAppointments.length / APPOINTMENTS_PAGE_SIZE)
  );
  const safePage = Math.min(currentPage, totalPages);
  const paginatedAppointments = useMemo(() => {
    const startIdx = (safePage - 1) * APPOINTMENTS_PAGE_SIZE;
    return displayedAppointments.slice(
      startIdx,
      startIdx + APPOINTMENTS_PAGE_SIZE
    );
  }, [displayedAppointments, safePage]);

  useEffect(() => {
    setCurrentPage(1);
  }, [statusFilter, searchQuery, dateFrom, dateTo, windowItems]);

  const handleSelectService = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    const chosen = directory.filteredServices.find((s) => s.id === serviceId);
    if (!chosen) return;
    setTitle(chosen.name);
    if (chosen.durationMinutes && chosen.durationMinutes > 0) {
      setTimefoldDuration(chosen.durationMinutes);
      if (startTime) {
        const computedEnd = addMinutesToIsoLocal(
          startTime,
          chosen.durationMinutes
        );
        if (computedEnd) setEndTime(computedEnd);
      }
    }
  };

  const handleSelectBookingDate = (isoDate: string) => {
    setBookingDate(isoDate);
    if (startTime && !startTime.startsWith(isoDate)) {
      setStartTime("");
      setEndTime("");
    }
  };

  const handleSelectBookingSlot = (slot: TimefoldSlotSuggestionDto) => {
    const nextStart = toDateTimeLocalInput(slot.startTime);
    const nextEnd =
      addMinutesToIsoLocal(nextStart, directory.activeDurationMinutes) ||
      toDateTimeLocalInput(slot.endTime);
    setStartTime(nextStart);
    setEndTime(nextEnd);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBookingSuccessMsg(null);
    const resolvedEnd =
      endTime || addMinutesToIsoLocal(startTime, directory.activeDurationMinutes);
    const created = await create({
      clientName,
      clientUuid:
        isClientMode && hasLiveUuid
          ? auth?.user.id
          : isProviderPortal && selectedClientUuid
            ? selectedClientUuid
            : undefined,
      therapistUuid: directory.effectiveTherapistUuid || undefined,
      serviceId: selectedServiceId || undefined,
      startTime,
      endTime: resolvedEnd || undefined,
      title: title || copy.defaultConsultationTitle,
      status: "SCHEDULED",
    });
    if (created) {
      setWindowItems(null);
      if (!isClientMode) {
        setClientName("");
        setClientSearch("");
        setSelectedClientUuid("");
      }
      setStartTime("");
      setEndTime("");
      setTitle(directory.selectedService?.name || "");
      setSlotsRefreshTick((n) => n + 1);
      setBookingSuccessMsg(copy.bookingSuccessNotice);
    }
  };

  // Client portal queries the server-side date window endpoint; provider/offline modes filter loaded items client-side.
  const handleApplyDateFilter = async () => {
    if (hasLiveUuid && isClientMode && auth?.user.id && (dateFrom || dateTo)) {
      setFilterLoading(true);
      clearError();
      try {
        const scoped = await appointmentApi.getClientAppointmentsInWindow(
          auth.user.id,
          dateFrom || undefined,
          dateTo || undefined
        );
        setWindowItems(scoped);
      } catch (err) {
        setError(toProblemDetail(err));
      } finally {
        setFilterLoading(false);
      }
    } else {
      setWindowItems(null);
    }
  };

  const handleResetDateFilter = () => {
    setDateFrom("");
    setDateTo("");
    setWindowItems(null);
  };

  const handleToggleTimefold = () => {
    const next = !showTimefold;
    setShowTimefold(next);
    if (next && !directory.directoryLoaded) {
      void directory.loadDirectory();
    }
  };

  const handleFetchTimefoldSlots = async () => {
    const targetTherapist =
      timefoldTherapistUuid || directory.effectiveTherapistUuid;
    setTimefoldLoading(true);
    clearError();
    try {
      const response = await appointmentApi.getOptimalSlots({
        therapistUuid: targetTherapist,
        date: timefoldDate,
        durationMinutes: timefoldDuration,
        preferredTime: timefoldPreferredTime || undefined,
        includeOutsideHours: isProviderPortal && includeOutsideHours,
      });
      setTimefoldResult(response);
    } catch (err) {
      setError(toProblemDetail(err));
    } finally {
      setTimefoldLoading(false);
    }
  };

  const applyTimefoldSlot = (slotStart: string, slotEnd: string) => {
    const normalizedStart = toDateTimeLocalInput(slotStart);
    const derivedDate = normalizedStart.slice(0, 10);
    if (/^\d{4}-\d{2}-\d{2}$/.test(derivedDate)) {
      setBookingDate(derivedDate);
    }
    setStartTime(normalizedStart);
    const resolvedEnd = directory.selectedService
      ? addMinutesToIsoLocal(normalizedStart, directory.activeDurationMinutes)
      : toDateTimeLocalInput(slotEnd);
    setEndTime(resolvedEnd);
    if (!isProviderPortal && timefoldTherapistUuid) {
      setSelectedTherapistUuid(timefoldTherapistUuid);
    }
  };

  const startReschedule = (item: AppointmentDto) => {
    const startVal = toDateTimeLocalInput(item.startTime);
    const endVal = toDateTimeLocalInput(item.endTime);
    let dur = 60;
    if (startVal && endVal) {
      const diffMins = Math.round((Date.parse(endVal) - Date.parse(startVal)) / 60000);
      if (diffMins > 0) dur = diffMins;
    }
    setRescheduleId(item.id!);
    setRescheduleDuration(dur);
    setRescheduleDate(
      /^\d{4}-\d{2}-\d{2}/.test(startVal) ? startVal.slice(0, 10) : getTomorrowIsoDate()
    );
    setRescheduleStart(startVal);
    setRescheduleEnd(endVal || addMinutesToIsoLocal(startVal, dur));
  };

  const handleSaveReschedule = async (item: AppointmentDto) => {
    const updated = await update(item.id!, {
      ...item,
      startTime: rescheduleStart,
      endTime: rescheduleEnd || undefined,
    });
    if (updated) {
      setWindowItems((prev) =>
        prev ? prev.map((entry) => (entry.id === item.id ? updated : entry)) : null
      );
      setRescheduleId(null);
      setSlotsRefreshTick((n) => n + 1);
    }
  };

  const handleCancelAppointment = async (targetEntry: AppointmentDto) => {
    const id = targetEntry.id!;
    const ok = await remove(id);
    if (ok) {
      setWindowItems((prev) =>
        prev
          ? prev.map((entry) =>
              entry.id === id ? { ...entry, status: "CANCELLED" } : entry
            )
          : null
      );
      const cancelledCopy: AppointmentDto = {
        ...targetEntry,
        id,
        status: "CANCELLED",
      };
      setLocallyCancelledItems((prev) => [
        ...prev.filter((entry) => entry.id !== id),
        cancelledCopy,
      ]);
      setBookingSuccessMsg(copy.cancelSuccessNotice);
      setSlotsRefreshTick((n) => n + 1);
    }
  };

  const handleToggleGitHistory = async (id: string) => {
    if (openHistoryId === id) {
      setOpenHistoryId(null);
      return;
    }
    setOpenHistoryId(id);
    if (gitHistoryById[id]) return;
    setHistoryLoadingId(id);
    try {
      const commits = await appointmentApi.getGitHistory(id);
      setGitHistoryById((prev) => ({ ...prev, [id]: commits }));
    } catch (err) {
      setError(toProblemDetail(err));
    } finally {
      setHistoryLoadingId(null);
    }
  };

  const busy = loading || filterLoading;

  return {
    auth,
    locale,
    copy,
    hasLiveUuid,
    isClientMode,
    isProviderPortal,
    canEditWeeklySchedule,
    busy,
    error,
    clearError,
    fetchAll,
    clientName,
    setClientName,
    clientSearch,
    setClientSearch,
    selectedClientUuid,
    setSelectedClientUuid,
    startTime,
    setStartTime,
    endTime,
    setEndTime,
    title,
    setTitle,
    effectiveTherapistUuid: directory.effectiveTherapistUuid,
    setSelectedTherapistUuid,
    selectedServiceId,
    selectedService: directory.selectedService,
    bookingDate,
    includeOutsideHours,
    setIncludeOutsideHours,
    providers: directory.providers,
    selectableProviders: directory.selectableProviders,
    filteredServices: directory.filteredServices,
    servicesLoading: directory.servicesLoading,
    clinicClients: directory.clinicClients,
    bookingSlots: directory.bookingSlots,
    bookingSlotsLoading: directory.bookingSlotsLoading,
    selectedProviderSchedule: directory.selectedProviderSchedule,
    statusFilter,
    setStatusFilter,
    searchQuery,
    setSearchQuery,
    dateFrom,
    setDateFrom,
    dateTo,
    setDateTo,
    hasWindowItems: Boolean(windowItems),
    activeCount,
    cancelledCount,
    totalSourceCount: activeSourceItems.length,
    displayedCount: displayedAppointments.length,
    paginatedAppointments,
    safePage,
    totalPages,
    goPrevPage: () => setCurrentPage((p) => Math.max(1, p - 1)),
    goNextPage: () => setCurrentPage((p) => Math.min(totalPages, p + 1)),
    pendingCancelAppointment,
    setPendingCancelAppointment,
    bookingSuccessMsg,
    setBookingSuccessMsg,
    showTimefold,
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
    rescheduleId,
    setRescheduleId,
    rescheduleDate,
    setRescheduleDate,
    rescheduleDuration,
    rescheduleSlots,
    rescheduleSlotsLoading,
    rescheduleStart,
    setRescheduleStart,
    rescheduleEnd,
    setRescheduleEnd,
    gitHistoryById,
    openHistoryId,
    historyLoadingId,
    schedule,
    handleSelectService,
    handleSelectBookingDate,
    handleSelectBookingSlot,
    handleSubmit,
    handleApplyDateFilter,
    handleResetDateFilter,
    handleToggleTimefold,
    handleFetchTimefoldSlots,
    applyTimefoldSlot,
    startReschedule,
    handleSaveReschedule,
    handleCancelAppointment,
    handleToggleGitHistory,
  };
}
