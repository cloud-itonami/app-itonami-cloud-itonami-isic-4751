import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordCutYardageSale {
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
    inventoryItemId: {
      displayName: 'InventoryItemId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    metersCut: {
      displayName: 'MetersCut';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    staffId: {
      displayName: 'StaffId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    totalAmount: {
      displayName: 'TotalAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    transactionTimestamp: {
      displayName: 'TransactionTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Log a new cut-yardage transaction against an inventory item, deducting meters and updating stock levels.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly inventoryItemId: ActionParam.PrimitiveType<'string'>;

    readonly metersCut: ActionParam.PrimitiveType<'double'>;

    readonly staffId?: ActionParam.PrimitiveType<'string'> | null;

    readonly totalAmount: ActionParam.PrimitiveType<'double'>;

    readonly transactionTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log a new cut-yardage transaction against an inventory item, deducting meters and updating stock levels.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordCutYardageSale.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordCutYardageSale.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log a new cut-yardage transaction against an inventory item, deducting meters and updating stock levels.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} inventoryItemId
 * @param {ActionParam.PrimitiveType<"double">} metersCut
 * @param {ActionParam.PrimitiveType<"string">} [staffId]
 * @param {ActionParam.PrimitiveType<"double">} totalAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} [transactionTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordCutYardageSale extends ActionDefinition<recordCutYardageSale.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordCutYardageSale';
    description: 'Log a new cut-yardage transaction against an inventory item, deducting meters and updating stock levels.';
    displayName: 'Record Cut-Yardage Sale';
    modifiedEntities: {
      CutYardageTransaction: {
        created: true;
        modified: false;
      };
    };
    parameters: recordCutYardageSale.ParamsDefinition;
    rid: 'ri.action.record-cut-yardage-sale';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-cut-yardage-sale';

    signatures: recordCutYardageSale.Signatures;
  };
  apiName: 'recordCutYardageSale';
  type: 'action';
  unsanitizedApiName: 'record-cut-yardage-sale';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordCutYardageSale: recordCutYardageSale = {
  apiName: 'recordCutYardageSale',
  type: 'action',
  unsanitizedApiName: 'record-cut-yardage-sale',
  osdkMetadata: $osdkMetadata,
};
