export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-2141" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-214-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.industrialproductionengineeringisco2141" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco2141" as const;
export const ONTOLOGY_DISPLAY_NAME = "Industrial Production Engineering Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 code 2141 Industrial and Production Engineers covering process design, tolerance governance, and robotic execution oversight." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/industrial-production-engineering-isco-2141-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProcessDesignRecord": "entityId",
  "ToleranceBand": "entityId",
  "MeasurementProbe": "entityId",
  "GovernanceDecision": "entityId",
  "RoboticExecutionGate": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-tolerance-band": {
    "objectType": "ToleranceBand",
    "primaryKey": "entityId"
  },
  "submit-measurement-probe": {
    "objectType": "MeasurementProbe",
    "primaryKey": "entityId"
  },
  "render-governance-decision": {
    "objectType": "GovernanceDecision",
    "primaryKey": "entityId"
  },
  "toggle-robotic-execution-gate": {
    "objectType": "RoboticExecutionGate",
    "primaryKey": "entityId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
