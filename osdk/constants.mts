export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-gin" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.ginmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Gin" as const;
export const ONTOLOGY_DISPLAY_NAME = "Guinea Market-Entry & Procurement Compliance" as const;
export const ONTOLOGY_SUMMARY = "Ontology for Republic of Guinea (GIN) public-sector market-entry compliance, covering OHADA company registration, tax identification, ARMP procurement oversight, and statutory sanction gating under th" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/gin-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CompanyRegistration": "entityId",
  "TaxIdentification": "entityId",
  "ProcurementProcedure": "entityId",
  "SanctionAssessment": "entityId",
  "InvestmentGuichet": "entityId",
  "DgcmpControl": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-company-rccm": {
    "objectType": "CompanyRegistration",
    "primaryKey": "entityId"
  },
  "issue-nifp-tax-id": {
    "objectType": "TaxIdentification",
    "primaryKey": "entityId"
  },
  "evaluate-article-159-sanction": {
    "objectType": "SanctionAssessment",
    "primaryKey": "entityId"
  },
  "submit-investment-apiap": {
    "objectType": "InvestmentGuichet",
    "primaryKey": "entityId"
  },
  "conduct-dgcmp-prior-control": {
    "objectType": "DgcmpControl",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
