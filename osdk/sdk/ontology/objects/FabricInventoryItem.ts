import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CutYardageTransaction } from './CutYardageTransaction.js';
import type { VendorSupplyOrder } from './VendorSupplyOrder.js';
import type { QualityConcernFlag } from './QualityConcernFlag.js';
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

export namespace FabricInventoryItem {
  export type PropertyKeys =
    | 'boltLengthMeters'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isLowStock'
    | 'lastRestockTimestamp'
    | 'materialType'
    | 'unitPricePerMeter'
    | 'updatedAt'
    | 'validationDigest'
    | 'vendorSku';

  export interface Links {
    readonly qualityFlags: QualityConcernFlag.ObjectSet;
    readonly transactions: CutYardageTransaction.ObjectSet;
    readonly vendorOrder: $SingleLinkAccessor<VendorSupplyOrder>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BoltLengthMeters'
     */
    readonly boltLengthMeters: $PropType['double'] | undefined;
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
     *   display name: 'IsLowStock'
     */
    readonly isLowStock: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastRestockTimestamp'
     */
    readonly lastRestockTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaterialType'
     */
    readonly materialType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UnitPricePerMeter'
     */
    readonly unitPricePerMeter: $PropType['double'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'VendorSku'
     */
    readonly vendorSku: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<FabricInventoryItem, FabricInventoryItem.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FabricInventoryItem.Props = keyof FabricInventoryItem.Props,
  > = $Osdk.Instance<FabricInventoryItem, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FabricInventoryItem.Props = keyof FabricInventoryItem.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FabricInventoryItem extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FabricInventoryItem';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FabricInventoryItem.ObjectSet;
    props: FabricInventoryItem.Props;
    linksType: FabricInventoryItem.Links;
    strictProps: FabricInventoryItem.StrictProps;
    requiredProps: 'entityId';
    apiName: 'FabricInventoryItem';
    description: 'A bolt or roll of woven/knit fabric, thread, trim, or notion tracked in store inventory.';
    displayName: 'Fabric Inventory Item';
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
      qualityFlags: $ObjectMetadata.Link<QualityConcernFlag, true>;
      transactions: $ObjectMetadata.Link<CutYardageTransaction, true>;
      vendorOrder: $ObjectMetadata.Link<VendorSupplyOrder, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BoltLengthMeters'
       */
      boltLengthMeters: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'IsLowStock'
       */
      isLowStock: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastRestockTimestamp'
       */
      lastRestockTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaterialType'
       */
      materialType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UnitPricePerMeter'
       */
      unitPricePerMeter: $PropertyDef<'double', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'VendorSku'
       */
      vendorSku: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.FabricInventoryItem';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const FabricInventoryItem = {
  type: 'object',
  apiName: 'FabricInventoryItem',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FabricInventoryItem',
  },
} satisfies FabricInventoryItem & { internalDoNotUseMetadata: { rid: string } } as FabricInventoryItem;
