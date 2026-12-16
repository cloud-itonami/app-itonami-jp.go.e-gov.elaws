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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    capturedAt: {
      displayName: 'CapturedAt';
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
    isLocked: {
      displayName: 'IsLocked';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    snapshotLabel: {
      displayName: 'SnapshotLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalByteCount: {
      displayName: 'TotalByteCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    totalLawCount: {
      displayName: 'TotalLawCount';
      multiplicity: false;
      nullable: false;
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
   * Capture an immutable point-in-time snapshot of the corpus, recording total law count, byte count, and locking the snapshot.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly capturedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isLocked?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly snapshotLabel: ActionParam.PrimitiveType<'string'>;

    readonly totalByteCount: ActionParam.PrimitiveType<'integer'>;

    readonly totalLawCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Capture an immutable point-in-time snapshot of the corpus, recording total law count, byte count, and locking the snapshot.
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
 * Capture an immutable point-in-time snapshot of the corpus, recording total law count, byte count, and locking the snapshot.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [capturedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isLocked]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} snapshotLabel
 * @param {ActionParam.PrimitiveType<"integer">} totalByteCount
 * @param {ActionParam.PrimitiveType<"integer">} totalLawCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordCorpusSnapshot extends ActionDefinition<recordCorpusSnapshot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordCorpusSnapshot';
    description: 'Capture an immutable point-in-time snapshot of the corpus, recording total law count, byte count, and locking the snapshot.';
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
