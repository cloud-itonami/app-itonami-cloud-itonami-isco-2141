import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace toggleRoboticExecutionGate {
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
    gateId: {
      displayName: 'GateId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gateTimestamp: {
      displayName: 'GateTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isRoboticsEnabled: {
      displayName: 'IsRoboticsEnabled';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    safetyInvariantId: {
      displayName: 'SafetyInvariantId';
      multiplicity: false;
      nullable: true;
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
   * Enables or disables robotic execution for a process step based on governance outcome.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gateId: ActionParam.PrimitiveType<'string'>;

    readonly gateTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRoboticsEnabled: ActionParam.PrimitiveType<'boolean'>;

    readonly safetyInvariantId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Enables or disables robotic execution for a process step based on governance outcome.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: toggleRoboticExecutionGate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<toggleRoboticExecutionGate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Enables or disables robotic execution for a process step based on governance outcome.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} gateId
 * @param {ActionParam.PrimitiveType<"timestamp">} gateTimestamp
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isRoboticsEnabled
 * @param {ActionParam.PrimitiveType<"string">} [safetyInvariantId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface toggleRoboticExecutionGate extends ActionDefinition<toggleRoboticExecutionGate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'toggleRoboticExecutionGate';
    description: 'Enables or disables robotic execution for a process step based on governance outcome.';
    displayName: 'Toggle Robotic Execution Gate';
    modifiedEntities: {
      RoboticExecutionGate: {
        created: true;
        modified: false;
      };
    };
    parameters: toggleRoboticExecutionGate.ParamsDefinition;
    rid: 'ri.action.toggle-robotic-execution-gate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'toggle-robotic-execution-gate';

    signatures: toggleRoboticExecutionGate.Signatures;
  };
  apiName: 'toggleRoboticExecutionGate';
  type: 'action';
  unsanitizedApiName: 'toggle-robotic-execution-gate';
  osdkMetadata: typeof $osdkMetadata;
}

export const toggleRoboticExecutionGate: toggleRoboticExecutionGate = {
  apiName: 'toggleRoboticExecutionGate',
  type: 'action',
  unsanitizedApiName: 'toggle-robotic-execution-gate',
  osdkMetadata: $osdkMetadata,
};
