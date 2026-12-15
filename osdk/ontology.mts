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
  description: "Common governed interface for cloud-itonami/app-itonami-jp.go.e-gov.elaws under ADR-2608130100 and ADR-0093.",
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

export const objHorei = defineObject({
  apiName: "Horei",
  displayName: "Horei (Law/Regulation)",
  pluralDisplayName: "Horei (Law/Regulation)s",
  description: "A single Japanese law or regulation record as returned by the e-Gov Horei API, including constitutional provisions, statutes, cabinet orders, imperial decrees, ministry orders, and",
  primaryKeyPropertyApiName: "horeiId",
  titlePropertyApiName: "horeiId",
  implementsInterfaces: interfaceMapping,
  properties: {
    horeiId: str(),
    horeiTitle: str(),
    horeiTypeCode: str(),
    horeiNumber: str(),
    horeiYear: int(),
    promulgationDate: ts(),
    enforcementDate: ts(),
    relationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHoreiFullText = defineObject({
  apiName: "HoreiFullText",
  displayName: "Horei Full-Text Record",
  pluralDisplayName: "Horei Full-Text Records",
  description: "The raw full-text payload of a law stored in the git-annex layer, referenced by SHA-256 digest and file path.",
  primaryKeyPropertyApiName: "fullTextId",
  titlePropertyApiName: "fullTextId",
  implementsInterfaces: interfaceMapping,
  properties: {
    fullTextId: str(),
    storagePath: str(),
    sha256Digest: str(),
    byteSize: int(),
    annexBackend: str(),
    retrievedAt: ts(),
    horeiId: str(),
    catalogEntryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHoreiIndexEntry = defineObject({
  apiName: "HoreiIndexEntry",
  displayName: "Horei Index Entry",
  pluralDisplayName: "Horei Index Entrys",
  description: "A single-line EDN record in index/laws.edn providing queryable metadata and full-text location for one law.",
  primaryKeyPropertyApiName: "indexEntryId",
  titlePropertyApiName: "indexEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    indexEntryId: str(),
    horeiIdRef: str(),
    indexedTitle: str(),
    indexedTypeLabel: str(),
    isFullTextAvailable: bool(),
    catalogGapCode: str(),
    horeiId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHoreiRelation = defineObject({
  apiName: "HoreiRelation",
  displayName: "Horei Relation Edge",
  pluralDisplayName: "Horei Relation Edges",
  description: "A directed dependency edge between two laws, primarily amendment (kaitei) relationships extracted from the corpus.",
  primaryKeyPropertyApiName: "relationId",
  titlePropertyApiName: "relationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    relationId: str(),
    sourceHoreiId: str(),
    targetHoreiId: str(),
    relationType: str(),
    relationConfidence: dbl(),
    extractedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSourceCatalog = defineObject({
  apiName: "SourceCatalog",
  displayName: "Source Catalog",
  pluralDisplayName: "Source Catalogs",
  description: "The custody record (raw/source-catalog.edn) tracking SHA-256 and byte counts for every file in the dataset, including known upstream gaps.",
  primaryKeyPropertyApiName: "catalogEntryId",
  titlePropertyApiName: "catalogEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    catalogEntryId: str(),
    filePath: str(),
    fileSha256: str(),
    fileBytes: int(),
    isKnownGap: bool(),
    gapRecordedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCorpusSnapshot = defineObject({
  apiName: "CorpusSnapshot",
  displayName: "Corpus Snapshot",
  pluralDisplayName: "Corpus Snapshots",
  description: "A point-in-time snapshot of the entire dataset capturing aggregate statistics and integrity state.",
  primaryKeyPropertyApiName: "snapshotId",
  titlePropertyApiName: "snapshotId",
  implementsInterfaces: interfaceMapping,
  properties: {
    snapshotId: str(),
    totalHoreiCount: int(),
    fullTextRetrievedCount: int(),
    totalFullTextBytes: int(),
    totalRelationCount: int(),
    snapshotTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHoreiHasFullText = defineLink({
  apiName: "horeiHasFullText",
  one: {
    object: objHorei,
    metadata: {
      apiName: "fullTextRecords",
      displayName: "fullTextRecords",
      pluralDisplayName: "fullTextRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHoreiFullText,
    metadata: {
      apiName: "horei",
      displayName: "horei",
      pluralDisplayName: "horei",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "horeiId",
});

export const linkHoreiHasIndexEntry = defineLink({
  apiName: "horeiHasIndexEntry",
  one: {
    object: objHorei,
    metadata: {
      apiName: "indexEntries",
      displayName: "indexEntries",
      pluralDisplayName: "indexEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHoreiIndexEntry,
    metadata: {
      apiName: "horei",
      displayName: "horei",
      pluralDisplayName: "horei",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "horeiId",
});

export const linkHoreiRelationInvolvesHorei = defineLink({
  apiName: "horeiRelationInvolvesHorei",
  one: {
    object: objHoreiRelation,
    metadata: {
      apiName: "involvedLaws",
      displayName: "involvedLaws",
      pluralDisplayName: "involvedLaws",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHorei,
    metadata: {
      apiName: "horeiRelation",
      displayName: "horeiRelation",
      pluralDisplayName: "horeiRelation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "relationId",
});

export const linkSourceCatalogCoversHoreiFullText = defineLink({
  apiName: "sourceCatalogCoversHoreiFullText",
  one: {
    object: objSourceCatalog,
    metadata: {
      apiName: "catalogedFullTexts",
      displayName: "catalogedFullTexts",
      pluralDisplayName: "catalogedFullTexts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHoreiFullText,
    metadata: {
      apiName: "sourceCatalog",
      displayName: "sourceCatalog",
      pluralDisplayName: "sourceCatalog",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "catalogEntryId",
});

export const actionRegisterHorei = defineCreateObjectAction({
  objectType: objHorei,
  apiName: "register-horei",
  displayName: "Register Law",
  description: "Create or upsert a Horei object from e-Gov API metadata, validating the law ID format and type code.",
  status: "active",
  parameterConfiguration: {
    horeiId: reqStr(),
    horeiTitle: reqStr(),
    horeiTypeCode: reqStr(),
    horeiNumber: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionMarkHoreiRepealed = defineCreateObjectAction({
  objectType: objHorei,
  apiName: "mark-horei-repealed",
  displayName: "Mark Law as Repealed",
  description: "Set the isRepealed flag to true and record the repeal date when upstream status changes.",
  status: "active",
  parameterConfiguration: {
    horeiId: reqStr(),
    horeiTitle: reqStr(),
    horeiTypeCode: reqStr(),
    horeiNumber: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLinkHoreiAmendment = defineCreateObjectAction({
  objectType: objHoreiRelation,
  apiName: "link-horei-amendment",
  displayName: "Link Amendment Relation",
  description: "Create a directed amendment edge between two Horei objects, enforcing that source and target are distinct.",
  status: "active",
  parameterConfiguration: {
    relationId: reqStr(),
    sourceHoreiId: reqStr(),
    targetHoreiId: reqStr(),
    relationType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyFullTextIntegrity = defineCreateObjectAction({
  objectType: objHoreiFullText,
  apiName: "verify-full-text-integrity",
  displayName: "Verify Full-Text Integrity",
  description: "Recompute SHA-256 of the stored payload and compare against the recorded digest to detect corruption.",
  status: "active",
  parameterConfiguration: {
    fullTextId: reqStr(),
    storagePath: reqStr(),
    sha256Digest: reqStr(),
    byteSize: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordCorpusSnapshot = defineCreateObjectAction({
  objectType: objCorpusSnapshot,
  apiName: "record-corpus-snapshot",
  displayName: "Record Corpus Snapshot",
  description: "Capture aggregate corpus statistics at a point in time for audit and drift detection.",
  status: "active",
  parameterConfiguration: {
    snapshotId: reqStr(),
    totalHoreiCount: reqInt(),
    fullTextRetrievedCount: reqInt(),
    totalFullTextBytes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
