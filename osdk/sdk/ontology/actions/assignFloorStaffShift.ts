import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assignFloorStaffShift {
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
    isConfirmed: {
      displayName: 'IsConfirmed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    shiftEndTimestamp: {
      displayName: 'ShiftEndTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    shiftStartTimestamp: {
      displayName: 'ShiftStartTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    staffId: {
      displayName: 'StaffId';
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
   * Schedule a shift for a floor staff member within a defined time block.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isConfirmed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly shiftEndTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly shiftStartTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly staffId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Schedule a shift for a floor staff member within a defined time block.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assignFloorStaffShift.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assignFloorStaffShift.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Schedule a shift for a floor staff member within a defined time block.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isConfirmed]
 * @param {ActionParam.PrimitiveType<"timestamp">} shiftEndTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} shiftStartTimestamp
 * @param {ActionParam.PrimitiveType<"string">} staffId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assignFloorStaffShift extends ActionDefinition<assignFloorStaffShift.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assignFloorStaffShift';
    description: 'Schedule a shift for a floor staff member within a defined time block.';
    displayName: 'Assign Floor Staff Shift';
    modifiedEntities: {
      StoreShiftSchedule: {
        created: true;
        modified: false;
      };
    };
    parameters: assignFloorStaffShift.ParamsDefinition;
    rid: 'ri.action.assign-floor-staff-shift';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assign-floor-staff-shift';

    signatures: assignFloorStaffShift.Signatures;
  };
  apiName: 'assignFloorStaffShift';
  type: 'action';
  unsanitizedApiName: 'assign-floor-staff-shift';
  osdkMetadata: typeof $osdkMetadata;
}

export const assignFloorStaffShift: assignFloorStaffShift = {
  apiName: 'assignFloorStaffShift',
  type: 'action',
  unsanitizedApiName: 'assign-floor-staff-shift',
  osdkMetadata: $osdkMetadata,
};
