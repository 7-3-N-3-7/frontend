import {
  BaseApiService,
  DomainGuard,
  ErrorCode,
  HasId,
} from "@edujournal/core/domain";
import type {
  AppointmentDto,
  AppointmentGitCommitDto,
  ClinicClientOptionDto,
  ClinicDirectoryDto,
  DirectoryServiceDto,
  TimefoldScheduleResponseDto,
  TimefoldSlotSuggestionDto,
} from "./appointmentTypes";
import { deduplicateServices, normalizeDirectoryService } from "./appointmentUtils";

// Package-internal HTTP client; classes stay unexported and this module is not in package.json exports.
/**
 * Module-private REST-klient bundet til `/api/backend/appointments` (Next.js BFF).
 * Sikrer via `DomainGuard`, at ufuldstændige eller kronologisk ugyldige
 * bookinger afvises på klientsiden, før der sendes netværkskald til backenden.
 */
class AppointmentApiService extends BaseApiService<AppointmentDto, string> {
  constructor() {
    super("/api/backend/appointments");
  }

  private assertChronologicalRange(startTime?: string, endTime?: string): void {
    if (startTime && endTime) {
      const startMs = Date.parse(startTime);
      const endMs = Date.parse(endTime);
      if (!Number.isNaN(startMs) && !Number.isNaN(endMs)) {
        DomainGuard.check(
          endMs > startMs,
          "End time must be after start time",
          ErrorCode.VALIDATION_FAILED,
          "endTime"
        );
      }
    }
  }

  protected override validateBeforeCreate(dto: Partial<AppointmentDto>): void {
    DomainGuard.requireNotBlank(dto.clientName, "Client name", "clientName");
    DomainGuard.requireNotBlank(dto.startTime, "Start time", "startTime");
    this.assertChronologicalRange(dto.startTime, dto.endTime);
  }

  protected override validateBeforeUpdate(
    _id: string,
    dto: Partial<AppointmentDto>
  ): void {
    DomainGuard.requireNotBlank(dto.startTime, "Start time", "startTime");
    this.assertChronologicalRange(dto.startTime, dto.endTime);
  }

  public async getOptimalSlots(params: {
    therapistUuid: string;
    date: string;
    durationMinutes: number;
    preferredTime?: string;
    excludeAppointmentId?: string;
    includeOutsideHours?: boolean;
  }): Promise<TimefoldScheduleResponseDto> {
    DomainGuard.requireNotBlank(params.therapistUuid, "Therapist", "therapistUuid");
    DomainGuard.requireNotBlank(params.date, "Date", "date");
    const qs = new URLSearchParams({
      therapistUuid: params.therapistUuid,
      date: params.date,
      durationMinutes: String(params.durationMinutes),
    });
    if (params.preferredTime) {
      qs.set("preferredTime", params.preferredTime);
    }
    if (params.excludeAppointmentId) {
      qs.set("excludeAppointmentId", params.excludeAppointmentId);
    }
    if (params.includeOutsideHours) {
      qs.set("includeOutsideHours", "true");
    }
    const raw = await this.request<
      TimefoldScheduleResponseDto | TimefoldSlotSuggestionDto[]
    >(`/timefold-slots?${qs.toString()}`);
    // Normalize legacy/mock array payloads into the structured TimefoldScheduleResponseDto shape.
    if (Array.isArray(raw)) {
      return { slots: raw, feasible: raw.length > 0 };
    }
    return raw;
  }

  public getGitHistory(appointmentId: string): Promise<AppointmentGitCommitDto[]> {
    DomainGuard.requireNotBlank(appointmentId, "Appointment ID", "id");
    return this.request<AppointmentGitCommitDto[]>(
      `/${encodeURIComponent(appointmentId)}/git-history`
    );
  }

  public getClientAppointmentsInWindow(
    clientUuid: string,
    fromDate?: string,
    toDate?: string
  ): Promise<AppointmentDto[]> {
    DomainGuard.requireNotBlank(clientUuid, "Client ID", "clientUuid");
    const qs = new URLSearchParams();
    if (fromDate) qs.set("from", fromDate);
    if (toDate) qs.set("to", toDate);
    const suffix = qs.toString() ? `?${qs.toString()}` : "";
    return this.request<AppointmentDto[]>(
      `/client/${encodeURIComponent(clientUuid)}${suffix}`
    );
  }

  public getClinicDirectory(): Promise<ClinicDirectoryDto> {
    return clinicIntegrationApi.getClinicDirectory();
  }

  public getTherapistServices(therapistUuid: string): Promise<DirectoryServiceDto[]> {
    return clinicIntegrationApi.getTherapistServices(therapistUuid);
  }

  public getClinicClients(): Promise<ClinicClientOptionDto[]> {
    return clinicIntegrationApi.getClinicClients();
  }

  public saveWorkingHours(workingHoursJson: string): Promise<unknown> {
    return clinicIntegrationApi.saveWorkingHours(workingHoursJson);
  }
}

// Scoped clinic BFF client kept private here to avoid a circular dependency with @edujournal/feature-clinic
// (BaseApiService binds one fixed baseUrl per instance).
class ClinicIntegrationApiService extends BaseApiService<HasId<string>, string> {
  constructor() {
    super("/api/backend/clinic");
  }

  public getClinicDirectory(): Promise<ClinicDirectoryDto> {
    return this.request<ClinicDirectoryDto>("/directory");
  }

  public async getTherapistServices(
    therapistUuid: string
  ): Promise<DirectoryServiceDto[]> {
    const raw = await this.request<DirectoryServiceDto[]>(
      `/services?therapistUuid=${encodeURIComponent(therapistUuid)}&activeOnly=true`
    );
    return Array.isArray(raw)
      ? deduplicateServices(raw.map((s) => normalizeDirectoryService(s)))
      : [];
  }

  public async getClinicClients(): Promise<ClinicClientOptionDto[]> {
    const raw = await this.request<ClinicClientOptionDto[]>("/clients");
    return Array.isArray(raw) ? raw : [];
  }

  public async saveWorkingHours(workingHoursJson: string): Promise<unknown> {
    // Read current /me profile first so POST /therapist-onboarding preserves existing CVR/organisation metadata.
    const me = await this.request<{
      userUuid?: string;
      providerProfile?: {
        organisation?: { cvrNumber?: string; name?: string };
      };
    }>("/me");
    const org = me?.providerProfile?.organisation;
    return this.request("/therapist-onboarding", {
      method: "POST",
      body: JSON.stringify({
        workingHoursJson,
        ...(me?.userUuid ? { userUuid: me.userUuid } : {}),
        ...(org?.cvrNumber ? { cvrNumber: org.cvrNumber } : {}),
        ...(org?.name ? { organisationName: org.name } : {}),
      }),
    });
  }
}

const clinicIntegrationApi = new ClinicIntegrationApiService();
// Shared package-internal singleton (re-exported solely for package unit tests).
export const appointmentApi = new AppointmentApiService();
