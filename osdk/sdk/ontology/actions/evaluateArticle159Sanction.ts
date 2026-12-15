import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateArticle159Sanction {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assessmentDate: {
      displayName: 'AssessmentDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    isFinalized: {
      displayName: 'IsFinalized';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    sanctionAmount: {
      displayName: 'SanctionAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    sanctionRate: {
      displayName: 'SanctionRate';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    violationType: {
      displayName: 'ViolationType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Compute a pecuniary sanction under Article 159 of the Code des Marchés Publics within the 1%-2% statutory range gate.
   */
  export interface Params {
    readonly assessmentDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFinalized?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly sanctionAmount: ActionParam.PrimitiveType<'double'>;

    readonly sanctionRate: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly violationType: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Compute a pecuniary sanction under Article 159 of the Code des Marchés Publics within the 1%-2% statutory range gate.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateArticle159Sanction.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateArticle159Sanction.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Compute a pecuniary sanction under Article 159 of the Code des Marchés Publics within the 1%-2% statutory range gate.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [assessmentDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFinalized]
 * @param {ActionParam.PrimitiveType<"double">} sanctionAmount
 * @param {ActionParam.PrimitiveType<"double">} sanctionRate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} violationType
 */
export interface evaluateArticle159Sanction extends ActionDefinition<evaluateArticle159Sanction.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateArticle159Sanction';
    description: 'Compute a pecuniary sanction under Article 159 of the Code des Marchés Publics within the 1%-2% statutory range gate.';
    displayName: 'Evaluate Article 159 Sanction';
    modifiedEntities: {
      SanctionAssessment: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateArticle159Sanction.ParamsDefinition;
    rid: 'ri.action.evaluate-article-159-sanction';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-article-159-sanction';

    signatures: evaluateArticle159Sanction.Signatures;
  };
  apiName: 'evaluateArticle159Sanction';
  type: 'action';
  unsanitizedApiName: 'evaluate-article-159-sanction';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateArticle159Sanction: evaluateArticle159Sanction = {
  apiName: 'evaluateArticle159Sanction',
  type: 'action',
  unsanitizedApiName: 'evaluate-article-159-sanction',
  osdkMetadata: $osdkMetadata,
};
