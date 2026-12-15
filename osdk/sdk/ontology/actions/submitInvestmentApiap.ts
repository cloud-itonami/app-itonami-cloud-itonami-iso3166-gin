import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitInvestmentApiap {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    approvalStatus: {
      displayName: 'ApprovalStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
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
    incentiveEligible: {
      displayName: 'IncentiveEligible';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    investmentAmount: {
      displayName: 'InvestmentAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    sectorCode: {
      displayName: 'SectorCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    submissionDate: {
      displayName: 'SubmissionDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Submit an investment registration through the APIP guichet unique for processing and incentive eligibility review.
   */
  export interface Params {
    readonly approvalStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly incentiveEligible?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly investmentAmount: ActionParam.PrimitiveType<'double'>;

    readonly sectorCode: ActionParam.PrimitiveType<'string'>;

    readonly submissionDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submit an investment registration through the APIP guichet unique for processing and incentive eligibility review.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitInvestmentApiap.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitInvestmentApiap.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submit an investment registration through the APIP guichet unique for processing and incentive eligibility review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [approvalStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [incentiveEligible]
 * @param {ActionParam.PrimitiveType<"double">} investmentAmount
 * @param {ActionParam.PrimitiveType<"string">} sectorCode
 * @param {ActionParam.PrimitiveType<"timestamp">} submissionDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitInvestmentApiap extends ActionDefinition<submitInvestmentApiap.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitInvestmentApiap';
    description: 'Submit an investment registration through the APIP guichet unique for processing and incentive eligibility review.';
    displayName: 'Submit Investment to APIP';
    modifiedEntities: {
      InvestmentGuichet: {
        created: true;
        modified: false;
      };
    };
    parameters: submitInvestmentApiap.ParamsDefinition;
    rid: 'ri.action.submit-investment-apiap';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-investment-apiap';

    signatures: submitInvestmentApiap.Signatures;
  };
  apiName: 'submitInvestmentApiap';
  type: 'action';
  unsanitizedApiName: 'submit-investment-apiap';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitInvestmentApiap: submitInvestmentApiap = {
  apiName: 'submitInvestmentApiap',
  type: 'action',
  unsanitizedApiName: 'submit-investment-apiap',
  osdkMetadata: $osdkMetadata,
};
