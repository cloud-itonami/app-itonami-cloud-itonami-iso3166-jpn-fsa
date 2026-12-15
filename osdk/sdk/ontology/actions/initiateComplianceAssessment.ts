import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateComplianceAssessment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assessmentDate: {
      displayName: 'AssessmentDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    assessmentId: {
      displayName: 'AssessmentId';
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
    findingsCount: {
      displayName: 'FindingsCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isRemediationRequired: {
      displayName: 'IsRemediationRequired';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    overallScore: {
      displayName: 'OverallScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Creates a new compliance assessment record for a payment service operator against their applicable regulatory obligations.
   */
  export interface Params {
    readonly assessmentDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly assessmentId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly findingsCount: ActionParam.PrimitiveType<'integer'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRemediationRequired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly overallScore: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new compliance assessment record for a payment service operator against their applicable regulatory obligations.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateComplianceAssessment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateComplianceAssessment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new compliance assessment record for a payment service operator against their applicable regulatory obligations.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [assessmentDate]
 * @param {ActionParam.PrimitiveType<"string">} assessmentId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} findingsCount
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRemediationRequired]
 * @param {ActionParam.PrimitiveType<"double">} overallScore
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateComplianceAssessment extends ActionDefinition<initiateComplianceAssessment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateComplianceAssessment';
    description: 'Creates a new compliance assessment record for a payment service operator against their applicable regulatory obligations.';
    displayName: 'Initiate Compliance Assessment';
    modifiedEntities: {
      ComplianceAssessment: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateComplianceAssessment.ParamsDefinition;
    rid: 'ri.action.initiate-compliance-assessment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-compliance-assessment';

    signatures: initiateComplianceAssessment.Signatures;
  };
  apiName: 'initiateComplianceAssessment';
  type: 'action';
  unsanitizedApiName: 'initiate-compliance-assessment';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateComplianceAssessment: initiateComplianceAssessment = {
  apiName: 'initiateComplianceAssessment',
  type: 'action',
  unsanitizedApiName: 'initiate-compliance-assessment',
  osdkMetadata: $osdkMetadata,
};
