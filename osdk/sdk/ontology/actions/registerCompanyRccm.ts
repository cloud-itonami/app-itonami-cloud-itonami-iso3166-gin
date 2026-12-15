import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerCompanyRccm {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    capitalAmount: {
      displayName: 'CapitalAmount';
      multiplicity: false;
      nullable: true;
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    legalName: {
      displayName: 'LegalName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    rccmNumber: {
      displayName: 'RccmNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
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
   * Create or update a company registration record in the OHADA RCCM registry via the Tribunal de Commerce de Conakry.
   */
  export interface Params {
    readonly capitalAmount?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly legalName: ActionParam.PrimitiveType<'string'>;

    readonly rccmNumber: ActionParam.PrimitiveType<'string'>;

    readonly registrationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create or update a company registration record in the OHADA RCCM registry via the Tribunal de Commerce de Conakry.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerCompanyRccm.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerCompanyRccm.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create or update a company registration record in the OHADA RCCM registry via the Tribunal de Commerce de Conakry.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [capitalAmount]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} legalName
 * @param {ActionParam.PrimitiveType<"string">} rccmNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} registrationDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerCompanyRccm extends ActionDefinition<registerCompanyRccm.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerCompanyRccm';
    description: 'Create or update a company registration record in the OHADA RCCM registry via the Tribunal de Commerce de Conakry.';
    displayName: 'Register Company (RCCM)';
    modifiedEntities: {
      CompanyRegistration: {
        created: true;
        modified: false;
      };
    };
    parameters: registerCompanyRccm.ParamsDefinition;
    rid: 'ri.action.register-company-rccm';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-company-rccm';

    signatures: registerCompanyRccm.Signatures;
  };
  apiName: 'registerCompanyRccm';
  type: 'action';
  unsanitizedApiName: 'register-company-rccm';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerCompanyRccm: registerCompanyRccm = {
  apiName: 'registerCompanyRccm',
  type: 'action',
  unsanitizedApiName: 'register-company-rccm',
  osdkMetadata: $osdkMetadata,
};
