import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerToleranceBand {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bandId: {
      displayName: 'BandId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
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
    isRegistered: {
      displayName: 'IsRegistered';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lowerSpecLimit: {
      displayName: 'LowerSpecLimit';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    toleranceClass: {
      displayName: 'ToleranceClass';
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
    upperSpecLimit: {
      displayName: 'UpperSpecLimit';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Registers a new tolerance band with LSL and USL for a process design.
   */
  export interface Params {
    readonly bandId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRegistered?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lowerSpecLimit: ActionParam.PrimitiveType<'double'>;

    readonly toleranceClass?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly upperSpecLimit: ActionParam.PrimitiveType<'double'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new tolerance band with LSL and USL for a process design.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerToleranceBand.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerToleranceBand.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new tolerance band with LSL and USL for a process design.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} bandId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRegistered]
 * @param {ActionParam.PrimitiveType<"double">} lowerSpecLimit
 * @param {ActionParam.PrimitiveType<"string">} [toleranceClass]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"double">} upperSpecLimit
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerToleranceBand extends ActionDefinition<registerToleranceBand.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerToleranceBand';
    description: 'Registers a new tolerance band with LSL and USL for a process design.';
    displayName: 'Register Tolerance Band';
    modifiedEntities: {
      ToleranceBand: {
        created: true;
        modified: false;
      };
    };
    parameters: registerToleranceBand.ParamsDefinition;
    rid: 'ri.action.register-tolerance-band';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-tolerance-band';

    signatures: registerToleranceBand.Signatures;
  };
  apiName: 'registerToleranceBand';
  type: 'action';
  unsanitizedApiName: 'register-tolerance-band';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerToleranceBand: registerToleranceBand = {
  apiName: 'registerToleranceBand',
  type: 'action',
  unsanitizedApiName: 'register-tolerance-band',
  osdkMetadata: $osdkMetadata,
};
