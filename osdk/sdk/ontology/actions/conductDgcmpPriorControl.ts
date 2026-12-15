import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace conductDgcmpPriorControl {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    complianceScore: {
      displayName: 'ComplianceScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    observations: {
      displayName: 'Observations';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    reviewDate: {
      displayName: 'ReviewDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    reviewType: {
      displayName: 'ReviewType';
      multiplicity: false;
      nullable: false;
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
   * Initiate and record an a priori control review by the DGCMP before contract award.
   */
  export interface Params {
    readonly complianceScore: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly observations?: ActionParam.PrimitiveType<'string'> | null;

    readonly reviewDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly reviewType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiate and record an a priori control review by the DGCMP before contract award.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: conductDgcmpPriorControl.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<conductDgcmpPriorControl.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiate and record an a priori control review by the DGCMP before contract award.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} complianceScore
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"string">} [observations]
 * @param {ActionParam.PrimitiveType<"timestamp">} reviewDate
 * @param {ActionParam.PrimitiveType<"string">} reviewType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface conductDgcmpPriorControl extends ActionDefinition<conductDgcmpPriorControl.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'conductDgcmpPriorControl';
    description: 'Initiate and record an a priori control review by the DGCMP before contract award.';
    displayName: 'Conduct DGCMP A Priori Control';
    modifiedEntities: {
      DgcmpControl: {
        created: true;
        modified: false;
      };
    };
    parameters: conductDgcmpPriorControl.ParamsDefinition;
    rid: 'ri.action.conduct-dgcmp-prior-control';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'conduct-dgcmp-prior-control';

    signatures: conductDgcmpPriorControl.Signatures;
  };
  apiName: 'conductDgcmpPriorControl';
  type: 'action';
  unsanitizedApiName: 'conduct-dgcmp-prior-control';
  osdkMetadata: typeof $osdkMetadata;
}

export const conductDgcmpPriorControl: conductDgcmpPriorControl = {
  apiName: 'conductDgcmpPriorControl',
  type: 'action',
  unsanitizedApiName: 'conduct-dgcmp-prior-control',
  osdkMetadata: $osdkMetadata,
};
