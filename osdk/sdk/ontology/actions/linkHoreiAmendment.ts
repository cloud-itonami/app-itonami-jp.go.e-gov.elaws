import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace linkHoreiAmendment {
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    extractedAt: {
      displayName: 'ExtractedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    relationConfidence: {
      displayName: 'RelationConfidence';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    relationId: {
      displayName: 'RelationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    relationType: {
      displayName: 'RelationType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceHoreiId: {
      displayName: 'SourceHoreiId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetHoreiId: {
      displayName: 'TargetHoreiId';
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
   * Create a directed amendment edge between two Horei objects, enforcing that source and target are distinct.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly extractedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly relationConfidence?: ActionParam.PrimitiveType<'double'> | null;

    readonly relationId: ActionParam.PrimitiveType<'string'>;

    readonly relationType: ActionParam.PrimitiveType<'string'>;

    readonly sourceHoreiId: ActionParam.PrimitiveType<'string'>;

    readonly targetHoreiId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a directed amendment edge between two Horei objects, enforcing that source and target are distinct.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: linkHoreiAmendment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<linkHoreiAmendment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a directed amendment edge between two Horei objects, enforcing that source and target are distinct.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [extractedAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [relationConfidence]
 * @param {ActionParam.PrimitiveType<"string">} relationId
 * @param {ActionParam.PrimitiveType<"string">} relationType
 * @param {ActionParam.PrimitiveType<"string">} sourceHoreiId
 * @param {ActionParam.PrimitiveType<"string">} targetHoreiId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface linkHoreiAmendment extends ActionDefinition<linkHoreiAmendment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'linkHoreiAmendment';
    description: 'Create a directed amendment edge between two Horei objects, enforcing that source and target are distinct.';
    displayName: 'Link Amendment Relation';
    modifiedEntities: {
      HoreiRelation: {
        created: true;
        modified: false;
      };
    };
    parameters: linkHoreiAmendment.ParamsDefinition;
    rid: 'ri.action.link-horei-amendment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'link-horei-amendment';

    signatures: linkHoreiAmendment.Signatures;
  };
  apiName: 'linkHoreiAmendment';
  type: 'action';
  unsanitizedApiName: 'link-horei-amendment';
  osdkMetadata: typeof $osdkMetadata;
}

export const linkHoreiAmendment: linkHoreiAmendment = {
  apiName: 'linkHoreiAmendment',
  type: 'action',
  unsanitizedApiName: 'link-horei-amendment',
  osdkMetadata: $osdkMetadata,
};
