export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-4751" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-475-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.textileretailoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic4751" as const;
export const ONTOLOGY_DISPLAY_NAME = "Fabric & Notions Retail Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 4751 fabric/notions specialized-store operations covering inventory, cut-yardage transactions, floor-staff scheduling, vendor supply-order coordination, and quality-concern fla" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/textile-retail-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FabricInventoryItem": "entityId",
  "CutYardageTransaction": "entityId",
  "FloorStaffMember": "entityId",
  "VendorSupplyOrder": "entityId",
  "QualityConcernFlag": "entityId",
  "StoreShiftSchedule": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "record-cut-yardage-sale": {
    "objectType": "CutYardageTransaction",
    "primaryKey": "entityId"
  },
  "flag-quality-concern": {
    "objectType": "QualityConcernFlag",
    "primaryKey": "entityId"
  },
  "place-vendor-supply-order": {
    "objectType": "VendorSupplyOrder",
    "primaryKey": "entityId"
  },
  "assign-floor-staff-shift": {
    "objectType": "StoreShiftSchedule",
    "primaryKey": "entityId"
  },
  "resolve-quality-concern": {
    "objectType": "QualityConcernFlag",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
