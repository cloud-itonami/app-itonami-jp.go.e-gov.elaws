import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { HoreiFullText } from './HoreiFullText.js';
import type { HoreiIndexEntry } from './HoreiIndexEntry.js';
import type { HoreiRelation } from './HoreiRelation.js';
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

export namespace Horei {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'enforcementDate'
    | 'executionMode'
    | 'governanceStatus'
    | 'horeiId'
    | 'horeiNumber'
    | 'horeiTitle'
    | 'horeiTypeCode'
    | 'horeiYear'
    | 'promulgationDate'
    | 'relationId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly fullTextRecords: HoreiFullText.ObjectSet;
    readonly horeiRelation: $SingleLinkAccessor<HoreiRelation>;
    readonly indexEntries: HoreiIndexEntry.ObjectSet;
  }

  export interface Props {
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
     *   display name: 'EnforcementDate'
     */
    readonly enforcementDate: $PropType['timestamp'] | undefined;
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
    readonly horeiId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'HoreiNumber'
     */
    readonly horeiNumber: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HoreiTitle'
     */
    readonly horeiTitle: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HoreiTypeCode'
     */
    readonly horeiTypeCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HoreiYear'
     */
    readonly horeiYear: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PromulgationDate'
     */
    readonly promulgationDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RelationId'
     */
    readonly relationId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<Horei, Horei.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Horei.Props = keyof Horei.Props,
  > = $Osdk.Instance<Horei, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Horei.Props = keyof Horei.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface Horei extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'Horei';
  primaryKeyApiName: 'horeiId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: Horei.ObjectSet;
    props: Horei.Props;
    linksType: Horei.Links;
    strictProps: Horei.StrictProps;
    requiredProps: 'horeiId';
    apiName: 'Horei';
    description: 'A single Japanese law or regulation record as returned by the e-Gov Horei API, including constitutional provisions, statutes, cabinet orders, imperial decrees, ministry orders, and';
    displayName: 'Horei (Law/Regulation)';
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
      fullTextRecords: $ObjectMetadata.Link<HoreiFullText, true>;
      horeiRelation: $ObjectMetadata.Link<HoreiRelation, false>;
      indexEntries: $ObjectMetadata.Link<HoreiIndexEntry, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'horeiId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'EnforcementDate'
       */
      enforcementDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
      horeiId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HoreiNumber'
       */
      horeiNumber: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HoreiTitle'
       */
      horeiTitle: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HoreiTypeCode'
       */
      horeiTypeCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HoreiYear'
       */
      horeiYear: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PromulgationDate'
       */
      promulgationDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RelationId'
       */
      relationId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.Horei';
    status: 'ACTIVE';
    titleProperty: 'horeiId';
    type: 'object';
    visibility: undefined;
  };
}

export const Horei = {
  type: 'object',
  apiName: 'Horei',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'horeiId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.Horei',
  },
} satisfies Horei & { internalDoNotUseMetadata: { rid: string } } as Horei;
