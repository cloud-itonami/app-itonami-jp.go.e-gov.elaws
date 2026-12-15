import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace markHoreiRepealed {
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
   * Set the isRepealed flag to true and record the repeal date when upstream status changes.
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
     * Set the isRepealed flag to true and record the repeal date when upstream status changes.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: markHoreiRepealed.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<markHoreiRepealed.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Set the isRepealed flag to true and record the repeal date when upstream status changes.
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
export interface markHoreiRepealed extends ActionDefinition<markHoreiRepealed.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'markHoreiRepealed';
    description: 'Set the isRepealed flag to true and record the repeal date when upstream status changes.';
    displayName: 'Mark Law as Repealed';
    modifiedEntities: {
      Horei: {
        created: true;
        modified: false;
      };
    };
    parameters: markHoreiRepealed.ParamsDefinition;
    rid: 'ri.action.mark-horei-repealed';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'mark-horei-repealed';

    signatures: markHoreiRepealed.Signatures;
  };
  apiName: 'markHoreiRepealed';
  type: 'action';
  unsanitizedApiName: 'mark-horei-repealed';
  osdkMetadata: typeof $osdkMetadata;
}

export const markHoreiRepealed: markHoreiRepealed = {
  apiName: 'markHoreiRepealed',
  type: 'action',
  unsanitizedApiName: 'mark-horei-repealed',
  osdkMetadata: $osdkMetadata,
};
