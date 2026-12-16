import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objHorei = defineObject({
  apiName: "Horei",
  displayName: "Horei (Statute)",
  pluralDisplayName: "Horei (Statute)s",
  description: "A single Japanese national law (horei) — constitution, statute, cabinet order, imperial decree, ministry order, or rule — as cataloged by the e-Gov API.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    lawId: str(),
    title: str(),
    lawTypeCode: str(),
    promulgationDate: ts(),
    enforcementDate: ts(),
    isRepealed: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHoreiFullText = defineObject({
  apiName: "HoreiFullText",
  displayName: "Horei Full Text",
  pluralDisplayName: "Horei Full Texts",
  description: "The verbatim full text of a statute as returned by the e-Gov API, preserved byte-for-byte.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sha256Digest: str(),
    byteCount: int(),
    articleCount: int(),
    paragraphCount: int(),
    ingestedAt: ts(),
    integrityVerified: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHoreiRelation = defineObject({
  apiName: "HoreiRelation",
  displayName: "Horei Relation",
  pluralDisplayName: "Horei Relations",
  description: "A directed dependency edge between two statutes, representing amendment, delegation, or cross-reference relationships.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    relationType: str(),
    confidence: dbl(),
    sourceLawId: str(),
    targetLawId: str(),
    extractedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCorpusSnapshot = defineObject({
  apiName: "CorpusSnapshot",
  displayName: "Corpus Snapshot",
  pluralDisplayName: "Corpus Snapshots",
  description: "An immutable point-in-time snapshot of the entire horei corpus, used for custody and reproducibility.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    snapshotLabel: str(),
    totalLawCount: int(),
    totalByteCount: int(),
    capturedAt: ts(),
    isLocked: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSourceCatalog = defineObject({
  apiName: "SourceCatalog",
  displayName: "Source Catalog",
  pluralDisplayName: "Source Catalogs",
  description: "Custody record for a single source file in the DataLad dataset, tracking SHA-256 and byte count for integrity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    filePath: str(),
    sha256Digest: str(),
    byteCount: int(),
    storageBackend: str(),
    lastVerifiedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHoreiIndexEntry = defineObject({
  apiName: "HoreiIndexEntry",
  displayName: "Horei Index Entry",
  pluralDisplayName: "Horei Index Entrys",
  description: "A lightweight index record for a single statute, stored in the git-tracked index layer for fast querying without requiring full text retrieval.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    lawId: str(),
    title: str(),
    promulgationDate: ts(),
    enforcementDate: ts(),
    isRepealed: bool(),
    fullTextPath: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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
      apiName: "parentHorei",
      displayName: "parentHorei",
      pluralDisplayName: "parentHorei",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHoreiRelationLinks = defineLink({
  apiName: "horeiRelationLinks",
  one: {
    object: objHoreiRelation,
    metadata: {
      apiName: "relatedHorei",
      displayName: "relatedHorei",
      pluralDisplayName: "relatedHorei",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHorei,
    metadata: {
      apiName: "relationRecords",
      displayName: "relationRecords",
      pluralDisplayName: "relationRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCorpusSnapshotCovers = defineLink({
  apiName: "corpusSnapshotCovers",
  one: {
    object: objCorpusSnapshot,
    metadata: {
      apiName: "snapshotHorei",
      displayName: "snapshotHorei",
      pluralDisplayName: "snapshotHorei",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHorei,
    metadata: {
      apiName: "snapshotRecords",
      displayName: "snapshotRecords",
      pluralDisplayName: "snapshotRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSourceCatalogTracks = defineLink({
  apiName: "sourceCatalogTracks",
  one: {
    object: objSourceCatalog,
    metadata: {
      apiName: "catalogedFullText",
      displayName: "catalogedFullText",
      pluralDisplayName: "catalogedFullText",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHoreiFullText,
    metadata: {
      apiName: "catalogEntries",
      displayName: "catalogEntries",
      pluralDisplayName: "catalogEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "eGovHoreiCorpusToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "eGovHoreiCorpusGovernedRecords",
      displayName: "eGovHoreiCorpusGovernedRecords",
      pluralDisplayName: "eGovHoreiCorpusGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHorei,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "eGovHoreiCorpusToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "eGovHoreiCorpusDomainItems",
      displayName: "eGovHoreiCorpusDomainItems",
      pluralDisplayName: "eGovHoreiCorpusDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHorei,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterHorei = defineCreateObjectAction({
  objectType: objHorei,
  apiName: "register-horei",
  displayName: "Register Horei",
  description: "Register a new statute from the e-Gov API response into the ontology, creating the Horei record and linking it to its full text.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    lawId: reqStr(),
    title: reqStr(),
    lawTypeCode: reqStr(),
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
  displayName: "Mark Horei Repealed",
  description: "Mark an existing statute as repealed (haishi-zumi) when the upstream API reports its status change.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    lawId: reqStr(),
    title: reqStr(),
    lawTypeCode: reqStr(),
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
  displayName: "Link Horei Amendment",
  description: "Create a directed amendment relation between two statutes, recording the dependency edge in the relations index.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    relationType: reqStr(),
    confidence: reqDbl(),
    sourceLawId: reqStr(),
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
  description: "Capture an immutable point-in-time snapshot of the corpus, recording total law count, byte count, and locking the snapshot.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    snapshotLabel: reqStr(),
    totalLawCount: reqInt(),
    totalByteCount: reqInt(),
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
  displayName: "Verify Full Text Integrity",
  description: "Recompute the SHA-256 digest of a full text record and compare against the stored value to confirm custody integrity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sha256Digest: reqStr(),
    byteCount: reqInt(),
    articleCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
