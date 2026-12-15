import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { Horei } from './Horei.js';
import type { SourceCatalog } from './SourceCatalog.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace HoreiFullText {
  export type PropertyKeys =
    | 'annexBackend'
    | 'byteSize'
    | 'catalogEntryId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'fullTextId'
    | 'governanceStatus'
    | 'horeiId'
    | 'retrievedAt'
    | 'sha256Digest'
    | 'storagePath'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly horei: $SingleLinkAccessor<Horei>;
    readonly sourceCatalog: $SingleLinkAccessor<SourceCatalog>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AnnexBackend'
     */
    readonly annexBackend: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ByteSize'
     */
    readonly byteSize: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CatalogEntryId'
     */
    readonly catalogEntryId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FullTextId'
     */
    readonly fullTextId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HoreiId'
     */
    readonly horeiId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RetrievedAt'
     */
    readonly retrievedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Sha256Digest'
     */
    readonly sha256Digest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StoragePath'
     */
    readonly storagePath: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<HoreiFullText, HoreiFullText.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HoreiFullText.Props = keyof HoreiFullText.Props,
  > = $Osdk.Instance<HoreiFullText, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HoreiFullText.Props = keyof HoreiFullText.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface HoreiFullText extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'HoreiFullText';
  primaryKeyApiName: 'fullTextId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: HoreiFullText.ObjectSet;
    props: HoreiFullText.Props;
    linksType: HoreiFullText.Links;
    strictProps: HoreiFullText.StrictProps;
    requiredProps: 'fullTextId';
    apiName: 'HoreiFullText';
    description: 'The raw full-text payload of a law stored in the git-annex layer, referenced by SHA-256 digest and file path.';
    displayName: 'Horei Full-Text Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      horei: $ObjectMetadata.Link<Horei, false>;
      sourceCatalog: $ObjectMetadata.Link<SourceCatalog, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'fullTextId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AnnexBackend'
       */
      annexBackend: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ByteSize'
       */
      byteSize: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CatalogEntryId'
       */
      catalogEntryId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FullTextId'
       */
      fullTextId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HoreiId'
       */
      horeiId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RetrievedAt'
       */
      retrievedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Sha256Digest'
       */
      sha256Digest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StoragePath'
       */
      storagePath: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.HoreiFullText';
    status: 'ACTIVE';
    titleProperty: 'fullTextId';
    type: 'object';
    visibility: undefined;
  };
}

export const HoreiFullText = {
  type: 'object',
  apiName: 'HoreiFullText',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'fullTextId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.HoreiFullText',
  },
} satisfies HoreiFullText & { internalDoNotUseMetadata: { rid: string } } as HoreiFullText;
