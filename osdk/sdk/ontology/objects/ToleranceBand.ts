import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ProcessDesignRecord } from './ProcessDesignRecord.js';
import type { MeasurementProbe } from './MeasurementProbe.js';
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

export namespace ToleranceBand {
  export type PropertyKeys =
    | 'bandId'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isRegistered'
    | 'lowerSpecLimit'
    | 'toleranceClass'
    | 'updatedAt'
    | 'upperSpecLimit'
    | 'validationDigest';

  export interface Links {
    readonly measurementProbes: MeasurementProbe.ObjectSet;
    readonly processDesign: $SingleLinkAccessor<ProcessDesignRecord>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BandId'
     */
    readonly bandId: $PropType['string'] | undefined;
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
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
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
     *   display name: 'IsRegistered'
     */
    readonly isRegistered: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LowerSpecLimit'
     */
    readonly lowerSpecLimit: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ToleranceClass'
     */
    readonly toleranceClass: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpperSpecLimit'
     */
    readonly upperSpecLimit: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ToleranceBand, ToleranceBand.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ToleranceBand.Props = keyof ToleranceBand.Props,
  > = $Osdk.Instance<ToleranceBand, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ToleranceBand.Props = keyof ToleranceBand.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ToleranceBand extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ToleranceBand';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ToleranceBand.ObjectSet;
    props: ToleranceBand.Props;
    linksType: ToleranceBand.Links;
    strictProps: ToleranceBand.StrictProps;
    requiredProps: 'entityId';
    apiName: 'ToleranceBand';
    description: 'Registered tolerance band defining lower and upper specification limits for a process measurement.';
    displayName: 'Tolerance Band';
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
      measurementProbes: $ObjectMetadata.Link<MeasurementProbe, true>;
      processDesign: $ObjectMetadata.Link<ProcessDesignRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BandId'
       */
      bandId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'IsRegistered'
       */
      isRegistered: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LowerSpecLimit'
       */
      lowerSpecLimit: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ToleranceClass'
       */
      toleranceClass: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpperSpecLimit'
       */
      upperSpecLimit: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ToleranceBand';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const ToleranceBand = {
  type: 'object',
  apiName: 'ToleranceBand',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ToleranceBand',
  },
} satisfies ToleranceBand & { internalDoNotUseMetadata: { rid: string } } as ToleranceBand;
