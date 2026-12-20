"use client";

/**
 * ============================================================================
 * ARKITEKTONISK VISITKORT: AppointmentFeature.tsx (Vertical Feature Slice Facade)
 * ============================================================================
 * @Spejler: backend/src/main/java/com/platform/features/appointment/AppointmentFeature.java
 *
 * Slank facade og barrel-entrypoint for aftale- og booking-slicet:
 *   - `appointmentTypes.ts`        : DTO-kontrakter & domænetyper
 *   - `appointmentCopy.ts`         : 5-sprogs UI-tekster & status-badges
 *   - `appointmentUtils.ts`        : Dato-, filter-, klient- & katalog-hjælpere
 *   - `weeklyScheduleUtils.ts`     : Multi-vindue ugeskema- & pauseberegning
 *   - `AppointmentApiService.ts`   : DomainGuard + REST-klient (`appointmentApi`)
 *   - `BookingCalendarPickers.tsx` : Månedskalender & datovælger-popover
 *   - `TimefoldSlotPicker.tsx`     : Timefold AI ledige tider-panel
 *   - `WeeklyScheduleEditor.tsx`   : Terapeutens arbejdstids- & pauseeditor
 *   - `AppointmentForm.tsx`        : Booking-formular inkl. søgbar klientvælger
 *   - `AppointmentList.tsx`        : Aftaleliste, filtre, ombookning & JGit-historik
 *   - `useWeeklyScheduleState.ts`  : Tilstands- & valideringshook for ugeskema
 *   - `useClinicBookingDirectory.ts`: Klinik-katalog, ydelser, klienter & booking-slots
 *   - `useAppointmentController.ts`: Samlet tilstands- & effekthook for bookinger
 * ============================================================================
 */

import React from "react";
import { ConfirmActionDialog, ProblemAlert } from "@edujournal/core/ui";
import type { AppointmentFeatureViewProps } from "./appointmentTypes";
import { AppointmentForm } from "./AppointmentForm";
import { AppointmentList } from "./AppointmentList";
import { TimefoldSlotPicker } from "./TimefoldSlotPicker";
import { WeeklyScheduleEditor } from "./WeeklyScheduleEditor";
import { useAppointmentController } from "./useAppointmentController";

export type {
  AppointmentDto,
  AppointmentFeatureViewProps,
  AppointmentGitCommitDto,
  AppointmentStatus,
  AppointmentStatusFilter,
  BreakInfo,
  ClinicClientOptionDto,
  ClinicDirectoryDto,
  DaySchedule,
  DirectoryProviderDto,
  DirectoryServiceDto,
  TimeInterval,
  TimefoldScheduleResponseDto,
  TimefoldSlotSuggestionDto,
  WeekdayKey,
  WeeklyScheduleConfig,
} from "./appointmentTypes";

export {
  addMinutesToIsoLocal,
  buildCalendarMonthCells,
  deduplicateProviders,
  deduplicateServices,
  filterAppointments,
  filterBookingClients,
  formatAppointmentDateParts,
  formatBookingClientLabel,
  formatGitCommitSummary,
  formatIsoDateHuman,
  formatMonthYearHeading,
  normalizeDirectoryProvider,
  normalizeDirectoryService,
  resolveRecommendedSlotRange,
  toDateTimeLocalInput,
} from "./appointmentUtils";

export {
  WEEKDAY_LABELS,
  WEEKDAY_ORDER,
  checkCollisionWithBreak,
  formatMinutes,
  getBreaksForDay,
  getDefaultWeeklySchedule,
  getScheduleForDate,
  isDayClosed,
  minutesToTime,
  parseWeeklySchedule,
  recomputeSchedule,
  roundTo5Min,
  serializeWeeklySchedule,
  timeToMinutes,
} from "./weeklyScheduleUtils";

// Re-exported solely for package unit tests; external feature slices should compose AppointmentFeatureView.
export { appointmentApi } from "./AppointmentApiService";

export const AppointmentFeatureView: React.FC<AppointmentFeatureViewProps> = ({
  portalMode,
}) => {
  const ctrl = useAppointmentController(portalMode);
  const { copy, locale, schedule } = ctrl;

  return (
    <div className="space-y-5" data-testid="appointment-feature-view">
      {/* Preserve both test IDs because @edujournal/feature-booking renders this view directly. */}
      <div className="space-y-5" data-testid="booking-feature-view">
        {/* Header + KPI-piller & værktøjsknapper */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 border border-teal-200 px-2.5 py-0.5 text-xs font-semibold text-teal-800">
                <i className="bi bi-calendar2-check" aria-hidden="true" />
                {ctrl.activeCount} {copy.activeBadgeSuffix}
              </span>
              {ctrl.cancelledCount > 0 && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 border border-slate-200 px-2.5 py-0.5 text-xs font-medium text-slate-600">
                  {ctrl.cancelledCount} {copy.cancelledBadgeSuffix}
                </span>
              )}
            </div>
            <h2 className="text-xl font-bold tracking-tight text-slate-900 m-0">
              {copy.heading}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={ctrl.handleToggleTimefold}
              data-testid="toggle-timefold-panel"
              className={`min-h-11 inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                ctrl.showTimefold
                  ? "border-teal-600 bg-teal-50 text-teal-900"
                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              <i className="bi bi-stars text-teal-600" aria-hidden="true" />
              {copy.timefoldBtn}
            </button>

            {ctrl.canEditWeeklySchedule && (
              <button
                type="button"
                onClick={() => schedule.setShowSchedulePanel((prev) => !prev)}
                data-testid="toggle-weekly-schedule"
                className={`min-h-11 inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                  schedule.showSchedulePanel
                    ? "border-sky-600 bg-sky-50 text-sky-900"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                <i className="bi bi-clock-history text-sky-600" aria-hidden="true" />
                {copy.scheduleBtn}
              </button>
            )}
          </div>
        </div>

        <ProblemAlert error={ctrl.error} onDismiss={ctrl.clearError} />

        {ctrl.bookingSuccessMsg && (
          <div
            role="status"
            data-testid="booking-success-banner"
            className="flex items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-semibold text-emerald-900"
          >
            <span>{ctrl.bookingSuccessMsg}</span>
            <button
              type="button"
              onClick={() => ctrl.setBookingSuccessMsg(null)}
              aria-label={copy.clearDateBtn}
              className="rounded-lg px-2 py-1 text-emerald-700 hover:bg-emerald-100"
            >
              ×
            </button>
          </div>
        )}

        {ctrl.showTimefold && (
          <TimefoldSlotPicker
            locale={locale}
            copy={copy}
            isProviderPortal={ctrl.isProviderPortal}
            selectableProviders={ctrl.selectableProviders}
            timefoldTherapistUuid={ctrl.timefoldTherapistUuid}
            setTimefoldTherapistUuid={ctrl.setTimefoldTherapistUuid}
            timefoldDate={ctrl.timefoldDate}
            setTimefoldDate={ctrl.setTimefoldDate}
            timefoldDuration={ctrl.timefoldDuration}
            setTimefoldDuration={ctrl.setTimefoldDuration}
            timefoldPreferredTime={ctrl.timefoldPreferredTime}
            setTimefoldPreferredTime={ctrl.setTimefoldPreferredTime}
            timefoldResult={ctrl.timefoldResult}
            timefoldLoading={ctrl.timefoldLoading}
            onFetchSlots={ctrl.handleFetchTimefoldSlots}
            onApplySlot={ctrl.applyTimefoldSlot}
          />
        )}

        {schedule.showSchedulePanel && ctrl.canEditWeeklySchedule && (
          <WeeklyScheduleEditor
            locale={locale}
            copy={copy}
            weeklySchedule={schedule.weeklySchedule}
            scheduleSaving={schedule.scheduleSaving}
            scheduleSavedMsg={schedule.scheduleSavedMsg}
            scheduleValidationError={schedule.scheduleValidationError}
            onSaveSchedule={schedule.handleSaveWeeklySchedule}
            onUpdateDayEnabled={schedule.updateDayEnabled}
            onUpdateDayInterval={schedule.updateDayInterval}
            onAddDayInterval={schedule.addDayInterval}
            onRemoveDayInterval={schedule.removeDayInterval}
          />
        )}

        {ctrl.pendingCancelAppointment?.id && (
          <ConfirmActionDialog
            open
            title={copy.confirmCancelTitle}
            description={`${copy.confirmCancelDescPrefix}${
              ctrl.pendingCancelAppointment.title ||
              ctrl.pendingCancelAppointment.clientName
                ? ` "${ctrl.pendingCancelAppointment.title || ctrl.pendingCancelAppointment.clientName}"`
                : ""
            }?`}
            confirmLabel={copy.confirmCancelBtn}
            cancelLabel={copy.dismissDialogBtn}
            tone="danger"
            onCancel={() => ctrl.setPendingCancelAppointment(null)}
            onConfirm={() => {
              const target = ctrl.pendingCancelAppointment!;
              ctrl.setPendingCancelAppointment(null);
              void ctrl.handleCancelAppointment(target);
            }}
          />
        )}

        <AppointmentForm
          locale={locale}
          copy={copy}
          hasLiveUuid={ctrl.hasLiveUuid}
          isClientMode={ctrl.isClientMode}
          isProviderPortal={ctrl.isProviderPortal}
          authUserName={ctrl.auth?.user.name}
          busy={ctrl.busy}
          clientName={ctrl.clientName}
          setClientName={ctrl.setClientName}
          clientSearch={ctrl.clientSearch}
          setClientSearch={ctrl.setClientSearch}
          selectedClientUuid={ctrl.selectedClientUuid}
          setSelectedClientUuid={ctrl.setSelectedClientUuid}
          clinicClients={ctrl.clinicClients}
          effectiveTherapistUuid={ctrl.effectiveTherapistUuid}
          setSelectedTherapistUuid={ctrl.setSelectedTherapistUuid}
          selectableProviders={ctrl.selectableProviders}
          selectedServiceId={ctrl.selectedServiceId}
          selectedService={ctrl.selectedService}
          filteredServices={ctrl.filteredServices}
          servicesLoading={ctrl.servicesLoading}
          onSelectService={ctrl.handleSelectService}
          title={ctrl.title}
          setTitle={ctrl.setTitle}
          bookingDate={ctrl.bookingDate}
          onSelectBookingDate={ctrl.handleSelectBookingDate}
          selectedProviderSchedule={ctrl.selectedProviderSchedule}
          includeOutsideHours={ctrl.includeOutsideHours}
          setIncludeOutsideHours={ctrl.setIncludeOutsideHours}
          bookingSlots={ctrl.bookingSlots}
          bookingSlotsLoading={ctrl.bookingSlotsLoading}
          onSelectBookingSlot={ctrl.handleSelectBookingSlot}
          startTime={ctrl.startTime}
          setStartTime={ctrl.setStartTime}
          endTime={ctrl.endTime}
          setEndTime={ctrl.setEndTime}
          onSubmit={ctrl.handleSubmit}
        />

        <AppointmentList
          locale={locale}
          copy={copy}
          hasLiveUuid={ctrl.hasLiveUuid}
          isClientMode={ctrl.isClientMode}
          isProviderPortal={ctrl.isProviderPortal}
          includeOutsideHours={ctrl.includeOutsideHours}
          busy={ctrl.busy}
          providers={ctrl.providers}
          statusFilter={ctrl.statusFilter}
          setStatusFilter={ctrl.setStatusFilter}
          activeCount={ctrl.activeCount}
          cancelledCount={ctrl.cancelledCount}
          totalSourceCount={ctrl.totalSourceCount}
          searchQuery={ctrl.searchQuery}
          setSearchQuery={ctrl.setSearchQuery}
          dateFrom={ctrl.dateFrom}
          setDateFrom={ctrl.setDateFrom}
          dateTo={ctrl.dateTo}
          setDateTo={ctrl.setDateTo}
          hasWindowItems={ctrl.hasWindowItems}
          onApplyDateFilter={ctrl.handleApplyDateFilter}
          onResetDateFilter={ctrl.handleResetDateFilter}
          onRefresh={() => void ctrl.fetchAll()}
          displayedCount={ctrl.displayedCount}
          paginatedAppointments={ctrl.paginatedAppointments}
          safePage={ctrl.safePage}
          totalPages={ctrl.totalPages}
          onPrevPage={ctrl.goPrevPage}
          onNextPage={ctrl.goNextPage}
          rescheduleId={ctrl.rescheduleId}
          setRescheduleId={ctrl.setRescheduleId}
          rescheduleDate={ctrl.rescheduleDate}
          setRescheduleDate={ctrl.setRescheduleDate}
          rescheduleDuration={ctrl.rescheduleDuration}
          rescheduleSlots={ctrl.rescheduleSlots}
          rescheduleSlotsLoading={ctrl.rescheduleSlotsLoading}
          rescheduleStart={ctrl.rescheduleStart}
          setRescheduleStart={ctrl.setRescheduleStart}
          rescheduleEnd={ctrl.rescheduleEnd}
          setRescheduleEnd={ctrl.setRescheduleEnd}
          onStartReschedule={ctrl.startReschedule}
          onSaveReschedule={(item) => void ctrl.handleSaveReschedule(item)}
          onRequestCancel={ctrl.setPendingCancelAppointment}
          openHistoryId={ctrl.openHistoryId}
          historyLoadingId={ctrl.historyLoadingId}
          gitHistoryById={ctrl.gitHistoryById}
          onToggleGitHistory={(id) => void ctrl.handleToggleGitHistory(id)}
        />
      </div>
    </div>
  );
};

// Unguarded backward-compatibility alias; production routes must import RoleGuard-wrapped BookingFeatureView from @edujournal/feature-booking.
export const BookingFeatureView = AppointmentFeatureView;

export default AppointmentFeatureView;
