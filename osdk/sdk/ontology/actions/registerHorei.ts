import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerHorei {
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
    enforcementDate: {
      displayName: 'EnforcementDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    horeiId: {
      displayName: 'HoreiId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    horeiNumber: {
      displayName: 'HoreiNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    horeiTitle: {
      displayName: 'HoreiTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    horeiTypeCode: {
      displayName: 'HoreiTypeCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    horeiYear: {
      displayName: 'HoreiYear';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    promulgationDate: {
      displayName: 'PromulgationDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    relationId: {
      displayName: 'RelationId';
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
   * Create or upsert a Horei object from e-Gov API metadata, validating the law ID format and type code.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly enforcementDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly horeiId: ActionParam.PrimitiveType<'string'>;

    readonly horeiNumber: ActionParam.PrimitiveType<'string'>;

    readonly horeiTitle: ActionParam.PrimitiveType<'string'>;

    readonly horeiTypeCode: ActionParam.PrimitiveType<'string'>;

    readonly horeiYear?: ActionParam.PrimitiveType<'integer'> | null;

    readonly promulgationDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly relationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create or upsert a Horei object from e-Gov API metadata, validating the law ID format and type code.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerHorei.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerHorei.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create or upsert a Horei object from e-Gov API metadata, validating the law ID format and type code.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [enforcementDate]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} horeiId
 * @param {ActionParam.PrimitiveType<"string">} horeiNumber
 * @param {ActionParam.PrimitiveType<"string">} horeiTitle
 * @param {ActionParam.PrimitiveType<"string">} horeiTypeCode
 * @param {ActionParam.PrimitiveType<"integer">} [horeiYear]
 * @param {ActionParam.PrimitiveType<"timestamp">} [promulgationDate]
 * @param {ActionParam.PrimitiveType<"string">} [relationId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerHorei extends ActionDefinition<registerHorei.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerHorei';
    description: 'Create or upsert a Horei object from e-Gov API metadata, validating the law ID format and type code.';
    displayName: 'Register Law';
    modifiedEntities: {
      Horei: {
        created: true;
        modified: false;
      };
    };
    parameters: registerHorei.ParamsDefinition;
    rid: 'ri.action.register-horei';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-horei';

    signatures: registerHorei.Signatures;
  };
  apiName: 'registerHorei';
  type: 'action';
  unsanitizedApiName: 'register-horei';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerHorei: registerHorei = {
  apiName: 'registerHorei',
  type: 'action',
  unsanitizedApiName: 'register-horei',
  osdkMetadata: $osdkMetadata,
};
