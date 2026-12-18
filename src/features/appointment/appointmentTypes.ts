import type { components } from "../../generated/api-types";

export type AppointmentStatus = NonNullable<
  components["schemas"]["AppointmentDto"]["status"]
>;

export type AppointmentStatusFilter = "active" | "all" | "cancelled";

export type AppointmentDto = components["schemas"]["AppointmentDto"] & {
  clientId?: string;
  therapistId?: string;
  notes?: string;
};

export type TimefoldSlotSuggestionDto = Omit<
  Partial<components["schemas"]["TimefoldSlotSuggestionDto"]>,
  "startTime" | "endTime" | "score"
> &
  Pick<components["schemas"]["TimefoldSlotSuggestionDto"], "startTime" | "endTime"> & {
    therapistId?: string;
    score?: string | number;
  };

export type TimefoldScheduleResponseDto = Omit<
  Partial<components["schemas"]["TimefoldScheduleResponseDto"]>,
  "recommendedSlot" | "slots"
> & {
  recommendedSlot?: string | null;
  slots?: TimefoldSlotSuggestionDto[];
};

export type AppointmentGitCommitDto = Omit<
  components["schemas"]["AppointmentGitCommitDto"],
  "branch" | "fullHash"
> & {
  branch?: string;
  fullHash?: string;
};

export type DirectoryProviderDto = components["schemas"]["ProviderProfileDto"] & {
  userUuid: string;
  displayName: string;
};

export type DirectoryServiceDto = Omit<
  components["schemas"]["ServiceDto"],
  "id" | "durationMinutes"
> & {
  id: string;
  durationMinutes?: number;
};

export interface ClinicClientOptionDto {
  userId?: string;
  fullName: string;
  email?: string;
}

export interface ClinicDirectoryDto {
  organisations?: Array<
    Pick<components["schemas"]["OrganisationDto"], "name"> & { id: string }
  >;
  providers: DirectoryProviderDto[];
  services: DirectoryServiceDto[];
}

export interface AppointmentFeatureViewProps {
  portalMode?: "client" | "provider";
}

export interface TimeInterval {
  id: string;
  start: string;
  end: string;
  isOnlineOnly?: boolean;
}

export type WeekdayKey =
  | "monday"
  | "tuesday"
  | "wednesday"
  | "thursday"
  | "friday"
  | "saturday"
  | "sunday";

export interface DaySchedule {
  day: WeekdayKey;
  labelDa: string;
  labelEn: string;
  enabled: boolean;
  intervals: TimeInterval[];
}

export interface BreakInfo {
  start: string;
  end: string;
  durationMinutes: number;
}

export interface WeeklyScheduleConfig {
  version: 1;
  overallWindow: string;
  summaryText: string;
  totalWorkMinutes: number;
  totalBreakMinutes: number;
  days: DaySchedule[];
}

export interface AppointmentCopy {
  activeBadgeSuffix: string;
  cancelledBadgeSuffix: string;
  heading: string;
  timefoldBtn: string;
  scheduleBtn: string;
  timefoldTitle: string;
  timefoldDesc: string;
  openingHoursPrefix: string;
  therapistLabel: string;
  therapistUuidPlaceholder: string;
  dateLabel: string;
  durationLabel: string;
  minutesUnit: string;
  preferredTimeLabel: string;
  searchingSlots: string;
  findSlotsBtn: string;
  feasibleSolution: string;
  noFullSolution: string;
  useRecommendedPrefix: string;
  weeklyScheduleTitle: string;
  activeWorkSuffix: string;
  breakWorkSuffix: string;
  savingSchedule: string;
  saveScheduleBtn: string;
  scheduleSavedPrefix: string;
  perWeekSuffix: string;
  removeIntervalTitle: string;
  breakBadgePrefix: string;
  addIntervalBtn: string;
  closedLabel: string;
  weekendClosed: string;
  allWeekdaysSuffix: string;
  weekdays: Record<WeekdayKey, string>;
  clientNameLabel: string;
  clientNamePlaceholder: string;
  searchClientPlaceholder: string;
  noClientMatchesText: string;
  selectTherapistOption: string;
  serviceLabel: string;
  selectServiceOption: string;
  sessionTitleLabel: string;
  sessionTitlePlaceholder: string;
  defaultConsultationTitle: string;
  startTimeLabel: string;
  endTimeLabel: string;
  bookBtn: string;
  filterActive: string;
  filterCancelled: string;
  filterAll: string;
  dateFromAria: string;
  dateToConnector: string;
  dateToAria: string;
  applyFilterBtn: string;
  resetFilterBtn: string;
  refreshTitle: string;
  loadingAppointments: string;
  emptyTitle: string;
  emptySubtitle: string;
  statusConfirmed: string;
  statusCompleted: string;
  statusCancelled: string;
  statusNoShow: string;
  statusScheduled: string;
  fallbackCardTitle: string;
  historyBtn: string;
  rescheduleBtn: string;
  cancelBtn: string;
  newStartLabel: string;
  newEndLabel: string;
  saveNewTimeBtn: string;
  cancelRescheduleBtn: string;
  gitHistoryTitle: string;
  loadingHistory: string;
  emptyHistory: string;
  searchPlaceholder: string;
  searchAriaLabel: string;
  technicalAuditSummary: string;
  confirmCancelTitle: string;
  confirmCancelDescPrefix: string;
  confirmCancelBtn: string;
  dismissDialogBtn: string;
  paginationPrev: string;
  paginationNext: string;
  paginationPageLabel: string;
  paginationOfLabel: string;
  selectClientPlaceholder: string;
  noServicesOption: string;
  noServicesNotice: string;
  loadingServices: string;
  calendarTitle: string;
  slotsTitle: string;
  loadingSlots: string;
  noSlotsAvailable: string;
  bookedSlotTag: string;
  outsideHoursSlotTag: string;
  outsideHoursToggle: string;
  autoFromServicePrefix: string;
  notSelectedYet: string;
  clearDateBtn: string;
  prevMonthAria: string;
  nextMonthAria: string;
  anyTimeOption: string;
  selectedTimeSummaryLabel: string;
  bookingSuccessNotice: string;
  cancelSuccessNotice: string;
  disabledBookingHint: string;
  selectTimeHint: string;
}
