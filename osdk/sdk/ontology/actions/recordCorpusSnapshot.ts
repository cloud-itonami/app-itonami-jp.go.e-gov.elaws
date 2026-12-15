import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordCorpusSnapshot {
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
    fullTextRetrievedCount: {
      displayName: 'FullTextRetrievedCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    snapshotId: {
      displayName: 'SnapshotId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    snapshotTimestamp: {
      displayName: 'SnapshotTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    totalFullTextBytes: {
      displayName: 'TotalFullTextBytes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    totalHoreiCount: {
      displayName: 'TotalHoreiCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    totalRelationCount: {
      displayName: 'TotalRelationCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Capture aggregate corpus statistics at a point in time for audit and drift detection.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fullTextRetrievedCount: ActionParam.PrimitiveType<'integer'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly snapshotId: ActionParam.PrimitiveType<'string'>;

    readonly snapshotTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly totalFullTextBytes: ActionParam.PrimitiveType<'integer'>;

    readonly totalHoreiCount: ActionParam.PrimitiveType<'integer'>;

    readonly totalRelationCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Capture aggregate corpus statistics at a point in time for audit and drift detection.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordCorpusSnapshot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordCorpusSnapshot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Capture aggregate corpus statistics at a point in time for audit and drift detection.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} fullTextRetrievedCount
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} snapshotId
 * @param {ActionParam.PrimitiveType<"timestamp">} [snapshotTimestamp]
 * @param {ActionParam.PrimitiveType<"integer">} totalFullTextBytes
 * @param {ActionParam.PrimitiveType<"integer">} totalHoreiCount
 * @param {ActionParam.PrimitiveType<"integer">} [totalRelationCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordCorpusSnapshot extends ActionDefinition<recordCorpusSnapshot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordCorpusSnapshot';
    description: 'Capture aggregate corpus statistics at a point in time for audit and drift detection.';
    displayName: 'Record Corpus Snapshot';
    modifiedEntities: {
      CorpusSnapshot: {
        created: true;
        modified: false;
      };
    };
    parameters: recordCorpusSnapshot.ParamsDefinition;
    rid: 'ri.action.record-corpus-snapshot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-corpus-snapshot';

    signatures: recordCorpusSnapshot.Signatures;
  };
  apiName: 'recordCorpusSnapshot';
  type: 'action';
  unsanitizedApiName: 'record-corpus-snapshot';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordCorpusSnapshot: recordCorpusSnapshot = {
  apiName: 'recordCorpusSnapshot',
  type: 'action',
  unsanitizedApiName: 'record-corpus-snapshot',
  osdkMetadata: $osdkMetadata,
};
