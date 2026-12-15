import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FabricInventoryItem } from './FabricInventoryItem.js';
import type { FloorStaffMember } from './FloorStaffMember.js';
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

export namespace CutYardageTransaction {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'inventoryItemId'
    | 'metersCut'
    | 'staffId'
    | 'totalAmount'
    | 'transactionTimestamp'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly inventoryItem: $SingleLinkAccessor<FabricInventoryItem>;
    readonly processedTransactions: FloorStaffMember.ObjectSet;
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
     *   display name: 'InventoryItemId'
     */
    readonly inventoryItemId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MetersCut'
     */
    readonly metersCut: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StaffId'
     */
    readonly staffId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalAmount'
     */
    readonly totalAmount: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TransactionTimestamp'
     */
    readonly transactionTimestamp: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CutYardageTransaction, CutYardageTransaction.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CutYardageTransaction.Props = keyof CutYardageTransaction.Props,
  > = $Osdk.Instance<CutYardageTransaction, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CutYardageTransaction.Props = keyof CutYardageTransaction.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CutYardageTransaction extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CutYardageTransaction';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CutYardageTransaction.ObjectSet;
    props: CutYardageTransaction.Props;
    linksType: CutYardageTransaction.Links;
    strictProps: CutYardageTransaction.StrictProps;
    requiredProps: 'entityId';
    apiName: 'CutYardageTransaction';
    description: 'A single sale event where a customer purchases a measured length of fabric or notions from the counter.';
    displayName: 'Cut-Yardage Transaction';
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
      inventoryItem: $ObjectMetadata.Link<FabricInventoryItem, false>;
      processedTransactions: $ObjectMetadata.Link<FloorStaffMember, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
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
       *   display name: 'InventoryItemId'
       */
      inventoryItemId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MetersCut'
       */
      metersCut: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StaffId'
       */
      staffId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalAmount'
       */
      totalAmount: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TransactionTimestamp'
       */
      transactionTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.CutYardageTransaction';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const CutYardageTransaction = {
  type: 'object',
  apiName: 'CutYardageTransaction',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CutYardageTransaction',
  },
} satisfies CutYardageTransaction & { internalDoNotUseMetadata: { rid: string } } as CutYardageTransaction;
