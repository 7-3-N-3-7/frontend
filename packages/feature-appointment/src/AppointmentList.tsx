"use client";

import React from "react";
import type { SupportedUiLocale } from "@edujournal/feature-i18n";
import { type AppointmentCopy, getStatusPresentation } from "./appointmentCopy";
import type {
  AppointmentDto,
  AppointmentGitCommitDto,
  AppointmentStatusFilter,
  DirectoryProviderDto,
  TimefoldScheduleResponseDto,
} from "./appointmentTypes";
import {
  addMinutesToIsoLocal,
  formatAppointmentDateParts,
  formatGitCommitSummary,
  formatIsoDateHuman,
  getTodayIsoDate,
  toDateTimeLocalInput,
} from "./appointmentUtils";
import { parseWeeklySchedule } from "./weeklyScheduleUtils";
import { BookingCalendarGrid, DatePopoverPicker } from "./BookingCalendarPickers";

export interface AppointmentListProps {
  locale: SupportedUiLocale;
  copy: AppointmentCopy;
  hasLiveUuid: boolean;
  isClientMode: boolean;
  isProviderPortal: boolean;
  includeOutsideHours: boolean;
  busy: boolean;
  providers: DirectoryProviderDto[];
  statusFilter: AppointmentStatusFilter;
  setStatusFilter: (filter: AppointmentStatusFilter) => void;
  activeCount: number;
  cancelledCount: number;
  totalSourceCount: number;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  dateFrom: string;
  setDateFrom: (val: string) => void;
  dateTo: string;
  setDateTo: (val: string) => void;
  hasWindowItems: boolean;
  onApplyDateFilter: () => void;
  onResetDateFilter: () => void;
  onRefresh: () => void;
  displayedCount: number;
  paginatedAppointments: AppointmentDto[];
  safePage: number;
  totalPages: number;
  onPrevPage: () => void;
  onNextPage: () => void;
  rescheduleId: string | null;
  setRescheduleId: (id: string | null) => void;
  rescheduleDate: string;
  setRescheduleDate: (val: string) => void;
  rescheduleDuration: number;
  rescheduleSlots: TimefoldScheduleResponseDto | null;
  rescheduleSlotsLoading: boolean;
  rescheduleStart: string;
  setRescheduleStart: (val: string) => void;
  rescheduleEnd: string;
  setRescheduleEnd: (val: string) => void;
  onStartReschedule: (item: AppointmentDto) => void;
  onSaveReschedule: (item: AppointmentDto) => void;
  onRequestCancel: (item: AppointmentDto) => void;
  openHistoryId: string | null;
  historyLoadingId: string | null;
  gitHistoryById: Record<string, AppointmentGitCommitDto[] | undefined>;
  onToggleGitHistory: (id: string) => void;
}

export const AppointmentList: React.FC<AppointmentListProps> = ({
  locale,
  copy,
  hasLiveUuid,
  isClientMode,
  isProviderPortal,
  includeOutsideHours,
  busy,
  providers,
  statusFilter,
  setStatusFilter,
  activeCount,
  cancelledCount,
  totalSourceCount,
  searchQuery,
  setSearchQuery,
  dateFrom,
  setDateFrom,
  dateTo,
  setDateTo,
  hasWindowItems,
  onApplyDateFilter,
  onResetDateFilter,
  onRefresh,
  displayedCount,
  paginatedAppointments,
  safePage,
  totalPages,
  onPrevPage,
  onNextPage,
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
  onStartReschedule,
  onSaveReschedule,
  onRequestCancel,
  openHistoryId,
  historyLoadingId,
  gitHistoryById,
  onToggleGitHistory,
}) => (
  <>
    {/* Status-faner + Søgning + Datointerval-filter */}
    <div className="flex flex-col gap-3 border-b border-slate-200 pb-3">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              { id: "active", label: `${copy.filterActive} (${activeCount})` },
              { id: "cancelled", label: `${copy.filterCancelled} (${cancelledCount})` },
              { id: "all", label: `${copy.filterAll} (${totalSourceCount})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setStatusFilter(tab.id)}
              data-testid={`filter-status-${tab.id}`}
              className={`min-h-11 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                statusFilter === tab.id
                  ? "bg-slate-900 text-white shadow-xs"
                  : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-100"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <input
            type="search"
            aria-label={copy.searchAriaLabel}
            placeholder={copy.searchPlaceholder}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            data-testid="filter-appointment-search"
            className="min-h-11 w-full sm:w-56 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 focus:border-teal-600 focus:outline-none"
          />
          <DatePopoverPicker
            value={dateFrom}
            onChange={setDateFrom}
            placeholder={copy.dateFromAria}
            ariaLabel={copy.dateFromAria}
            locale={locale}
            copy={copy}
            testId="filter-date-from"
          />
          <span className="text-xs text-slate-400">{copy.dateToConnector}</span>
          <DatePopoverPicker
            value={dateTo}
            onChange={setDateTo}
            placeholder={copy.dateToAria}
            ariaLabel={copy.dateToAria}
            locale={locale}
            copy={copy}
            testId="filter-date-to"
          />
          <button
            type="button"
            onClick={onApplyDateFilter}
            data-testid="apply-date-filter"
            className="min-h-11 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700"
          >
            {copy.applyFilterBtn}
          </button>
          {(dateFrom || dateTo || searchQuery || hasWindowItems) && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                onResetDateFilter();
              }}
              data-testid="reset-date-filter"
              className="min-h-11 rounded-xl px-3 py-2 text-xs font-semibold text-teal-700 hover:bg-teal-50"
            >
              {copy.resetFilterBtn}
            </button>
          )}
          <button
            type="button"
            onClick={onRefresh}
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-slate-200 bg-white hover:bg-slate-50 px-3 py-2 text-xs text-slate-600"
            title={copy.refreshTitle}
          >
            <i className="bi bi-arrow-clockwise" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>

    {busy && (
      <p
        className="text-sm text-slate-500 flex items-center gap-2"
        data-testid="loading-indicator"
      >
        <i className="bi bi-hourglass-split animate-pulse" aria-hidden="true" />
        {copy.loadingAppointments}
      </p>
    )}

    {/* Aftalekort-liste */}
    {!busy && displayedCount === 0 ? (
      <div
        className="rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 px-6 py-8 text-center"
        data-testid="booking-empty-state"
      >
        <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-white border border-slate-200 text-teal-700">
          <i className="bi bi-calendar3" aria-hidden="true" />
        </div>
        <p className="text-sm font-semibold text-slate-800 m-0">{copy.emptyTitle}</p>
        <p className="text-xs text-slate-500 mt-1 mb-0">{copy.emptySubtitle}</p>
      </div>
    ) : (
      <>
        <ul
          className="list-none space-y-3 pl-0"
          style={{ paddingLeft: 0 }}
          data-testid="booking-list"
        >
          {paginatedAppointments.map((item) => {
            const matchedProvider = item.therapistUuid
              ? providers.find((p) => p.userUuid === item.therapistUuid)
              : undefined;
            const resolvedTherapistName =
              item.therapistName || matchedProvider?.displayName;
            const resolvedOrgName =
              item.organisationName || matchedProvider?.organisationName;
            // Resolve the appointment's own therapist schedule so rescheduling respects that provider's closed days.
            const rescheduleSchedule = matchedProvider?.workingHoursJson
              ? parseWeeklySchedule(matchedProvider.workingHoursJson)
              : undefined;
            const dateParts = formatAppointmentDateParts(
              item.startTime,
              item.endTime,
              locale
            );
            const badge = getStatusPresentation(item.status, copy);
            const isCancelled = item.status === "CANCELLED";
            const isRescheduling = Boolean(item.id && rescheduleId === item.id);
            const isHistoryOpen = Boolean(item.id && openHistoryId === item.id);
            const historyEntries = item.id ? gitHistoryById[item.id] : undefined;

            return (
              <li
                key={item.id ?? `${item.clientName}-${item.startTime}`}
                className={`rounded-2xl border bg-white p-4 shadow-xs transition-colors ${
                  isCancelled
                    ? "border-slate-200/80 opacity-85"
                    : "border-slate-200 hover:border-teal-300"
                }`}
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  {/* Venstre: Kalenderbadge + metadata */}
                  <div className="flex items-start gap-3.5 min-w-0">
                    <div
                      className={`flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-2xl border text-center ${
                        isCancelled
                          ? "border-slate-200 bg-slate-100 text-slate-500"
                          : "border-teal-200 bg-teal-50 text-teal-900"
                      }`}
                    >
                      <span className="text-[10px] font-bold uppercase tracking-wider leading-none">
                        {dateParts.monthShort}
                      </span>
                      <span className="text-lg font-extrabold leading-tight">
                        {dateParts.dayNumber}
                      </span>
                    </div>

                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        {isClientMode ? (
                          <strong className="text-sm font-bold text-slate-900">
                            {item.title || item.clientName || copy.fallbackCardTitle}
                          </strong>
                        ) : item.clientName ? (
                          <>
                            <strong className="text-sm font-bold text-slate-900">
                              {item.clientName}
                            </strong>
                            {item.title && (
                              <span className="text-sm text-slate-600">— {item.title}</span>
                            )}
                          </>
                        ) : (
                          <strong className="text-sm font-bold text-slate-900">
                            {item.title || copy.fallbackCardTitle}
                          </strong>
                        )}
                        <span
                          className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${badge.badgeClass}`}
                        >
                          {badge.label}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
                        <span className="inline-flex items-center gap-1 font-medium text-slate-700">
                          <i className="bi bi-clock" aria-hidden="true" />
                          {dateParts.weekdayShort ? `${dateParts.weekdayShort} ` : ""}
                          {dateParts.fullDate} · {dateParts.timeRange}
                        </span>
                        {resolvedTherapistName && (
                          <span className="inline-flex items-center gap-1">
                            <i className="bi bi-person-badge" aria-hidden="true" />
                            {resolvedTherapistName}
                          </span>
                        )}
                        {resolvedOrgName && (
                          <span className="inline-flex items-center gap-1">
                            <i className="bi bi-building" aria-hidden="true" />
                            {resolvedOrgName}
                          </span>
                        )}
                        {item.location && (
                          <span className="inline-flex items-center gap-1">
                            <i className="bi bi-geo-alt" aria-hidden="true" />
                            {item.location}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Højre: Handlingspiller */}
                  {item.id && (
                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => onToggleGitHistory(item.id!)}
                        data-testid={`git-history-btn-${item.id}`}
                        className={`min-h-11 inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
                          isHistoryOpen
                            ? "border-slate-900 bg-slate-900 text-white"
                            : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                        }`}
                      >
                        <i className="bi bi-clock-history" aria-hidden="true" />
                        {copy.historyBtn}
                      </button>

                      {!isCancelled && (
                        <button
                          type="button"
                          onClick={() =>
                            isRescheduling ? setRescheduleId(null) : onStartReschedule(item)
                          }
                          data-testid={`reschedule-btn-${item.id}`}
                          className="min-h-11 inline-flex items-center gap-1.5 rounded-xl border border-teal-200 bg-teal-50 hover:bg-teal-100 text-teal-800 px-3.5 py-2 text-xs font-semibold transition-colors"
                        >
                          <i className="bi bi-calendar-event" aria-hidden="true" />
                          {copy.rescheduleBtn}
                        </button>
                      )}

                      {!isCancelled && (
                        <button
                          type="button"
                          onClick={() => onRequestCancel(item)}
                          data-testid={`delete-booking-${item.id}`}
                          className="min-h-11 inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 px-3.5 py-2 text-xs font-semibold transition-colors"
                        >
                          <i className="bi bi-x-circle" aria-hidden="true" />
                          {copy.cancelBtn}
                        </button>
                      )}
                    </div>
                  )}
                </div>

                {/* Inline Ombookning med custom kalender & Timefold-slots */}
                {isRescheduling && item.id && (
                  <div
                    className="mt-3 pt-3 border-t border-slate-100 space-y-3"
                    data-testid={`reschedule-panel-${item.id}`}
                  >
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-start">
                      <div className="md:col-span-5">
                        <BookingCalendarGrid
                          selectedDate={rescheduleDate}
                          onSelectDate={setRescheduleDate}
                          locale={locale}
                          copy={copy}
                          minDate={getTodayIsoDate()}
                          weeklySchedule={rescheduleSchedule}
                          allowClosedDays={isProviderPortal && includeOutsideHours}
                          compact
                          testId={`reschedule-calendar-${item.id}`}
                        />
                      </div>
                      <div className="md:col-span-7 space-y-2.5">
                        {hasLiveUuid && rescheduleSlotsLoading ? (
                          <p className="text-xs text-slate-500 m-0">{copy.loadingSlots}</p>
                        ) : rescheduleSlots?.slots && rescheduleSlots.slots.length > 0 ? (
                          <div className="grid grid-cols-3 sm:grid-cols-4 gap-1.5">
                            {rescheduleSlots.slots.map((slot, sIdx) => {
                              const sLocal = toDateTimeLocalInput(slot.startTime);
                              const sClock = sLocal.slice(11, 16) || slot.slot;
                              const okSlot =
                                slot.available !== false && !slot.overlaps && !slot.inPast;
                              const activePick = rescheduleStart === sLocal;
                              return (
                                <button
                                  key={`${sLocal}-${sIdx}`}
                                  type="button"
                                  disabled={!okSlot}
                                  onClick={() => {
                                    setRescheduleStart(sLocal);
                                    setRescheduleEnd(
                                      addMinutesToIsoLocal(sLocal, rescheduleDuration) ||
                                        toDateTimeLocalInput(slot.endTime)
                                    );
                                  }}
                                  data-testid={`reschedule-slot-${item.id}-${sClock}`}
                                  className={`min-h-10 rounded-xl border px-2 py-1 text-xs font-semibold transition-colors ${
                                    activePick
                                      ? "border-teal-700 bg-teal-700 text-white"
                                      : !okSlot
                                        ? "border-slate-200 bg-slate-100 text-slate-400 line-through cursor-not-allowed"
                                        : "border-slate-200 bg-white text-slate-800 hover:border-teal-500 hover:bg-teal-50"
                                  }`}
                                >
                                  {sClock}
                                </button>
                              );
                            })}
                          </div>
                        ) : null}

                        <div className="flex flex-wrap items-end gap-2">
                          <div className="flex flex-col gap-1">
                            <span className="text-[11px] font-semibold text-slate-600">
                              {copy.newStartLabel}
                            </span>
                            <span className="min-h-10 inline-flex items-center rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800">
                              {rescheduleStart
                                ? `${formatIsoDateHuman(rescheduleStart.slice(0, 10), locale)} · ${rescheduleStart.slice(11, 16)}`
                                : "--:--"}
                            </span>
                            {/* Hidden mirror input allows tests/assistive tools to set reschedule timestamps directly. */}
                            <input
                              type="text"
                              value={rescheduleStart}
                              onChange={(e) => setRescheduleStart(e.target.value)}
                              data-testid={`reschedule-start-${item.id}`}
                              aria-label={copy.newStartLabel}
                              tabIndex={-1}
                              className="sr-only"
                            />
                          </div>

                          <div className="flex flex-col gap-1">
                            <span className="text-[11px] font-semibold text-slate-600">
                              {copy.newEndLabel}
                            </span>
                            <span className="min-h-10 inline-flex items-center rounded-xl border border-slate-200 bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700">
                              {rescheduleEnd
                                ? `${formatIsoDateHuman(rescheduleEnd.slice(0, 10), locale)} · ${rescheduleEnd.slice(11, 16)}`
                                : "--:--"}
                            </span>
                            {/* Hidden mirror input allows tests/assistive tools to set reschedule timestamps directly. */}
                            <input
                              type="text"
                              value={rescheduleEnd}
                              onChange={(e) => setRescheduleEnd(e.target.value)}
                              data-testid={`reschedule-end-${item.id}`}
                              aria-label={copy.newEndLabel}
                              tabIndex={-1}
                              className="sr-only"
                            />
                          </div>

                          <button
                            type="button"
                            onClick={() => onSaveReschedule(item)}
                            data-testid={`reschedule-save-${item.id}`}
                            className="min-h-11 rounded-xl bg-teal-700 hover:bg-teal-800 text-white px-4 py-2 text-xs font-semibold"
                          >
                            {copy.saveNewTimeBtn}
                          </button>
                          <button
                            type="button"
                            onClick={() => setRescheduleId(null)}
                            className="min-h-11 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50"
                          >
                            {copy.cancelRescheduleBtn}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Ændringshistorik */}
                {isHistoryOpen && item.id && (
                  <div
                    className="mt-3 pt-3 border-t border-slate-100 space-y-2"
                    data-testid={`git-history-panel-${item.id}`}
                  >
                    <div className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                      <i className="bi bi-clock-history" aria-hidden="true" />
                      {copy.gitHistoryTitle}
                    </div>
                    {historyLoadingId === item.id && (
                      <p className="text-xs text-slate-500 m-0">{copy.loadingHistory}</p>
                    )}
                    {historyLoadingId !== item.id &&
                      (!historyEntries || historyEntries.length === 0) && (
                        <p className="text-xs text-slate-500 m-0">{copy.emptyHistory}</p>
                      )}
                    {historyEntries && historyEntries.length > 0 && (
                      <>
                        <ul className="list-none space-y-1.5 pl-0" style={{ paddingLeft: 0 }}>
                          {historyEntries.map((commit) => {
                            let formattedTs = commit.timestamp;
                            const parsedDate = commit.timestamp
                              ? new Date(commit.timestamp)
                              : null;
                            if (parsedDate && !Number.isNaN(parsedDate.getTime())) {
                              formattedTs = new Intl.DateTimeFormat(
                                locale === "en" ? "en-GB" : locale,
                                {
                                  dateStyle: "medium",
                                  timeStyle: "short",
                                }
                              ).format(parsedDate);
                            }
                            return (
                              <li
                                key={commit.commitHash}
                                className="rounded-xl bg-slate-50 border border-slate-200 px-3 py-2 text-xs flex flex-wrap items-center justify-between gap-2"
                              >
                                <span className="font-medium text-slate-800">
                                  {formatGitCommitSummary(commit.message, locale)}
                                </span>
                                <span className="text-slate-500">
                                  {commit.author} · {formattedTs}
                                </span>
                              </li>
                            );
                          })}
                        </ul>
                        {/* Hide raw JGit SHAs from clients; expose collapsed technical audit trail to providers only. */}
                        {!isClientMode && (
                          <details
                            data-testid={`technical-audit-history-${item.id}`}
                            className="rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2 text-[11px] text-slate-600"
                          >
                            <summary className="cursor-pointer font-semibold text-slate-700 select-none">
                              {copy.technicalAuditSummary}
                            </summary>
                            <ul className="mt-2 list-none space-y-1 pl-0" style={{ paddingLeft: 0 }}>
                              {historyEntries.map((commit) => (
                                <li
                                  key={`sha-${commit.commitHash}`}
                                  className="flex items-center gap-2 font-mono text-[11px]"
                                >
                                  <code className="rounded bg-slate-200 px-1.5 py-0.5 text-slate-800">
                                    {commit.commitHash.slice(0, 8)}
                                  </code>
                                  <span className="font-sans text-slate-500">
                                    {commit.timestamp}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </details>
                        )}
                      </>
                    )}
                  </div>
                )}
              </li>
            );
          })}
        </ul>

        {totalPages > 1 && (
          <div
            className="flex flex-wrap items-center justify-between gap-2 pt-2"
            data-testid="booking-pagination"
          >
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={onPrevPage}
              data-testid="booking-prev-page"
              className="min-h-11 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-50 px-4 py-2 text-xs font-semibold text-slate-700"
            >
              {copy.paginationPrev}
            </button>
            <span className="text-xs font-medium text-slate-600">
              {copy.paginationPageLabel} {safePage} {copy.paginationOfLabel} {totalPages}
            </span>
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={onNextPage}
              data-testid="booking-next-page"
              className="min-h-11 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-50 px-4 py-2 text-xs font-semibold text-slate-700"
            >
              {copy.paginationNext}
            </button>
          </div>
        )}
      </>
    )}
  </>
);
