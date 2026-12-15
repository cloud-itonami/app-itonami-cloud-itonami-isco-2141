import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-2141 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objProcessDesignRecord = defineObject({
  apiName: "ProcessDesignRecord",
  displayName: "Process Design Record",
  pluralDisplayName: "Process Design Records",
  description: "A cognitive design artifact capturing the engineering analysis for a manufacturing process step.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    designId: str(),
    processName: str(),
    designPhase: str(),
    stackUpLimit: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objToleranceBand = defineObject({
  apiName: "ToleranceBand",
  displayName: "Tolerance Band",
  pluralDisplayName: "Tolerance Bands",
  description: "Registered tolerance band defining lower and upper specification limits for a process measurement.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bandId: str(),
    lowerSpecLimit: dbl(),
    upperSpecLimit: dbl(),
    toleranceClass: str(),
    isRegistered: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMeasurementProbe = defineObject({
  apiName: "MeasurementProbe",
  displayName: "Measurement Probe",
  pluralDisplayName: "Measurement Probes",
  description: "A physical measurement event or probe reading taken against a tolerance band.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    probeId: str(),
    measuredValue: dbl(),
    probeTimestamp: ts(),
    isWithinBand: bool(),
    probeSource: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceDecision = defineObject({
  apiName: "GovernanceDecision",
  displayName: "Governance Decision",
  pluralDisplayName: "Governance Decisions",
  description: "A governance decision record produced by the langgraph StateGraph pipeline (intake → advise → govern → decide → commit/hold).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionId: str(),
    decisionOutcome: str(),
    requiresApproval: bool(),
    decisionTimestamp: ts(),
    governorNodeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRoboticExecutionGate = defineObject({
  apiName: "RoboticExecutionGate",
  displayName: "Robotic Execution Gate",
  pluralDisplayName: "Robotic Execution Gates",
  description: "A gate controlling whether physical execution by robotics is permitted for a given process step.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gateId: str(),
    isRoboticsEnabled: bool(),
    gateTimestamp: ts(),
    safetyInvariantId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable audit trail entry recording a governance or measurement event.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ledgerEntryId: str(),
    eventType: str(),
    eventTimestamp: ts(),
    actorIdentity: str(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProcessDesignHasToleranceBand = defineLink({
  apiName: "processDesignHasToleranceBand",
  one: {
    object: objProcessDesignRecord,
    metadata: {
      apiName: "toleranceBands",
      displayName: "toleranceBands",
      pluralDisplayName: "toleranceBands",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objToleranceBand,
    metadata: {
      apiName: "processDesign",
      displayName: "processDesign",
      pluralDisplayName: "processDesign",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToleranceBandHasMeasurementProbe = defineLink({
  apiName: "toleranceBandHasMeasurementProbe",
  one: {
    object: objToleranceBand,
    metadata: {
      apiName: "measurementProbes",
      displayName: "measurementProbes",
      pluralDisplayName: "measurementProbes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMeasurementProbe,
    metadata: {
      apiName: "toleranceBand",
      displayName: "toleranceBand",
      pluralDisplayName: "toleranceBand",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProcessDesignTriggersGovernanceDecision = defineLink({
  apiName: "processDesignTriggersGovernanceDecision",
  one: {
    object: objProcessDesignRecord,
    metadata: {
      apiName: "governanceDecisions",
      displayName: "governanceDecisions",
      pluralDisplayName: "governanceDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "processDesign",
      displayName: "processDesign",
      pluralDisplayName: "processDesign",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernanceDecisionControlsRoboticGate = defineLink({
  apiName: "governanceDecisionControlsRoboticGate",
  one: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "roboticGates",
      displayName: "roboticGates",
      pluralDisplayName: "roboticGates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRoboticExecutionGate,
    metadata: {
      apiName: "governanceDecision",
      displayName: "governanceDecision",
      pluralDisplayName: "governanceDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditLedgerRecordsEvent = defineLink({
  apiName: "auditLedgerRecordsEvent",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "recordedDecisions",
      displayName: "recordedDecisions",
      pluralDisplayName: "recordedDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "auditLedgerEntry",
      displayName: "auditLedgerEntry",
      pluralDisplayName: "auditLedgerEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterToleranceBand = defineCreateObjectAction({
  objectType: objToleranceBand,
  apiName: "register-tolerance-band",
  displayName: "Register Tolerance Band",
  description: "Registers a new tolerance band with LSL and USL for a process design.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    bandId: reqStr(),
    lowerSpecLimit: reqDbl(),
    upperSpecLimit: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitMeasurementProbe = defineCreateObjectAction({
  objectType: objMeasurementProbe,
  apiName: "submit-measurement-probe",
  displayName: "Submit Measurement Probe",
  description: "Submits a measurement probe reading and evaluates tolerance containment (LSL ≤ measured ≤ USL).",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    probeId: reqStr(),
    measuredValue: reqDbl(),
    probeTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenderGovernanceDecision = defineCreateObjectAction({
  objectType: objGovernanceDecision,
  apiName: "render-governance-decision",
  displayName: "Render Governance Decision",
  description: "Executes the langgraph StateGraph pipeline to produce a commit or hold decision.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionId: reqStr(),
    decisionOutcome: reqStr(),
    requiresApproval: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionToggleRoboticExecutionGate = defineCreateObjectAction({
  objectType: objRoboticExecutionGate,
  apiName: "toggle-robotic-execution-gate",
  displayName: "Toggle Robotic Execution Gate",
  description: "Enables or disables robotic execution for a process step based on governance outcome.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gateId: reqStr(),
    isRoboticsEnabled: reqBool(),
    gateTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Appends an immutable audit trail entry recording a governance or measurement event.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ledgerEntryId: reqStr(),
    eventType: reqStr(),
    eventTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
