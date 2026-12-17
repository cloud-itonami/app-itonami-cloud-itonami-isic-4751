import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objFabricInventoryItem = defineObject({
  apiName: "FabricInventoryItem",
  displayName: "Fabric Inventory Item",
  pluralDisplayName: "Fabric Inventory Items",
  description: "A bolt or roll of woven/knit fabric, thread, trim, or notion tracked in store inventory.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    materialType: str(),
    boltLengthMeters: dbl(),
    unitPricePerMeter: dbl(),
    vendorSku: str(),
    lastRestockTimestamp: ts(),
    isLowStock: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCutYardageTransaction = defineObject({
  apiName: "CutYardageTransaction",
  displayName: "Cut-Yardage Transaction",
  pluralDisplayName: "Cut-Yardage Transactions",
  description: "A single sale event where a customer purchases a measured length of fabric or notions from the counter.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    inventoryItemId: str(),
    metersCut: dbl(),
    totalAmount: dbl(),
    transactionTimestamp: ts(),
    staffId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFloorStaffMember = defineObject({
  apiName: "FloorStaffMember",
  displayName: "Floor Staff Member",
  pluralDisplayName: "Floor Staff Members",
  description: "An employee assigned to the retail floor responsible for customer service, cutting, and inventory management.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    displayName: str(),
    roleCategory: str(),
    certificationLevel: int(),
    isActive: bool(),
    hiredTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVendorSupplyOrder = defineObject({
  apiName: "VendorSupplyOrder",
  displayName: "Vendor Supply Order",
  pluralDisplayName: "Vendor Supply Orders",
  description: "A purchase order placed with a registered textile vendor for restocking fabric, notions, or trims.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    vendorName: str(),
    orderTimestamp: ts(),
    expectedDeliveryTimestamp: ts(),
    totalCost: dbl(),
    isFulfilled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQualityConcernFlag = defineObject({
  apiName: "QualityConcernFlag",
  displayName: "Quality Concern Flag",
  pluralDisplayName: "Quality Concern Flags",
  description: "A flagged issue regarding fabric defects, mislabeling, or damaged goods requiring vendor escalation or customer notification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    inventoryItemId: str(),
    concernType: str(),
    severityLevel: int(),
    flaggedTimestamp: ts(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStoreShiftSchedule = defineObject({
  apiName: "StoreShiftSchedule",
  displayName: "Store Shift Schedule",
  pluralDisplayName: "Store Shift Schedules",
  description: "A scheduled shift assignment linking a floor staff member to a time block for coverage planning.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    staffId: str(),
    shiftStartTimestamp: ts(),
    shiftEndTimestamp: ts(),
    isConfirmed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkInventoryItemHasTransaction = defineLink({
  apiName: "inventoryItemHasTransaction",
  one: {
    object: objFabricInventoryItem,
    metadata: {
      apiName: "transactions",
      displayName: "transactions",
      pluralDisplayName: "transactions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCutYardageTransaction,
    metadata: {
      apiName: "inventoryItem",
      displayName: "inventoryItem",
      pluralDisplayName: "inventoryItem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTransactionProcessedByStaff = defineLink({
  apiName: "transactionProcessedByStaff",
  one: {
    object: objCutYardageTransaction,
    metadata: {
      apiName: "processedTransactions",
      displayName: "processedTransactions",
      pluralDisplayName: "processedTransactions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFloorStaffMember,
    metadata: {
      apiName: "transaction",
      displayName: "transaction",
      pluralDisplayName: "transaction",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVendorOrderCoversInventoryItem = defineLink({
  apiName: "vendorOrderCoversInventoryItem",
  one: {
    object: objVendorSupplyOrder,
    metadata: {
      apiName: "coveredItems",
      displayName: "coveredItems",
      pluralDisplayName: "coveredItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFabricInventoryItem,
    metadata: {
      apiName: "vendorOrder",
      displayName: "vendorOrder",
      pluralDisplayName: "vendorOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkInventoryItemHasQualityFlag = defineLink({
  apiName: "inventoryItemHasQualityFlag",
  one: {
    object: objFabricInventoryItem,
    metadata: {
      apiName: "qualityFlags",
      displayName: "qualityFlags",
      pluralDisplayName: "qualityFlags",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objQualityConcernFlag,
    metadata: {
      apiName: "inventoryItem",
      displayName: "inventoryItem",
      pluralDisplayName: "inventoryItem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStaffAssignedToShift = defineLink({
  apiName: "staffAssignedToShift",
  one: {
    object: objFloorStaffMember,
    metadata: {
      apiName: "shifts",
      displayName: "shifts",
      pluralDisplayName: "shifts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStoreShiftSchedule,
    metadata: {
      apiName: "staff",
      displayName: "staff",
      pluralDisplayName: "staff",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRecordCutYardageSale = defineCreateObjectAction({
  objectType: objCutYardageTransaction,
  apiName: "record-cut-yardage-sale",
  displayName: "Record Cut-Yardage Sale",
  description: "Log a new cut-yardage transaction against an inventory item, deducting meters and updating stock levels.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    inventoryItemId: reqStr(),
    metersCut: reqDbl(),
    totalAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagQualityConcern = defineCreateObjectAction({
  objectType: objQualityConcernFlag,
  apiName: "flag-quality-concern",
  displayName: "Flag Quality Concern",
  description: "Raise a quality concern flag on an inventory item with severity classification and optional vendor escalation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    inventoryItemId: reqStr(),
    concernType: reqStr(),
    severityLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPlaceVendorSupplyOrder = defineCreateObjectAction({
  objectType: objVendorSupplyOrder,
  apiName: "place-vendor-supply-order",
  displayName: "Place Vendor Supply Order",
  description: "Create a new supply order to a registered vendor for restocking fabric or notions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    vendorName: reqStr(),
    orderTimestamp: reqTs(),
    expectedDeliveryTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignFloorStaffShift = defineCreateObjectAction({
  objectType: objStoreShiftSchedule,
  apiName: "assign-floor-staff-shift",
  displayName: "Assign Floor Staff Shift",
  description: "Schedule a shift for a floor staff member within a defined time block.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    staffId: reqStr(),
    shiftStartTimestamp: reqTs(),
    shiftEndTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveQualityConcern = defineCreateObjectAction({
  objectType: objQualityConcernFlag,
  apiName: "resolve-quality-concern",
  displayName: "Resolve Quality Concern",
  description: "Mark a quality concern flag as resolved after remediation or vendor response.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    inventoryItemId: reqStr(),
    concernType: reqStr(),
    severityLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
