import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyFullTextIntegrity {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    annexBackend: {
      displayName: 'AnnexBackend';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    byteSize: {
      displayName: 'ByteSize';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    catalogEntryId: {
      displayName: 'CatalogEntryId';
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    fullTextId: {
      displayName: 'FullTextId';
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
      nullable: true;
      type: 'string';
    };
    retrievedAt: {
      displayName: 'RetrievedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sha256Digest: {
      displayName: 'Sha256Digest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    storagePath: {
      displayName: 'StoragePath';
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
   * Recompute SHA-256 of the stored payload and compare against the recorded digest to detect corruption.
   */
  export interface Params {
    readonly annexBackend?: ActionParam.PrimitiveType<'string'> | null;

    readonly byteSize: ActionParam.PrimitiveType<'integer'>;

    readonly catalogEntryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fullTextId: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly horeiId?: ActionParam.PrimitiveType<'string'> | null;

    readonly retrievedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sha256Digest: ActionParam.PrimitiveType<'string'>;

    readonly storagePath: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Recompute SHA-256 of the stored payload and compare against the recorded digest to detect corruption.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyFullTextIntegrity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyFullTextIntegrity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Recompute SHA-256 of the stored payload and compare against the recorded digest to detect corruption.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [annexBackend]
 * @param {ActionParam.PrimitiveType<"integer">} byteSize
 * @param {ActionParam.PrimitiveType<"string">} [catalogEntryId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} fullTextId
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [horeiId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [retrievedAt]
 * @param {ActionParam.PrimitiveType<"string">} sha256Digest
 * @param {ActionParam.PrimitiveType<"string">} storagePath
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyFullTextIntegrity extends ActionDefinition<verifyFullTextIntegrity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyFullTextIntegrity';
    description: 'Recompute SHA-256 of the stored payload and compare against the recorded digest to detect corruption.';
    displayName: 'Verify Full-Text Integrity';
    modifiedEntities: {
      HoreiFullText: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyFullTextIntegrity.ParamsDefinition;
    rid: 'ri.action.verify-full-text-integrity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-full-text-integrity';

    signatures: verifyFullTextIntegrity.Signatures;
  };
  apiName: 'verifyFullTextIntegrity';
  type: 'action';
  unsanitizedApiName: 'verify-full-text-integrity';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyFullTextIntegrity: verifyFullTextIntegrity = {
  apiName: 'verifyFullTextIntegrity',
  type: 'action',
  unsanitizedApiName: 'verify-full-text-integrity',
  osdkMetadata: $osdkMetadata,
};
