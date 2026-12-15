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

export namespace HoreiRelation {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'extractedAt'
    | 'governanceStatus'
    | 'relationConfidence'
    | 'relationId'
    | 'relationType'
    | 'sourceHoreiId'
    | 'targetHoreiId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly involvedLaws: Horei.ObjectSet;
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
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExtractedAt'
     */
    readonly extractedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RelationConfidence'
     */
    readonly relationConfidence: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RelationId'
     */
    readonly relationId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RelationType'
     */
    readonly relationType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceHoreiId'
     */
    readonly sourceHoreiId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetHoreiId'
     */
    readonly targetHoreiId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<HoreiRelation, HoreiRelation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HoreiRelation.Props = keyof HoreiRelation.Props,
  > = $Osdk.Instance<HoreiRelation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HoreiRelation.Props = keyof HoreiRelation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface HoreiRelation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'HoreiRelation';
  primaryKeyApiName: 'relationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: HoreiRelation.ObjectSet;
    props: HoreiRelation.Props;
    linksType: HoreiRelation.Links;
    strictProps: HoreiRelation.StrictProps;
    requiredProps: 'relationId';
    apiName: 'HoreiRelation';
    description: 'A directed dependency edge between two laws, primarily amendment (kaitei) relationships extracted from the corpus.';
    displayName: 'Horei Relation Edge';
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
      involvedLaws: $ObjectMetadata.Link<Horei, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'relationId';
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
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExtractedAt'
       */
      extractedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RelationConfidence'
       */
      relationConfidence: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RelationId'
       */
      relationId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RelationType'
       */
      relationType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceHoreiId'
       */
      sourceHoreiId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetHoreiId'
       */
      targetHoreiId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.HoreiRelation';
    status: 'ACTIVE';
    titleProperty: 'relationId';
    type: 'object';
    visibility: undefined;
  };
}

export const HoreiRelation = {
  type: 'object',
  apiName: 'HoreiRelation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'relationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.HoreiRelation',
  },
} satisfies HoreiRelation & { internalDoNotUseMetadata: { rid: string } } as HoreiRelation;
