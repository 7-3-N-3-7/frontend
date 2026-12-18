/* eslint-disable */
// Auto-generated from Spring Boot OpenAPI (springdoc-openapi). Do not edit manually.
<<<<<<< HEAD
<<<<<<< HEAD
// @openapi-sha256: 4eb9e593b848ddc00fd735c62dbe2285cf5fe174db7a5d6efa092eb096de60b5
=======
// @openapi-sha256: 52ef9d1fc932c719722bd98b55018cbbd6fbb6372423621d88159a024e89ce29
>>>>>>> b1c0096d29c8f37d98499ca2e9f3bf68fd6f3f32
=======
// @openapi-sha256: 4eb9e593b848ddc00fd735c62dbe2285cf5fe174db7a5d6efa092eb096de60b5
>>>>>>> 86abaf9acf6cb2e1c3fdf58bacf13fe7522b0cdf
export type paths = {
    "/api/users": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getAll"];
        put?: never;
        post: operations["create"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/users/paged": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getAllPaged_1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/users/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getById"];
        put: operations["update"];
        post?: never;
        delete: operations["delete"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/appointments": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getAll_6"];
        put?: never;
        post: operations["create_6"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/appointments/client/{clientUuid}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getAppointmentsForClient"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/appointments/paged": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getAllPaged_6"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/appointments/therapist/{therapistUuid}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getAppointmentsForTherapist"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/appointments/timefold-slots": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getTimefoldOptimalSlots"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/appointments/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getById_6"];
        put: operations["update_6"];
        post?: never;
        delete: operations["delete_6"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/appointments/{id}/git-history": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getAppointmentGitHistory"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/clinic/client-profile": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["updateClientProfile"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/clinic/client-profile/{userUuid}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getClientProfile"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/clinic/client/{clientUuid}/overview": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getClientOverview"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/clinic/clients": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getAll_5"];
        put?: never;
        post: operations["create_5"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/clinic/clients/paged": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getAllPaged_5"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/clinic/clients/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getById_5"];
        put: operations["update_5"];
        post?: never;
        delete: operations["delete_5"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/clinic/directory": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getMarketplaceDirectory"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/clinic/handshakes": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["createOrUpdateHandshake"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/clinic/handshakes/client/{clientUuid}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getClientHandshakes"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/clinic/handshakes/therapist/{therapistUuid}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getTherapistHandshakes"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/clinic/handshakes/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch: operations["updateHandshakeStatus_1"];
        trace?: never;
    };
    "/api/v1/clinic/handshakes/{id}/status": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch: operations["updateHandshakeStatus"];
        trace?: never;
    };
    "/api/v1/clinic/me": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getCurrentUserContext"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/clinic/organisations": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getOrganisations"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/clinic/services": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getServices"];
        put?: never;
        post: operations["createService"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/clinic/services/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["updateService"];
        post?: never;
        delete: operations["deleteService"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/clinic/services/{id}/toggle": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch: operations["toggleServiceActive"];
        trace?: never;
    };
    "/api/v1/clinic/therapist-onboarding": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["onboardTherapist"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/clinic/therapist/{therapistUuid}/overview": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getTherapistOverview"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/finance": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["listInvoices"];
        put?: never;
        post: operations["createInvoice"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/finance/client/{clientUuid}/overview": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getClientFinanceOverview"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/finance/installment-plans": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["createInstallmentPlan"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/finance/installment-plans/{planId}/repay": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["repayInstallment"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/finance/invoices/session": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["billSingleSession"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/finance/invoices/{invoiceId}/refund": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["refundInvoice"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/finance/ledger/commits/{commitHash}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getCommitSnapshot"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/finance/ledger/summary": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getGeneralLedgerSummary"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/finance/prepaid/consume": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["consumePrepaidClip"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/finance/prepaid/topup": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["topUpPrepaidCard"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/finance/subscriptions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["createSubscription"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/finance/vipps/agreements/{agreementId}/cancel": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["cancelVippsAgreement"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/finance/vipps/agreements/{agreementId}/charge": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["chargeVippsAgreement"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/finance/vipps/checkout": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["vippsCheckout"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/finance/vipps/config": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getVippsConfig"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/i18n": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getAllEntries"];
        put?: never;
        post: operations["createEntry"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/i18n/document/{locale}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getRawDocument"];
        put: operations["replaceRawTranslations"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/i18n/locales": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getLocales"];
        put?: never;
        post: operations["createOrUpdateLocale"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/i18n/locales/{locale}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete: operations["deleteLocale"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/i18n/locales/{locale}/status": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch: operations["updateLocaleStatus"];
        trace?: never;
    };
    "/api/v1/i18n/{entryId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete: operations["deleteEntry"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/i18n/{locale}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getDictionary"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/i18n/{locale}/{key}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["updateTranslation"];
        post?: never;
        delete: operations["deleteTranslationKey"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/journals": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getAll_4"];
        put?: never;
        post: operations["create_4"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/journals/client/{clientUuid}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getClientJournalBundle"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/journals/history/{clientUuid}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getJournalCommitHistory"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/journals/paged": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getAllPaged_4"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/journals/therapist-notes": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["createTherapistNote"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/journals/timeline/{clientUuid}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getClientTimeline"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/journals/{entryId}/sharing": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch: operations["updateJournalEntrySharing"];
        trace?: never;
    };
    "/api/v1/journals/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getById_4"];
        put: operations["update_4"];
        post?: never;
        delete: operations["delete_4"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/management/kpis": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getAll_3"];
        put?: never;
        post: operations["create_3"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/management/kpis/paged": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getAllPaged_3"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/management/kpis/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getById_3"];
        put: operations["update_3"];
        post?: never;
        delete: operations["delete_3"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/psychotraumatology/tests": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getAll_2"];
        put?: never;
        post: operations["create_2"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/psychotraumatology/tests/client/{clientUuid}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getTestsByClient"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/psychotraumatology/tests/paged": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getAllPaged_2"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/psychotraumatology/tests/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getById_2"];
        put: operations["update_2"];
        post?: never;
        delete: operations["delete_2"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/public/client-profile": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["savePublicClientProfile"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/public/health": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["healthCheck"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/secure-data": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getSecureData"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/user/profile": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getUserProfile"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/users": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getAll_1"];
        put?: never;
        post: operations["create_1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/users/paged": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getAllPaged"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/users/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getById_1"];
        put: operations["update_1"];
        post?: never;
        delete: operations["delete_1"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
};
export type webhooks = Record<string, never>;
export type components = {
    schemas: {
        AppointmentDto: {
            clientName: string;
            /** Format: uuid */
            clientUuid?: string;
            /** Format: date-time */
            endTime?: string;
            gitCommitHash?: string;
            /** Format: uuid */
            id?: string;
            /** Format: uuid */
            journalEntryId?: string;
            location?: string;
            organisationName?: string;
            /** Format: uuid */
            serviceId?: string;
            /** Format: date-time */
            startTime: string;
            /** @enum {string} */
            status?: "SCHEDULED" | "CONFIRMED" | "COMPLETED" | "CANCELLED" | "NO_SHOW";
            therapistName?: string;
            /** Format: uuid */
            therapistUuid?: string;
            title?: string;
        };
        AppointmentGitCommitDto: {
            author: string;
            branch: string;
            commitHash: string;
            fullHash: string;
            message: string;
            snapshot: string;
            timestamp: string;
        };
        ClientFinanceOverviewDto: {
            clientUuid: string;
            gitHistory: components["schemas"]["FinanceGitCommitDto"][];
            installmentPlans: components["schemas"]["InstallmentPlanDto"][];
            invoices: components["schemas"]["FinanceInvoiceItemDto"][];
            prepaidSavings: components["schemas"]["PrepaidSavingsDto"];
            subscriptions: components["schemas"]["FinanceSubscriptionDto"][];
            vippsAgreements: components["schemas"]["VippsAgreementItemDto"][];
            vippsConfig: components["schemas"]["VippsConfigDto"];
        };
        ClientJournalBundleDto: {
            allowedBranches?: string[];
            branchRestrictions?: {
                [key: string]: string[];
            };
            /** Format: uuid */
            clientUuid: string;
            clinicalNotes: components["schemas"]["TherapistClinicalNoteDto"][];
            customRestrictions?: string[];
            entries: components["schemas"]["JournalEntryDto"][];
            historyEndDate?: string;
            historyFilterActive?: boolean;
            historyStartDate?: string;
        };
        ClientOverviewAppointmentDto: {
            /** Format: uuid */
            clientUuid?: string;
            currency?: string;
            cvrNumber?: string;
            /** Format: date-time */
            endTime?: string;
            gitCommitHash?: string;
            /** Format: uuid */
            id?: string;
            /** Format: uuid */
            journalEntryId?: string;
            location?: string;
            organisationName?: string;
            /** Format: double */
            price?: number;
            /** Format: uuid */
            serviceId?: string;
            serviceName?: string;
            /** Format: date-time */
            startTime?: string;
            status?: string;
            therapistName?: string;
            /** Format: uuid */
            therapistUuid?: string;
            title?: string;
            videoMeetingUrl?: string;
        };
        ClientOverviewDto: {
            appointments: components["schemas"]["ClientOverviewAppointmentDto"][];
            clientProfile?: components["schemas"]["ClientProfileDto"];
            handshakes: components["schemas"]["ClientOverviewHandshakeDto"][];
            journals: components["schemas"]["JournalEntryDto"][];
            pcl5Tests: components["schemas"]["PsychotraumatologyTestDto"][];
            providerProfile?: components["schemas"]["ProviderProfileDto"];
            providers: components["schemas"]["ProviderProfileDto"][];
            services: components["schemas"]["ServiceDto"][];
        };
        ClientOverviewHandshakeDto: {
            allowedBranches?: string;
            allowedBranchesList?: string[];
            /** Format: uuid */
            clientUuid?: string;
            customRestrictions?: string;
            customRestrictionsList?: string[];
            cvrNumber?: string;
            /** Format: date-time */
            grantedAt?: string;
            /** Format: date */
            historyEndDate?: string;
            /** Format: date */
            historyStartDate?: string;
            /** Format: uuid */
            id?: string;
            isCurrentlyValid?: boolean;
            organisationName?: string;
            /** Format: date-time */
            revokedAt?: string;
            /** @enum {string} */
            status?: "PENDING" | "REQUESTED" | "ACTIVE" | "ACCEPTED" | "TERMINATED" | "REVOKED";
            therapistName?: string;
            /** Format: uuid */
            therapistUuid?: string;
            /** Format: date */
            validFrom?: string;
            /** Format: date */
            validTo?: string;
        };
        ClientProfileDto: {
            dateOfBirth?: string;
            email: string;
            fullName: string;
            homeAddress?: string;
            /** Format: uuid */
            id?: string;
            phoneNumber?: string;
            postalCode?: string;
            /** Format: uuid */
            userId?: string;
        };
        ClientTherapistHandshakeDto: {
            allowedBranches?: string;
            branchRestrictions?: string;
            clientName?: string;
            /** Format: uuid */
            clientUuid?: string;
            customRestrictions?: string;
            /** Format: date-time */
            grantedAt?: string;
            /** Format: date */
            historyEndDate?: string;
            /** Format: date */
            historyStartDate?: string;
            /** Format: uuid */
            id?: string;
            organisationName?: string;
            /** Format: date-time */
            revokedAt?: string;
            /** @enum {string} */
            status: "PENDING" | "REQUESTED" | "ACTIVE" | "ACCEPTED" | "TERMINATED" | "REVOKED";
            therapistName?: string;
            /** Format: uuid */
            therapistUuid?: string;
            /** Format: date */
            validFrom?: string;
            /** Format: date */
            validTo?: string;
        };
        ClinicDirectoryDto: {
            organisations: components["schemas"]["OrganisationDto"][];
            providers: components["schemas"]["ProviderProfileDto"][];
            services: components["schemas"]["ServiceDto"][];
        };
        CreateInstallmentPlanRequestDto: {
            /** Format: uuid */
            clientUuid: string;
            currency?: string;
            description?: string;
            /** Format: int32 */
            installmentsCount?: number;
            principalAmount: number;
        };
        CreateSubscriptionRequestDto: {
            /** Format: uuid */
            clientUuid: string;
            currency?: string;
            monthlyAmount: number;
            planName?: string;
        };
        CreateTherapistNoteRequestDto: {
            appointmentId?: string;
            clientUuid?: string;
            content?: string;
            organisationName?: string;
            therapistName?: string;
            therapistNote?: string;
        };
        CreateTranslationEntryRequestDto: {
            locale: string;
            translationKey: string;
            translationValue: string;
        };
        DeleteLocaleResponseDto: {
            deletedLocale: string;
        };
        DeleteServiceResponseDto: {
            /** Format: int32 */
            deletedCount: number;
            /** Format: uuid */
            deletedId: string;
        };
        FinanceCommitSnapshotDto: {
            author: string;
            commitHash: string;
            fullHash: string;
            generalLedgerSnapshot: string;
            message: string;
            timestamp: string;
        };
        FinanceGitCommitDto: {
            author: string;
            commitHash: string;
            fullHash: string;
            message: string;
            snapshot: string;
            timestamp: string;
        };
        FinanceInvoiceItemDto: {
            accountId?: string;
            amount?: number;
            amountGrossDkk?: number;
            appointmentUuid?: string;
            clientUuid: string;
            createdAt?: string;
            creditNoteId?: string;
            currency: string;
            description?: string;
            gitCommitHash?: string;
            id?: string;
            invoiceId?: string;
            invoiceNumber?: string;
            journalEntryId?: string;
            paymentId?: string;
            referencedInvoiceCommitHash?: string;
            refundReason?: string;
            refundedAmount?: number;
            reversalJournalEntryId?: string;
            settlementJournalEntryId?: string;
            status?: string;
        };
        FinanceSubscriptionDto: {
            accountId?: string;
            clientUuid?: string;
            createdAt?: string;
            currency: string;
            gitCommitHash?: string;
            initialInvoiceId?: string;
            journalEntryId?: string;
            monthlyAmount: number;
            planName: string;
            status: string;
            subscriptionId: string;
        };
        GeneralLedgerSummaryDto: {
            chartOfAccounts: components["schemas"]["GlAccountDto"][];
            gitHistory: components["schemas"]["FinanceGitCommitDto"][];
            journalEntries: components["schemas"]["GlJournalEntryDto"][];
            vippsAgreements: components["schemas"]["VippsAgreementItemDto"][];
            vippsConfig: components["schemas"]["VippsConfigDto"];
        };
        GitCommitDto: {
            author: string;
            branch: string;
            commitHash: string;
            fullHash: string;
            message: string;
            snapshot: string;
            timestamp: string;
        };
        GlAccountDto: {
            balance: number;
            code: string;
            glCode: string;
            name: string;
            totalCredits: number;
            totalDebits: number;
            type: string;
        };
        GlJournalEntryDto: {
            amount: number;
            comments?: string;
            createdAt: string;
            creditAccountName: string;
            creditGlCode: string;
            currency: string;
            debitAccountName: string;
            debitGlCode: string;
            journalEntryId: string;
            referenceId?: string;
        };
        HandshakeStatusUpdateRequestDto: {
            allowedBranches?: string;
            branchRestrictions?: string;
            customRestrictions?: string;
            historyEndDate?: string;
            historyStartDate?: string;
            /** @enum {string} */
            status?: "PENDING" | "REQUESTED" | "ACTIVE" | "ACCEPTED" | "TERMINATED" | "REVOKED";
            validFrom?: string;
            validTo?: string;
        };
        HealthStatusDto: {
            service: string;
            status: string;
        };
        I18nDictionaryDto: {
            displayName: string;
            flag: string;
            /** Format: uuid */
            id?: string;
            locale: string;
            published?: boolean;
            translations: {
                [key: string]: Record<string, never>;
            };
            /** Format: date-time */
            updatedAt?: string;
        };
        InstallmentPlanDto: {
            clientUuid?: string;
            createdAt?: string;
            currency: string;
            description: string;
            gitCommitHash?: string;
            installmentAmount?: number;
            /** Format: int32 */
            installmentsCount: number;
            invoiceId?: string;
            journalEntryId?: string;
            loanId: string;
            paidAmount?: number;
            /** Format: int32 */
            paidInstallments: number;
            principalAmount: number;
            remainingPrincipal: number;
            repaymentJournalEntryId?: string;
            status: string;
        };
        JournalEntryDto: {
            /** Format: uuid */
            appointmentId?: string;
            /** Format: uuid */
            clientUuid?: string;
            content: string;
            gitBranch?: string;
            gitCommitHash?: string;
            /** Format: uuid */
            id?: string;
            /** Format: int32 */
            moodRating?: number;
            sharedTherapistUuids?: string[];
            sharedWithTherapists?: boolean;
            /** Format: date-time */
            timestamp?: string;
            title: string;
        };
        JournalSharingUpdateRequestDto: {
            gitBranch?: string;
            sharedTherapistUuids?: string[];
            sharedWithTherapists?: boolean;
        };
        LocaleSummaryDto: {
            /** Format: int32 */
            completionPct: number;
            displayName: string;
            flag: string;
            /** Format: uuid */
            id?: string;
            locale: string;
            /** Format: int32 */
            missingCount: number;
            published?: boolean;
            /** Format: int32 */
            totalKeysInDoc: number;
            /** Format: int32 */
            totalReferenceKeys: number;
            /** Format: int32 */
            translatedCount: number;
            updatedAt?: string;
        };
        ManagementKpiDto: {
            department: string;
            /** Format: uuid */
            id?: string;
            metricName: string;
            /** Format: double */
            metricValue: number;
            unit: string;
        };
        MeUserContextDto: {
            canCreateServices?: boolean;
            clientProfile?: components["schemas"]["ClientProfileDto"];
            email?: string;
            fullName?: string;
            isAdmin: boolean;
            isTherapist: boolean;
            missingProfileFields?: string[];
            providerProfile?: components["schemas"]["ProviderProfileDto"];
            roles: string[];
            /** Format: uuid */
            userUuid: string;
            username?: string;
        };
        OrganisationDto: {
            address?: string;
            currency?: string;
            cvrNumber: string;
            email?: string;
            iban?: string;
            /** Format: uuid */
            id?: string;
            name: string;
            phoneNumber?: string;
            postalCode?: string;
            videoMeetingUrl?: string;
        };
        PageAppointmentDto: {
            content?: components["schemas"]["AppointmentDto"][];
            empty?: boolean;
            first?: boolean;
            last?: boolean;
            /** Format: int32 */
            number?: number;
            /** Format: int32 */
            numberOfElements?: number;
            pageable?: components["schemas"]["PageableObject"];
            /** Format: int32 */
            size?: number;
            sort?: components["schemas"]["SortObject"][];
            /** Format: int64 */
            totalElements?: number;
            /** Format: int32 */
            totalPages?: number;
        };
        PageClientProfileDto: {
            content?: components["schemas"]["ClientProfileDto"][];
            empty?: boolean;
            first?: boolean;
            last?: boolean;
            /** Format: int32 */
            number?: number;
            /** Format: int32 */
            numberOfElements?: number;
            pageable?: components["schemas"]["PageableObject"];
            /** Format: int32 */
            size?: number;
            sort?: components["schemas"]["SortObject"][];
            /** Format: int64 */
            totalElements?: number;
            /** Format: int32 */
            totalPages?: number;
        };
        PageJournalEntryDto: {
            content?: components["schemas"]["JournalEntryDto"][];
            empty?: boolean;
            first?: boolean;
            last?: boolean;
            /** Format: int32 */
            number?: number;
            /** Format: int32 */
            numberOfElements?: number;
            pageable?: components["schemas"]["PageableObject"];
            /** Format: int32 */
            size?: number;
            sort?: components["schemas"]["SortObject"][];
            /** Format: int64 */
            totalElements?: number;
            /** Format: int32 */
            totalPages?: number;
        };
        PageManagementKpiDto: {
            content?: components["schemas"]["ManagementKpiDto"][];
            empty?: boolean;
            first?: boolean;
            last?: boolean;
            /** Format: int32 */
            number?: number;
            /** Format: int32 */
            numberOfElements?: number;
            pageable?: components["schemas"]["PageableObject"];
            /** Format: int32 */
            size?: number;
            sort?: components["schemas"]["SortObject"][];
            /** Format: int64 */
            totalElements?: number;
            /** Format: int32 */
            totalPages?: number;
        };
        PagePsychotraumatologyTestDto: {
            content?: components["schemas"]["PsychotraumatologyTestDto"][];
            empty?: boolean;
            first?: boolean;
            last?: boolean;
            /** Format: int32 */
            number?: number;
            /** Format: int32 */
            numberOfElements?: number;
            pageable?: components["schemas"]["PageableObject"];
            /** Format: int32 */
            size?: number;
            sort?: components["schemas"]["SortObject"][];
            /** Format: int64 */
            totalElements?: number;
            /** Format: int32 */
            totalPages?: number;
        };
        PageUserDto: {
            content?: components["schemas"]["UserDto"][];
            empty?: boolean;
            first?: boolean;
            last?: boolean;
            /** Format: int32 */
            number?: number;
            /** Format: int32 */
            numberOfElements?: number;
            pageable?: components["schemas"]["PageableObject"];
            /** Format: int32 */
            size?: number;
            sort?: components["schemas"]["SortObject"][];
            /** Format: int64 */
            totalElements?: number;
            /** Format: int32 */
            totalPages?: number;
        };
        Pageable: {
            /** Format: int32 */
            page?: number;
            /** Format: int32 */
            size?: number;
            sort?: string[];
        };
        PageableObject: {
            /** Format: int64 */
            offset?: number;
            /** Format: int32 */
            pageNumber?: number;
            /** Format: int32 */
            pageSize?: number;
            paged?: boolean;
            sort?: components["schemas"]["SortObject"][];
            unpaged?: boolean;
        };
        PrepaidConsumeRequestDto: {
            appointmentUuid?: string;
            /** Format: uuid */
            clientUuid: string;
            clinicalCommitHash?: string;
            /** Format: int32 */
            clips?: number;
        };
        PrepaidSavingsDto: {
            balance: number;
            clientUuid: string;
            clipUnitPrice?: number;
            currency: string;
            deductedAmount?: number;
            gitCommitHash?: string;
            invoiceId?: string;
            journalEntryId?: string;
            /** Format: int32 */
            remainingClips: number;
            savingsAccountId: string;
            updatedAt?: string;
        };
        PrepaidTopUpRequestDto: {
            amount: number;
            /** Format: uuid */
            clientUuid: string;
            /** Format: int32 */
            clips?: number;
            currency?: string;
        };
        ProviderProfileDto: {
            biography?: string;
            currency?: string;
            displayName?: string;
            iban?: string;
            /** Format: uuid */
            id?: string;
            organisation?: components["schemas"]["OrganisationDto"];
            /** Format: uuid */
            organisationId?: string;
            organisationName?: string;
            /** Format: uuid */
            userUuid?: string;
            videoMeetingUrl?: string;
            workingHoursJson?: string;
        };
        PsychotraumatologyTestDto: {
            answersJson: string;
            /** Format: uuid */
            clientUuid: string;
            /** Format: uuid */
            id?: string;
            /** Format: int32 */
            score: number;
            severity: string;
            testType: string;
            /** Format: uuid */
            therapistUuid?: string;
            /** Format: date-time */
            timestamp?: string;
        };
        RefundInvoiceRequestDto: {
            amount?: number;
            reason?: string;
        };
        RepayInstallmentRequestDto: {
            amount?: number;
        };
        ReplaceTranslationsRequestDto: {
            translations: {
                [key: string]: Record<string, never>;
            };
        };
        SecureDataDto: {
            data: string;
        };
        ServiceDto: {
            currency?: string;
            description?: string;
            /** Format: int32 */
            durationMinutes: number;
            /** Format: uuid */
            id?: string;
            isActive?: boolean;
            location?: string;
            name: string;
            organisation?: components["schemas"]["OrganisationDto"];
            /** Format: uuid */
            organisationId?: string;
            /** Format: double */
            price?: number;
            provider?: components["schemas"]["ProviderProfileDto"];
            /** Format: uuid */
            providerProfileId?: string;
        };
        ServiceUpsertRequestDto: {
            currency?: string;
            description?: string;
            descriptionDa?: string;
            /** Format: int32 */
            durationMinutes?: number;
            isActive?: boolean;
            location?: string;
            name?: string;
            nameDa?: string;
            organisationId?: string;
            /** Format: double */
            price?: number;
            /** Format: double */
            priceDkk?: number;
            providerProfileId?: string;
            therapistUuid?: string;
            userUuid?: string;
        };
        SessionBillingRequestDto: {
            amount?: number;
            amountGrossDkk?: number;
            appointmentUuid?: string;
            /** Format: uuid */
            clientUuid: string;
            clinicalCommitHash?: string;
            currency?: string;
            description?: string;
            payImmediately?: boolean;
        };
        SortObject: {
            ascending?: boolean;
            direction?: string;
            ignoreCase?: boolean;
            nullHandling?: string;
            property?: string;
        };
        TherapistClinicalNoteDto: {
            /** Format: uuid */
            appointmentId?: string;
            authorTherapistName?: string;
            /** Format: uuid */
            authorTherapistUuid?: string;
            /** Format: uuid */
            clientUuid?: string;
            confidentialMarkdown?: string;
            /** Format: date-time */
            createdAt?: string;
            gitCommitHash?: string;
            /** Format: uuid */
            id?: string;
            /** Format: uuid */
            journalEntryId?: string;
            organisationName?: string;
        };
        TherapistOnboardingRequestDto: {
            address?: string;
            bioDa?: string;
            biography?: string;
            currency?: string;
            cvrNumber: string;
            displayName?: string;
            email?: string;
            iban?: string;
            organisationName?: string;
            phoneNumber?: string;
            postalCode?: string;
            userUuid?: string;
            videoMeetingUrl?: string;
            workingHoursJson?: string;
        };
        TherapistOverviewAppointmentDto: {
            clientAddress?: string;
            clientEmail?: string;
            clientName?: string;
            clientPhone?: string;
            clientPostalCode?: string;
            /** Format: uuid */
            clientUuid?: string;
            currency?: string;
            /** Format: date-time */
            endTime?: string;
            gitCommitHash?: string;
            /** Format: uuid */
            id?: string;
            /** Format: uuid */
            journalEntryId?: string;
            location?: string;
            /** Format: double */
            price?: number;
            /** Format: uuid */
            serviceId?: string;
            serviceName?: string;
            /** Format: date-time */
            startTime?: string;
            status?: string;
            /** Format: uuid */
            therapistUuid?: string;
            title?: string;
            videoMeetingUrl?: string;
        };
        TherapistOverviewClientDto: {
            address?: string;
            allowedBranches?: string;
            branchRestrictions?: string;
            customRestrictions?: string;
            dob?: string;
            email?: string;
            /** Format: uuid */
            handshakeId?: string;
            handshakeStatus?: string;
            /** Format: int32 */
            latestMood?: number;
            /** Format: int32 */
            latestPcl5Score?: number;
            latestPcl5Severity?: string;
            name?: string;
            nextAppointment?: string;
            phone?: string;
            postalCode?: string;
            /** Format: uuid */
            uuid?: string;
        };
        TherapistOverviewDto: {
            appointments: components["schemas"]["TherapistOverviewAppointmentDto"][];
            canCreateServices: boolean;
            clientProfile?: components["schemas"]["ClientProfileDto"];
            clients: components["schemas"]["TherapistOverviewClientDto"][];
            dailyCounts: {
                [key: string]: number;
            };
            missingProfileFields: string[];
            providerProfile?: components["schemas"]["ProviderProfileDto"];
            services: components["schemas"]["ServiceDto"][];
            /** Format: uuid */
            therapistUuid: string;
        };
        TimefoldScheduleResponseDto: {
            closed: boolean;
            date: string;
            /** Format: int32 */
            durationMinutes: number;
            feasible: boolean;
            recommendedSlot?: string;
            slots: components["schemas"]["TimefoldSlotSuggestionDto"][];
            solver: string;
            solverScore: string;
            /** Format: uuid */
            therapistUuid: string;
            workingHoursWindow: string;
        };
        TimefoldSlotSuggestionDto: {
            available: boolean;
            endTime: string;
            /** Format: int32 */
            hardScore: number;
            inPast: boolean;
            overlaps: boolean;
            reason: string;
            recommended: boolean;
            score: string;
            slot: string;
            /** Format: int32 */
            softScore: number;
            startTime: string;
            withinWorkingHours: boolean;
        };
        TimelineEntryDto: {
            content: string;
            id: string;
        };
        TranslationEntryDto: {
            id: string;
            locale: string;
            namespace: string;
            translationKey: string;
            translationValue: string;
            updatedAt?: string;
        };
        TranslationUpdateRequest: {
            /** Format: uuid */
            id?: string;
            value: string;
        };
        UpdateLocaleStatusRequestDto: {
            displayName?: string;
            flag?: string;
            published?: boolean;
        };
        UpsertLocaleRequestDto: {
            cloneFromLocale?: string;
            copyValues?: boolean;
            displayName?: string;
            flag?: string;
            locale: string;
            published?: boolean;
        };
        UserDto: {
            /** Format: uuid */
            id?: string;
<<<<<<< HEAD
<<<<<<< HEAD
=======
            password: string;
>>>>>>> b1c0096d29c8f37d98499ca2e9f3bf68fd6f3f32
=======
>>>>>>> 86abaf9acf6cb2e1c3fdf58bacf13fe7522b0cdf
            /** @enum {string} */
            role: "CLIENT" | "THERAPIST" | "ADMIN";
            username: string;
        };
        UserProfileDto: {
            email: string;
            name: string;
            /** @enum {string} */
            primaryRole: "CLIENT" | "THERAPIST" | "ADMIN" | "PROVIDER" | "MANAGEMENT";
            userUuid: string;
        };
        VippsAgreementItemDto: {
            agreementId: string;
            amountDkk: number;
            /** Format: int32 */
            chargeCount?: number;
            clientUuid?: string;
            createdAt?: string;
            currency: string;
            gitCommitHash?: string;
            glCreditAccount?: string;
            grantedRole?: string;
            invoiceId?: string;
            journalEntryId?: string;
            keycloakRealmRole?: string;
            lastChargeId?: string;
            maskedInstrument: string;
            paymentMethod: string;
            payoutIban: string;
            planName: string;
            productType: string;
            status: string;
            subscriptionId?: string;
            vippsMsn: string;
        };
        VippsCheckoutReceiptDto: {
            agreementId?: string;
            amountDkk: number;
            apiBaseUrl?: string;
            bundleSymbolicName?: string;
            chargeId?: string;
            clientUuid: string;
            currency: string;
            gitCommitHash: string;
            glCreditAccount?: string;
            grantedRole?: string;
            invoiceId?: string;
            journalEntryId?: string;
            keycloakRealmRole?: string;
            maskedInstrument: string;
            merchantCvr?: string;
            merchantName?: string;
            paymentMethod?: string;
            payoutIban: string;
            planName: string;
            pluginName?: string;
            prepaidSavings?: components["schemas"]["PrepaidSavingsDto"];
            productType: string;
            redirectUrl?: string;
            status: string;
            subscription?: components["schemas"]["FinanceSubscriptionDto"];
            subscriptionId?: string;
            vippsMsn: string;
            vippsReferenceId: string;
        };
        VippsCheckoutRequestDto: {
            amount?: number;
            cardBrand?: string;
            cardLast4?: string;
            cardToken?: string;
            /** Format: uuid */
            clientUuid?: string;
            /** Format: int32 */
            clips?: number;
            currency?: string;
            paymentMethod?: string;
            phoneNumber?: string;
            planName?: string;
            productType: string;
        };
        VippsConfigDto: {
            agreements?: components["schemas"]["VippsAgreementItemDto"][];
            apiBaseUrl?: string;
            bundleSymbolicName: string;
            bundleVersion: string;
            clinicPayoutIban: string;
            clinicVippsMsn: string;
            clipCardAmountDkk?: number;
            grantedRoles?: string[];
            merchantCvr?: string;
            merchantName?: string;
            pluginName: string;
            remoteEnabled?: boolean;
            singleSessionAmountDkk?: number;
            subscriptionAmountDkk?: number;
            tiers: components["schemas"]["VippsTiersDto"];
        };
        VippsTierConfigDto: {
            amountDkk: number;
            glAccount: string;
            grantedRole: string;
            payoutIban: string;
            planName: string;
            productType: string;
            vippsMsn: string;
        };
        VippsTiersDto: {
            MANAGEMENT_ACCESS: components["schemas"]["VippsTierConfigDto"];
            THERAPIST_ACCESS: components["schemas"]["VippsTierConfigDto"];
        };
    };
    responses: never;
    parameters: never;
    requestBodies: never;
    headers: never;
    pathItems: never;
};
export type $defs = Record<string, never>;
export interface operations {
    getAll: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["UserDto"][];
                };
            };
        };
    };
    create: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UserDto"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["UserDto"];
                };
            };
        };
    };
    getAllPaged_1: {
        parameters: {
            query: {
                pageable: components["schemas"]["Pageable"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["PageUserDto"];
                };
            };
        };
    };
    getById: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["UserDto"];
                };
            };
        };
    };
    update: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UserDto"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["UserDto"];
                };
            };
        };
    };
    delete: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    getAll_6: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["AppointmentDto"][];
                };
            };
        };
    };
    create_6: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AppointmentDto"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["AppointmentDto"];
                };
            };
        };
    };
    getAppointmentsForClient: {
        parameters: {
            query?: {
                from?: string;
                to?: string;
            };
            header?: never;
            path: {
                clientUuid: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["AppointmentDto"][];
                };
            };
        };
    };
    getAllPaged_6: {
        parameters: {
            query: {
                pageable: components["schemas"]["Pageable"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["PageAppointmentDto"];
                };
            };
        };
    };
    getAppointmentsForTherapist: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                therapistUuid: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["AppointmentDto"][];
                };
            };
        };
    };
    getTimefoldOptimalSlots: {
        parameters: {
            query: {
                therapistUuid: string;
                date: string;
                durationMinutes?: number;
                preferredTime?: string;
                excludeAppointmentId?: string;
                includeOutsideHours?: boolean;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["TimefoldScheduleResponseDto"];
                };
            };
        };
    };
    getById_6: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["AppointmentDto"];
                };
            };
        };
    };
    update_6: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AppointmentDto"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["AppointmentDto"];
                };
            };
        };
    };
    delete_6: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    getAppointmentGitHistory: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["AppointmentGitCommitDto"][];
                };
            };
        };
    };
    updateClientProfile: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ClientProfileDto"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ClientProfileDto"];
                };
            };
        };
    };
    getClientProfile: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                userUuid: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ClientProfileDto"];
                };
            };
        };
    };
    getClientOverview: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                clientUuid: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ClientOverviewDto"];
                };
            };
        };
    };
    getAll_5: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ClientProfileDto"][];
                };
            };
        };
    };
    create_5: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ClientProfileDto"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ClientProfileDto"];
                };
            };
        };
    };
    getAllPaged_5: {
        parameters: {
            query: {
                pageable: components["schemas"]["Pageable"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["PageClientProfileDto"];
                };
            };
        };
    };
    getById_5: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ClientProfileDto"];
                };
            };
        };
    };
    update_5: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ClientProfileDto"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ClientProfileDto"];
                };
            };
        };
    };
    delete_5: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    getMarketplaceDirectory: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ClinicDirectoryDto"];
                };
            };
        };
    };
    createOrUpdateHandshake: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ClientTherapistHandshakeDto"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ClientTherapistHandshakeDto"];
                };
            };
        };
    };
    getClientHandshakes: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                clientUuid: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ClientTherapistHandshakeDto"][];
                };
            };
        };
    };
    getTherapistHandshakes: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                therapistUuid: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ClientTherapistHandshakeDto"][];
                };
            };
        };
    };
    updateHandshakeStatus_1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["HandshakeStatusUpdateRequestDto"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ClientTherapistHandshakeDto"];
                };
            };
        };
    };
    updateHandshakeStatus: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["HandshakeStatusUpdateRequestDto"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ClientTherapistHandshakeDto"];
                };
            };
        };
    };
    getCurrentUserContext: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["MeUserContextDto"];
                };
            };
        };
    };
    getOrganisations: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["OrganisationDto"][];
                };
            };
        };
    };
    getServices: {
        parameters: {
            query?: {
                therapistUuid?: string;
                activeOnly?: boolean;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ServiceDto"][];
                };
            };
        };
    };
    createService: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ServiceUpsertRequestDto"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ServiceDto"];
                };
            };
        };
    };
    updateService: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ServiceUpsertRequestDto"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ServiceDto"];
                };
            };
        };
    };
    deleteService: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["DeleteServiceResponseDto"];
                };
            };
        };
    };
    toggleServiceActive: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ServiceDto"];
                };
            };
        };
    };
    onboardTherapist: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["TherapistOnboardingRequestDto"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ProviderProfileDto"];
                };
            };
        };
    };
    getTherapistOverview: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                therapistUuid: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["TherapistOverviewDto"];
                };
            };
        };
    };
    listInvoices: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["FinanceInvoiceItemDto"][];
                };
            };
        };
    };
    createInvoice: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SessionBillingRequestDto"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["FinanceInvoiceItemDto"];
                };
            };
        };
    };
    getClientFinanceOverview: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                clientUuid: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ClientFinanceOverviewDto"];
                };
            };
        };
    };
    createInstallmentPlan: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CreateInstallmentPlanRequestDto"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["InstallmentPlanDto"];
                };
            };
        };
    };
    repayInstallment: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                planId: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["RepayInstallmentRequestDto"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["InstallmentPlanDto"];
                };
            };
        };
    };
    billSingleSession: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SessionBillingRequestDto"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["FinanceInvoiceItemDto"];
                };
            };
        };
    };
    refundInvoice: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                invoiceId: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["RefundInvoiceRequestDto"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["FinanceInvoiceItemDto"];
                };
            };
        };
    };
    getCommitSnapshot: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                commitHash: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["FinanceCommitSnapshotDto"];
                };
            };
        };
    };
    getGeneralLedgerSummary: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["GeneralLedgerSummaryDto"];
                };
            };
        };
    };
    consumePrepaidClip: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["PrepaidConsumeRequestDto"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["PrepaidSavingsDto"];
                };
            };
        };
    };
    topUpPrepaidCard: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["PrepaidTopUpRequestDto"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["PrepaidSavingsDto"];
                };
            };
        };
    };
    createSubscription: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CreateSubscriptionRequestDto"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["FinanceSubscriptionDto"];
                };
            };
        };
    };
    cancelVippsAgreement: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                agreementId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["VippsAgreementItemDto"];
                };
            };
        };
    };
    chargeVippsAgreement: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                agreementId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["VippsAgreementItemDto"];
                };
            };
        };
    };
    vippsCheckout: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["VippsCheckoutRequestDto"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["VippsCheckoutReceiptDto"];
                };
            };
        };
    };
    getVippsConfig: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["VippsConfigDto"];
                };
            };
        };
    };
    getAllEntries: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["TranslationEntryDto"][];
                };
            };
        };
    };
    createEntry: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CreateTranslationEntryRequestDto"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["TranslationEntryDto"];
                };
            };
        };
    };
    getRawDocument: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                locale: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["I18nDictionaryDto"];
                };
            };
        };
    };
    replaceRawTranslations: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                locale: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ReplaceTranslationsRequestDto"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["I18nDictionaryDto"];
                };
            };
        };
    };
    getLocales: {
        parameters: {
            query?: {
                ref?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["LocaleSummaryDto"][];
                };
            };
        };
    };
    createOrUpdateLocale: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UpsertLocaleRequestDto"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["I18nDictionaryDto"];
                };
            };
        };
    };
    deleteLocale: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                locale: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["DeleteLocaleResponseDto"];
                };
            };
        };
    };
    updateLocaleStatus: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                locale: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UpdateLocaleStatusRequestDto"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["I18nDictionaryDto"];
                };
            };
        };
    };
    deleteEntry: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                entryId: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    getDictionary: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                locale: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": {
                        [key: string]: Record<string, never>;
                    };
                };
            };
        };
    };
    updateTranslation: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                locale: string;
                key: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["TranslationUpdateRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    deleteTranslationKey: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                locale: string;
                key: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    getAll_4: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["JournalEntryDto"][];
                };
            };
        };
    };
    create_4: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["JournalEntryDto"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["JournalEntryDto"];
                };
            };
        };
    };
    getClientJournalBundle: {
        parameters: {
            query?: {
                therapistUuid?: string;
            };
            header?: never;
            path: {
                clientUuid: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ClientJournalBundleDto"];
                };
            };
        };
    };
    getJournalCommitHistory: {
        parameters: {
            query?: {
                therapistUuid?: string;
            };
            header?: never;
            path: {
                clientUuid: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["GitCommitDto"][];
                };
            };
        };
    };
    getAllPaged_4: {
        parameters: {
            query: {
                pageable: components["schemas"]["Pageable"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["PageJournalEntryDto"];
                };
            };
        };
    };
    createTherapistNote: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CreateTherapistNoteRequestDto"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["TherapistClinicalNoteDto"];
                };
            };
        };
    };
    getClientTimeline: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                clientUuid: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["TimelineEntryDto"][];
                };
            };
        };
    };
    updateJournalEntrySharing: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                entryId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["JournalSharingUpdateRequestDto"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["JournalEntryDto"];
                };
            };
        };
    };
    getById_4: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["JournalEntryDto"];
                };
            };
        };
    };
    update_4: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["JournalEntryDto"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["JournalEntryDto"];
                };
            };
        };
    };
    delete_4: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    getAll_3: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ManagementKpiDto"][];
                };
            };
        };
    };
    create_3: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ManagementKpiDto"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ManagementKpiDto"];
                };
            };
        };
    };
    getAllPaged_3: {
        parameters: {
            query: {
                pageable: components["schemas"]["Pageable"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["PageManagementKpiDto"];
                };
            };
        };
    };
    getById_3: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ManagementKpiDto"];
                };
            };
        };
    };
    update_3: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ManagementKpiDto"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ManagementKpiDto"];
                };
            };
        };
    };
    delete_3: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    getAll_2: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["PsychotraumatologyTestDto"][];
                };
            };
        };
    };
    create_2: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["PsychotraumatologyTestDto"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["PsychotraumatologyTestDto"];
                };
            };
        };
    };
    getTestsByClient: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                clientUuid: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["PsychotraumatologyTestDto"][];
                };
            };
        };
    };
    getAllPaged_2: {
        parameters: {
            query: {
                pageable: components["schemas"]["Pageable"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["PagePsychotraumatologyTestDto"];
                };
            };
        };
    };
    getById_2: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["PsychotraumatologyTestDto"];
                };
            };
        };
    };
    update_2: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["PsychotraumatologyTestDto"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["PsychotraumatologyTestDto"];
                };
            };
        };
    };
    delete_2: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    savePublicClientProfile: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ClientProfileDto"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ClientProfileDto"];
                };
            };
        };
    };
    healthCheck: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["HealthStatusDto"];
                };
            };
        };
    };
    getSecureData: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["SecureDataDto"];
                };
            };
        };
    };
    getUserProfile: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["UserProfileDto"];
                };
            };
        };
    };
    getAll_1: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["UserDto"][];
                };
            };
        };
    };
    create_1: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UserDto"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["UserDto"];
                };
            };
        };
    };
    getAllPaged: {
        parameters: {
            query: {
                pageable: components["schemas"]["Pageable"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["PageUserDto"];
                };
            };
        };
    };
    getById_1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["UserDto"];
                };
            };
        };
    };
    update_1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UserDto"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["UserDto"];
                };
            };
        };
    };
    delete_1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
}
