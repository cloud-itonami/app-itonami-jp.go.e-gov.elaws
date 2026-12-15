import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { Horei } from './Horei.js';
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

export namespace HoreiIndexEntry {
  export type PropertyKeys =
    | 'catalogGapCode'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'horeiId'
    | 'horeiIdRef'
    | 'indexedTitle'
    | 'indexedTypeLabel'
    | 'indexEntryId'
    | 'isFullTextAvailable'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly horei: $SingleLinkAccessor<Horei>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CatalogGapCode'
     */
    readonly catalogGapCode: $PropType['string'] | undefined;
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
     *   display name: 'HoreiIdRef'
     */
    readonly horeiIdRef: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IndexedTitle'
     */
    readonly indexedTitle: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IndexedTypeLabel'
     */
    readonly indexedTypeLabel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IndexEntryId'
     */
    readonly indexEntryId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'IsFullTextAvailable'
     */
    readonly isFullTextAvailable: $PropType['boolean'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<HoreiIndexEntry, HoreiIndexEntry.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HoreiIndexEntry.Props = keyof HoreiIndexEntry.Props,
  > = $Osdk.Instance<HoreiIndexEntry, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HoreiIndexEntry.Props = keyof HoreiIndexEntry.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface HoreiIndexEntry extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'HoreiIndexEntry';
  primaryKeyApiName: 'indexEntryId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: HoreiIndexEntry.ObjectSet;
    props: HoreiIndexEntry.Props;
    linksType: HoreiIndexEntry.Links;
    strictProps: HoreiIndexEntry.StrictProps;
    requiredProps: 'indexEntryId';
    apiName: 'HoreiIndexEntry';
    description: 'A single-line EDN record in index/laws.edn providing queryable metadata and full-text location for one law.';
    displayName: 'Horei Index Entry';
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
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'indexEntryId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CatalogGapCode'
       */
      catalogGapCode: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'HoreiIdRef'
       */
      horeiIdRef: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IndexedTitle'
       */
      indexedTitle: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IndexedTypeLabel'
       */
      indexedTypeLabel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IndexEntryId'
       */
      indexEntryId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsFullTextAvailable'
       */
      isFullTextAvailable: $PropertyDef<'boolean', 'nullable', 'single'>;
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
    rid: 'ri.HoreiIndexEntry';
    status: 'ACTIVE';
    titleProperty: 'indexEntryId';
    type: 'object';
    visibility: undefined;
  };
}

export const HoreiIndexEntry = {
  type: 'object',
  apiName: 'HoreiIndexEntry',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'indexEntryId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.HoreiIndexEntry',
  },
} satisfies HoreiIndexEntry & { internalDoNotUseMetadata: { rid: string } } as HoreiIndexEntry;
