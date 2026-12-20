"use client";

import React from "react";
import type { SupportedUiLocale } from "@edujournal/feature-i18n";
import type { AppointmentCopy } from "./appointmentCopy";
import type {
  ClinicClientOptionDto,
  DirectoryProviderDto,
  DirectoryServiceDto,
  TimefoldScheduleResponseDto,
  TimefoldSlotSuggestionDto,
  WeeklyScheduleConfig,
} from "./appointmentTypes";
import {
  filterBookingClients,
  formatBookingClientLabel,
  formatIsoDateHuman,
  getTodayIsoDate,
  localizeOpeningWindow,
  toDateTimeLocalInput,
} from "./appointmentUtils";
import { BookingCalendarGrid } from "./BookingCalendarPickers";

export interface AppointmentFormProps {
  locale: SupportedUiLocale;
  copy: AppointmentCopy;
  hasLiveUuid: boolean;
  isClientMode: boolean;
  isProviderPortal: boolean;
  authUserName?: string;
  busy: boolean;
  clientName: string;
  setClientName: (val: string) => void;
  clientSearch: string;
  setClientSearch: (val: string) => void;
  selectedClientUuid: string;
  setSelectedClientUuid: (val: string) => void;
  clinicClients: ClinicClientOptionDto[];
  effectiveTherapistUuid: string;
  setSelectedTherapistUuid: (val: string) => void;
  selectableProviders: DirectoryProviderDto[];
  selectedServiceId: string;
  selectedService: DirectoryServiceDto | null;
  filteredServices: DirectoryServiceDto[];
  servicesLoading: boolean;
  onSelectService: (serviceId: string) => void;
  title: string;
  setTitle: (val: string) => void;
  bookingDate: string;
  onSelectBookingDate: (isoDate: string) => void;
  selectedProviderSchedule: WeeklyScheduleConfig | null;
  includeOutsideHours: boolean;
  setIncludeOutsideHours: (val: boolean) => void;
  bookingSlots: TimefoldScheduleResponseDto | null;
  bookingSlotsLoading: boolean;
  onSelectBookingSlot: (slot: TimefoldSlotSuggestionDto) => void;
  startTime: string;
  setStartTime: (val: string) => void;
  endTime: string;
  setEndTime: (val: string) => void;
  onSubmit: (e: React.FormEvent) => void;
}

export const AppointmentForm: React.FC<AppointmentFormProps> = ({
  locale,
  copy,
  hasLiveUuid,
  isClientMode,
  isProviderPortal,
  authUserName,
  busy,
  clientName,
  setClientName,
  clientSearch,
  setClientSearch,
  selectedClientUuid,
  setSelectedClientUuid,
  clinicClients,
  effectiveTherapistUuid,
  setSelectedTherapistUuid,
  selectableProviders,
  selectedServiceId,
  selectedService,
  filteredServices,
  servicesLoading,
  onSelectService,
  title,
  setTitle,
  bookingDate,
  onSelectBookingDate,
  selectedProviderSchedule,
  includeOutsideHours,
  setIncludeOutsideHours,
  bookingSlots,
  bookingSlotsLoading,
  onSelectBookingSlot,
  startTime,
  setStartTime,
  endTime,
  setEndTime,
  onSubmit,
}) => {
  const filteredClinicClients = filterBookingClients(clinicClients, clientSearch);

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 sm:p-5 space-y-4"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="flex flex-col gap-1">
          <label className="text-xs font-semibold text-slate-600">
            {copy.clientNameLabel}
          </label>
          {isProviderPortal && clinicClients.length > 0 && (
            <>
              <input
                type="search"
                value={clientSearch}
                onChange={(e) => setClientSearch(e.target.value)}
                aria-label={copy.searchClientPlaceholder}
                placeholder={copy.searchClientPlaceholder}
                data-testid="search-booking-client"
                className="w-full min-h-11 mb-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-600 focus:outline-none"
              />
              <select
                value={selectedClientUuid}
                onChange={(e) => {
                  const uuid = e.target.value;
                  setSelectedClientUuid(uuid);
                  const picked = clinicClients.find((c) => c.userId === uuid);
                  if (picked?.fullName) {
                    setClientName(picked.fullName);
                  }
                }}
                data-testid="select-booking-client"
                className="w-full min-h-11 mb-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
              >
                <option value="">{copy.selectClientPlaceholder}</option>
                {filteredClinicClients.map((c, idx) => (
                  <option key={c.userId || `${c.fullName}-${idx}`} value={c.userId || ""}>
                    {formatBookingClientLabel(c)}
                  </option>
                ))}
                {filteredClinicClients.length === 0 && (
                  <option value="" disabled>
                    {copy.noClientMatchesText}
                  </option>
                )}
              </select>
              {filteredClinicClients.length === 0 && (
                <p
                  data-testid="booking-client-search-empty"
                  className="text-xs text-amber-700 m-0"
                >
                  {copy.noClientMatchesText}
                </p>
              )}
            </>
          )}
          <input
            type="text"
            placeholder={copy.clientNamePlaceholder}
            value={clientName}
            readOnly={isClientMode && Boolean(authUserName)}
            onChange={(e) => {
              setClientName(e.target.value);
              if (selectedClientUuid) setSelectedClientUuid("");
            }}
            data-testid="input-clientName"
            className={`w-full min-h-11 rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-teal-600 focus:outline-none ${
              isClientMode && authUserName
                ? "bg-slate-100 text-slate-700 cursor-not-allowed"
                : "bg-white text-slate-900"
            }`}
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs font-semibold text-slate-600">
            {copy.therapistLabel}
          </label>
          <select
            value={effectiveTherapistUuid}
            disabled={isProviderPortal}
            onChange={(e) => setSelectedTherapistUuid(e.target.value)}
            data-testid="select-therapist"
            className="w-full h-11 min-h-11 truncate rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-600 focus:outline-none disabled:bg-slate-100 disabled:text-slate-700"
          >
            {!isProviderPortal && (
              <option value="">{copy.selectTherapistOption}</option>
            )}
            {selectableProviders.map((p) => (
              <option key={p.userUuid || p.id || p.displayName} value={p.userUuid}>
                {p.displayName}
                {p.organisationName ? ` (${p.organisationName})` : ""}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs font-semibold text-slate-600">
            {copy.serviceLabel}
          </label>
          <select
            value={selectedServiceId}
            disabled={
              servicesLoading ||
              (hasLiveUuid && Boolean(effectiveTherapistUuid) && filteredServices.length === 0)
            }
            onChange={(e) => onSelectService(e.target.value)}
            data-testid="select-service"
            className="w-full min-h-11 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-600 focus:outline-none disabled:bg-slate-100 disabled:text-slate-500"
          >
            <option value="">
              {servicesLoading
                ? copy.loadingServices
                : hasLiveUuid && effectiveTherapistUuid && filteredServices.length === 0
                  ? copy.noServicesOption
                  : copy.selectServiceOption}
            </option>
            {filteredServices.map((s) => {
              // Avoid duplicating "(60 min)" when the backend service name already embeds its duration.
              const hasDurInName =
                Boolean(s.durationMinutes) &&
                new RegExp(`\\(\\s*${s.durationMinutes}\\s*min\\s*\\)`, "i").test(s.name);
              return (
                <option key={s.id} value={s.id}>
                  {s.name}
                  {s.durationMinutes && !hasDurInName ? ` (${s.durationMinutes} min)` : ""}
                </option>
              );
            })}
          </select>
          {hasLiveUuid &&
            Boolean(effectiveTherapistUuid) &&
            !servicesLoading &&
            filteredServices.length === 0 && (
              <p
                data-testid="no-therapist-services-notice"
                className="text-[11px] font-medium text-amber-700 mt-0.5 mb-0"
              >
                {copy.noServicesNotice}
              </p>
            )}
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs font-semibold text-slate-600">
            {copy.sessionTitleLabel}
          </label>
          <input
            type="text"
            placeholder={copy.sessionTitlePlaceholder}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            data-testid="input-title"
            className="w-full min-h-11 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-600 focus:outline-none"
          />
        </div>
      </div>

      {/* Visuel Månedskalender + Klikbare Timefold AI Tidsslots + Auto-beregnet Sluttidspunkt */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <div className="lg:col-span-5 space-y-1.5">
          <div className="text-xs font-semibold text-slate-600">{copy.calendarTitle}</div>
          <BookingCalendarGrid
            selectedDate={bookingDate}
            onSelectDate={onSelectBookingDate}
            locale={locale}
            copy={copy}
            minDate={getTodayIsoDate()}
            weeklySchedule={selectedProviderSchedule}
            allowClosedDays={isProviderPortal && includeOutsideHours}
            testId="booking-calendar"
          />
        </div>

        <div className="lg:col-span-7 space-y-3">
          <div
            data-testid="booking-timefold-slots"
            className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xs space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-800">
                <i className="bi bi-cpu text-teal-700" aria-hidden="true" />
                <span>{copy.slotsTitle}</span>
                <span className="rounded-full bg-teal-50 border border-teal-200 px-2 py-0.5 text-[11px] font-medium text-teal-800">
                  {formatIsoDateHuman(bookingDate, locale)}
                </span>
              </div>
              {bookingSlots?.workingHoursWindow && (
                <span className="text-[11px] font-medium text-slate-500">
                  {copy.openingHoursPrefix}:{" "}
                  {localizeOpeningWindow(bookingSlots.workingHoursWindow, copy.closedLabel)}
                </span>
              )}
            </div>

            {isProviderPortal && (
              <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeOutsideHours}
                  onChange={(e) => setIncludeOutsideHours(e.target.checked)}
                  data-testid="toggle-outside-hours"
                  className="h-4 w-4 accent-teal-700 rounded"
                />
                <span>{copy.outsideHoursToggle}</span>
              </label>
            )}

            {bookingSlotsLoading ? (
              <p className="text-xs text-slate-500 m-0 py-2">
                <i className="bi bi-hourglass-split mr-1.5" aria-hidden="true" />
                {copy.loadingSlots}
              </p>
            ) : bookingSlots?.slots && bookingSlots.slots.length > 0 ? (
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2">
                {bookingSlots.slots.map((slot, idx) => {
                  const slotIsoLocal = toDateTimeLocalInput(slot.startTime);
                  const slotClock = slotIsoLocal.slice(11, 16) || slot.slot;
                  // Slots outside normal working hours remain bookable (amber "*") when providers enable includeOutsideHours.
                  const available =
                    slot.available !== false && !slot.overlaps && !slot.inPast;
                  const isPicked = Boolean(startTime) && startTime === slotIsoLocal;
                  const isOutsideNormal = slot.withinWorkingHours === false && available;

                  return (
                    <button
                      key={`${slot.startTime}-${idx}`}
                      type="button"
                      disabled={!available}
                      onClick={() => onSelectBookingSlot(slot)}
                      data-testid={`booking-slot-${slotClock}`}
                      title={
                        slot.overlaps
                          ? copy.bookedSlotTag
                          : isOutsideNormal
                            ? copy.outsideHoursSlotTag
                            : undefined
                      }
                      className={`min-h-11 rounded-xl border px-2 py-1.5 text-xs font-semibold transition-colors flex flex-col items-center justify-center ${
                        isPicked
                          ? "border-teal-700 bg-teal-700 text-white shadow-xs"
                          : !available
                            ? "border-slate-200 bg-slate-100 text-slate-400 line-through cursor-not-allowed"
                            : slot.recommended
                              ? "border-emerald-400 bg-emerald-50 text-emerald-900 hover:bg-emerald-100"
                              : isOutsideNormal
                                ? "border-amber-300 bg-amber-50/70 text-amber-900 hover:bg-amber-100"
                                : "border-slate-200 bg-white text-slate-800 hover:border-teal-500 hover:bg-teal-50"
                      }`}
                    >
                      <span>{slotClock}</span>
                      {isOutsideNormal && (
                        <span className="text-[9px] font-medium opacity-80">*</span>
                      )}
                    </button>
                  );
                })}
              </div>
            ) : (
              <p data-testid="booking-slots-empty" className="text-xs text-slate-500 m-0 py-2">
                {copy.noSlotsAvailable}
              </p>
            )}
          </div>

          {/* Valgt Start- & Service-beregnet Sluttidspunkt + Book-knap */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
            <div className="sm:col-span-4 flex flex-col gap-1">
              <label className="text-xs font-semibold text-slate-600">
                {copy.startTimeLabel}
              </label>
              <div
                data-testid="display-startTime"
                className="min-h-11 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 flex items-center gap-1.5"
              >
                <i className="bi bi-clock text-teal-700" aria-hidden="true" />
                <span>
                  {startTime
                    ? `${formatIsoDateHuman(startTime.slice(0, 10), locale)} · ${startTime.slice(11, 16)}`
                    : copy.notSelectedYet}
                </span>
              </div>
              {/* Hidden mirror input preserves programmatic/test form binding alongside the visual slot display. */}
              <input
                type="text"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                data-testid="input-startTime"
                aria-label={copy.startTimeLabel}
                tabIndex={-1}
                className="sr-only"
              />
            </div>

            <div className="sm:col-span-5 flex flex-col gap-1">
              <label className="text-xs font-semibold text-slate-600 flex flex-wrap items-center justify-between gap-2">
                <span>{copy.endTimeLabel}</span>
                {selectedService?.durationMinutes && (
                  <span className="shrink-0 whitespace-nowrap rounded-full bg-teal-50 border border-teal-200 px-2 py-0.5 text-[10px] font-semibold text-teal-800">
                    {copy.autoFromServicePrefix}: +{selectedService.durationMinutes} min
                  </span>
                )}
              </label>
              <div
                data-testid="display-endTime"
                className="min-h-11 rounded-xl border border-slate-200 bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-700 flex items-center gap-1.5"
              >
                <i className="bi bi-lock text-slate-500" aria-hidden="true" />
                <span>
                  {endTime
                    ? `${formatIsoDateHuman(endTime.slice(0, 10), locale)} · ${endTime.slice(11, 16)}`
                    : "--:--"}
                </span>
              </div>
              {/* Hidden mirror input preserves programmatic/test form binding alongside the computed end-time display. */}
              <input
                type="text"
                value={endTime}
                readOnly={Boolean(selectedServiceId) || hasLiveUuid}
                onChange={(e) => setEndTime(e.target.value)}
                data-testid="input-endTime"
                aria-label={copy.endTimeLabel}
                tabIndex={-1}
                className="sr-only"
              />
            </div>

            <div className="sm:col-span-3 flex flex-col items-stretch justify-end gap-1">
              <button
                type="submit"
                disabled={
                  busy ||
                  (hasLiveUuid &&
                    Boolean(effectiveTherapistUuid) &&
                    !servicesLoading &&
                    filteredServices.length === 0)
                }
                title={
                  hasLiveUuid &&
                  Boolean(effectiveTherapistUuid) &&
                  !servicesLoading &&
                  filteredServices.length === 0
                    ? copy.disabledBookingHint
                    : undefined
                }
                data-testid="submit-booking"
                className="w-full min-h-11 inline-flex items-center justify-center gap-2 rounded-xl bg-teal-700 hover:bg-teal-800 disabled:bg-slate-300 disabled:cursor-not-allowed text-white px-5 text-sm font-semibold shadow-sm transition-colors whitespace-nowrap"
              >
                <i className="bi bi-calendar-plus" aria-hidden="true" />
                {copy.bookBtn}
              </button>
            </div>
          </div>
          {hasLiveUuid &&
          Boolean(effectiveTherapistUuid) &&
          !servicesLoading &&
          filteredServices.length === 0 ? (
            <p
              data-testid="booking-disabled-hint"
              className="text-[11px] font-medium text-amber-700 m-0 text-right"
            >
              {copy.disabledBookingHint}
            </p>
          ) : (
            !startTime && (
              <p
                data-testid="booking-time-hint"
                className="text-[11px] text-slate-500 m-0 text-right"
              >
                {copy.selectTimeHint}
              </p>
            )
          )}
        </div>
      </div>
    </form>
  );
};
