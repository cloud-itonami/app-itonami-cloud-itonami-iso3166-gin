import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-gin under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCompanyRegistration = defineObject({
  apiName: "CompanyRegistration",
  displayName: "OHADA Company Registration",
  pluralDisplayName: "OHADA Company Registrations",
  description: "A business entity registered with the Tribunal de Commerce de Conakry under the OHADA RCCM (Registre du Commerce et du Crédit Mobilier).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalName: str(),
    rccmNumber: str(),
    registrationDate: ts(),
    isActive: bool(),
    capitalAmount: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTaxIdentification = defineObject({
  apiName: "TaxIdentification",
  displayName: "Tax Identification Record",
  pluralDisplayName: "Tax Identification Records",
  description: "A NIFP (Numéro d'Identification Fiscale Permanent) tax registration issued by the Direction Générale des Impôts (DGI).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nifpNumber: str(),
    issuingAuthority: str(),
    issueDate: ts(),
    taxStatus: str(),
    isCompliant: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementProcedure = defineObject({
  apiName: "ProcurementProcedure",
  displayName: "Public Procurement Procedure",
  pluralDisplayName: "Public Procurement Procedures",
  description: "A public procurement procedure governed by the Code des Marchés Publics (décret 17 December 2019) and supervised by ARMP.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    procedureType: str(),
    estimatedValue: dbl(),
    publicationDate: ts(),
    status: str(),
    armpSupervised: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSanctionAssessment = defineObject({
  apiName: "SanctionAssessment",
  displayName: "ARMP Pecuniary Sanction Assessment",
  pluralDisplayName: "ARMP Pecuniary Sanction Assessments",
  description: "An assessment of pecuniary sanctions under Article 159 of the Code des Marchés Publics (1%-2% statutory range gate).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    violationType: str(),
    sanctionRate: dbl(),
    sanctionAmount: dbl(),
    assessmentDate: ts(),
    isFinalized: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInvestmentGuichet = defineObject({
  apiName: "InvestmentGuichet",
  displayName: "Investment Guichet Unique Record",
  pluralDisplayName: "Investment Guichet Unique Records",
  description: "An investment registration processed through the APIP (Agence de Promotion des Investissements Privés) guichet unique.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sectorCode: str(),
    investmentAmount: dbl(),
    submissionDate: ts(),
    approvalStatus: str(),
    incentiveEligible: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDgcmpControl = defineObject({
  apiName: "DgcmpControl",
  displayName: "DGCMP A Priori Control",
  pluralDisplayName: "DGCMP A Priori Controls",
  description: "An a priori control review conducted by the DGCMP (Direction Générale du Contrôle des Marchés Publics) before contract award.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reviewType: str(),
    reviewDate: ts(),
    complianceScore: dbl(),
    isApproved: bool(),
    observations: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCompanyTaxRegistration = defineLink({
  apiName: "companyTaxRegistration",
  one: {
    object: objCompanyRegistration,
    metadata: {
      apiName: "taxRecords",
      displayName: "taxRecords",
      pluralDisplayName: "taxRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTaxIdentification,
    metadata: {
      apiName: "registeredCompany",
      displayName: "registeredCompany",
      pluralDisplayName: "registeredCompany",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProcurementSanctionAssessment = defineLink({
  apiName: "procurementSanctionAssessment",
  one: {
    object: objProcurementProcedure,
    metadata: {
      apiName: "sanctionAssessments",
      displayName: "sanctionAssessments",
      pluralDisplayName: "sanctionAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSanctionAssessment,
    metadata: {
      apiName: "sourceProcedure",
      displayName: "sourceProcedure",
      pluralDisplayName: "sourceProcedure",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProcurementDgcmpControl = defineLink({
  apiName: "procurementDgcmpControl",
  one: {
    object: objProcurementProcedure,
    metadata: {
      apiName: "controlReviews",
      displayName: "controlReviews",
      pluralDisplayName: "controlReviews",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDgcmpControl,
    metadata: {
      apiName: "reviewedProcedure",
      displayName: "reviewedProcedure",
      pluralDisplayName: "reviewedProcedure",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCompanyInvestmentGuichet = defineLink({
  apiName: "companyInvestmentGuichet",
  one: {
    object: objCompanyRegistration,
    metadata: {
      apiName: "investmentRecords",
      displayName: "investmentRecords",
      pluralDisplayName: "investmentRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInvestmentGuichet,
    metadata: {
      apiName: "investingCompany",
      displayName: "investingCompany",
      pluralDisplayName: "investingCompany",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkInvestmentProcurementEligibility = defineLink({
  apiName: "investmentProcurementEligibility",
  one: {
    object: objInvestmentGuichet,
    metadata: {
      apiName: "eligibleProcedures",
      displayName: "eligibleProcedures",
      pluralDisplayName: "eligibleProcedures",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementProcedure,
    metadata: {
      apiName: "qualifyingInvestment",
      displayName: "qualifyingInvestment",
      pluralDisplayName: "qualifyingInvestment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterCompanyRccm = defineCreateObjectAction({
  objectType: objCompanyRegistration,
  apiName: "register-company-rccm",
  displayName: "Register Company (RCCM)",
  description: "Create or update a company registration record in the OHADA RCCM registry via the Tribunal de Commerce de Conakry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    legalName: reqStr(),
    rccmNumber: reqStr(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueNifpTaxId = defineCreateObjectAction({
  objectType: objTaxIdentification,
  apiName: "issue-nifp-tax-id",
  displayName: "Issue NIFP Tax Identification",
  description: "Issue or renew a NIFP (Numéro d'Identification Fiscale Permanent) through the Direction Générale des Impôts.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    nifpNumber: reqStr(),
    issuingAuthority: reqStr(),
    issueDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateArticle159Sanction = defineCreateObjectAction({
  objectType: objSanctionAssessment,
  apiName: "evaluate-article-159-sanction",
  displayName: "Evaluate Article 159 Sanction",
  description: "Compute a pecuniary sanction under Article 159 of the Code des Marchés Publics within the 1%-2% statutory range gate.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    violationType: reqStr(),
    sanctionRate: reqDbl(),
    sanctionAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitInvestmentApiap = defineCreateObjectAction({
  objectType: objInvestmentGuichet,
  apiName: "submit-investment-apiap",
  displayName: "Submit Investment to APIP",
  description: "Submit an investment registration through the APIP guichet unique for processing and incentive eligibility review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sectorCode: reqStr(),
    investmentAmount: reqDbl(),
    submissionDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConductDgcmpPriorControl = defineCreateObjectAction({
  objectType: objDgcmpControl,
  apiName: "conduct-dgcmp-prior-control",
  displayName: "Conduct DGCMP A Priori Control",
  description: "Initiate and record an a priori control review by the DGCMP before contract award.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reviewType: reqStr(),
    reviewDate: reqTs(),
    complianceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
