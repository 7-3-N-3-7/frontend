"use client";

/**
 * @file admin/page.tsx
 * @description Next.js App Router rute til Sprog- og Systemadministration (`/dashboard/admin`).
 * Delegerer al tilstandsstyring, validering og CRUD-kommunikation til Vertical Slice
 * komponenterne `I18nFeatureView`, `UserFeatureView` og `ManagementFeatureView`.
 */

import React, { Suspense, useCallback, useEffect, useState } from "react";
import { useParams, useSearchParams } from "next/navigation";
import { I18nFeatureView, useI18nCache } from "@edujournal/feature-i18n";
import { ManagementFeatureView } from "@edujournal/feature-management";
import { UserFeatureView } from "@edujournal/feature-user";

type AdminTab = "overview" | "users" | "management";
type AdminLocale = "da" | "en" | "fr" | "es" | "de";

interface AdminPageCopy {
  badge: string;
  titles: Record<AdminTab, string>;
  descriptions: Record<AdminTab, string>;
}

const ADMIN_COPY_BY_LOCALE: Record<AdminLocale, AdminPageCopy> = {
  da: {
    badge: "Systemadministration",
    titles: {
      overview: "Sprog- & Oversættelsesadministration",
      users: "Bruger- & Rolleadministration",
      management: "Nøgletal, Ledelse & Audit",
    },
    descriptions: {
      overview:
        "Administrer flersprogede nøgler og sprogordbøger på tværs af platformens understøttede sprog.",
      users:
        "Opret, gennemgå og administrer platformens brugere og adgangsroller.",
      management:
        "Ledelsesoverblik, driftsnøgletal og samlet klinisk aktivitet.",
    },
  },
  en: {
    badge: "System Administration",
    titles: {
      overview: "Language & Translation Administration",
      users: "User & Role Administration",
      management: "KPI, Management & Audit",
    },
    descriptions: {
      overview:
        "Manage multilingual translation keys and dictionaries across supported platform languages.",
      users:
        "Create, inspect, and manage platform users and access roles.",
      management:
        "Executive metrics, operational status, and governance overview.",
    },
  },
  fr: {
    badge: "Administration Système",
    titles: {
      overview: "Administration des Langues & Traductions",
      users: "Administration Utilisateurs & Rôles",
      management: "KPI, Direction & Audit",
    },
    descriptions: {
      overview:
        "Gérez les clés multilingues et les dictionnaires des langues prises en charge sur la plateforme.",
      users:
        "Créez, inspectez et gérez les utilisateurs et rôles d'accès de la plateforme.",
      management:
        "Indicateurs de pilotage et vue d'ensemble de la gouvernance clinique.",
    },
  },
  es: {
    badge: "Administración del Sistema",
    titles: {
      overview: "Administración de Idiomas y Traducciones",
      users: "Administración de Usuarios y Roles",
      management: "KPI, Dirección y Auditoría",
    },
    descriptions: {
      overview:
        "Administra claves multilingües y diccionarios para los idiomas compatibles de la plataforma.",
      users:
        "Crea, inspecciona y gestiona usuarios y roles de acceso de la plataforma.",
      management:
        "Indicadores clave, estado operativo y resumen de gobernanza.",
    },
  },
  de: {
    badge: "Systemadministration",
    titles: {
      overview: "Sprach- & Übersetzungsverwaltung",
      users: "Benutzer- & Rollenverwaltung",
      management: "KPI, Leitung & Audit",
    },
    descriptions: {
      overview:
        "Verwalten Sie mehrsprachige Schlüssel und Wörterbücher für alle unterstützten Plattformsprachen.",
      users:
        "Erstellen, prüfen und verwalten Sie Plattformbenutzer und Zugriffsrollen.",
      management:
        "Kennzahlen, Betriebsstatus und strukturierte Verwaltungsübersicht.",
    },
  },
};

// Defer tab mount (via the activeTab === null skeleton) until this Suspense-isolated ?tab= observer resolves
// so deep-links avoid triggering unnecessary I18nFeatureView fetches.
const AdminTabObserver: React.FC<{ onTab: (tab: AdminTab) => void }> = ({
  onTab,
}) => {
  const searchParams = useSearchParams();
  useEffect(() => {
    const rawTab = searchParams?.get("tab");
    const nextTab: AdminTab =
      rawTab === "management"
        ? "management"
        : rawTab === "users"
          ? "users"
          : "overview";
    onTab(nextTab);
  }, [searchParams, onTab]);
  return null;
};

const AdminContent: React.FC = () => {
  const params = useParams();
  const i18nCache = useI18nCache();
  const [activeTab, setActiveTab] = useState<AdminTab | null>(null);
  const activeLocale = (
    (typeof params?.locale === "string" && params.locale) ||
    i18nCache?.locale ||
    "da"
  )
    .split("-")[0]
    .toLowerCase() as AdminLocale;
  const copy = ADMIN_COPY_BY_LOCALE[activeLocale] || ADMIN_COPY_BY_LOCALE.en;
  const displayTab: AdminTab = activeTab ?? "overview";
  const handleTabChange = useCallback((nextTab: AdminTab) => {
    setActiveTab(nextTab);
  }, []);

  const title = copy.titles[displayTab];
  const description = copy.descriptions[displayTab];

  return (
    <div className="space-y-6" data-testid="admin-i18n-page">
      <Suspense fallback={null}>
        <AdminTabObserver onTab={handleTabChange} />
      </Suspense>
      <header className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs space-y-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-semibold text-teal-800">
            <i className="bi bi-sliders2" aria-hidden="true" />
            {copy.badge}
          </span>
          <h1 className="mt-2 break-words [overflow-wrap:anywhere] text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
            {title}
          </h1>
          <p className="mt-1 mb-0 text-sm text-slate-600">{description}</p>
        </div>
      </header>
      <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
        {activeTab === null ? (
          <div
            data-testid="admin-tab-skeleton"
            className="h-40 animate-pulse rounded-xl bg-slate-100"
          />
        ) : activeTab === "management" ? (
          <ManagementFeatureView />
        ) : activeTab === "users" ? (
          <UserFeatureView />
        ) : (
          <I18nFeatureView />
        )}
      </section>
    </div>
  );
};

export default function I18nAdminDashboardPage() {
  return <AdminContent />;
}
