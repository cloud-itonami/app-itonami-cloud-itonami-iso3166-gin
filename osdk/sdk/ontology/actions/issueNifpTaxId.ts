import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueNifpTaxId {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isCompliant: {
      displayName: 'IsCompliant';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    issueDate: {
      displayName: 'IssueDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    issuingAuthority: {
      displayName: 'IssuingAuthority';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    nifpNumber: {
      displayName: 'NifpNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    taxStatus: {
      displayName: 'TaxStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Issue or renew a NIFP (Numéro d'Identification Fiscale Permanent) through the Direction Générale des Impôts.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCompliant?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly issueDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly issuingAuthority: ActionParam.PrimitiveType<'string'>;

    readonly nifpNumber: ActionParam.PrimitiveType<'string'>;

    readonly taxStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Issue or renew a NIFP (Numéro d'Identification Fiscale Permanent) through the Direction Générale des Impôts.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueNifpTaxId.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueNifpTaxId.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Issue or renew a NIFP (Numéro d'Identification Fiscale Permanent) through the Direction Générale des Impôts.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCompliant]
 * @param {ActionParam.PrimitiveType<"timestamp">} issueDate
 * @param {ActionParam.PrimitiveType<"string">} issuingAuthority
 * @param {ActionParam.PrimitiveType<"string">} nifpNumber
 * @param {ActionParam.PrimitiveType<"string">} [taxStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface issueNifpTaxId extends ActionDefinition<issueNifpTaxId.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueNifpTaxId';
    description: "Issue or renew a NIFP (Numéro d'Identification Fiscale Permanent) through the Direction Générale des Impôts.";
    displayName: 'Issue NIFP Tax Identification';
    modifiedEntities: {
      TaxIdentification: {
        created: true;
        modified: false;
      };
    };
    parameters: issueNifpTaxId.ParamsDefinition;
    rid: 'ri.action.issue-nifp-tax-id';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-nifp-tax-id';

    signatures: issueNifpTaxId.Signatures;
  };
  apiName: 'issueNifpTaxId';
  type: 'action';
  unsanitizedApiName: 'issue-nifp-tax-id';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueNifpTaxId: issueNifpTaxId = {
  apiName: 'issueNifpTaxId',
  type: 'action',
  unsanitizedApiName: 'issue-nifp-tax-id',
  osdkMetadata: $osdkMetadata,
};
