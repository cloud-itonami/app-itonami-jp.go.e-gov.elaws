export const REPO_FULL_NAME = "cloud-itonami/app-itonami-jp.go.e-gov.elaws" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-jp-go-e-gov-elaws-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.egovhoreicorpus" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiJpGoEGovElaws" as const;
export const ONTOLOGY_DISPLAY_NAME = "e-Gov Horei Corpus Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for preserving and querying the full-text corpus of Japanese national laws (horei) sourced from the e-Gov API v2, with custody tracking, amendment relations, and integrity verification." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "eGovHoreiCorpusToRepositoryAnchor",
    "fromObject": "Horei",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "eGovHoreiCorpusToCanonicalParent",
    "fromObject": "Horei",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
export const SDK_PACKAGE_NAME = "@itonami/e-gov-horei-corpus-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "Horei": "entityId",
  "HoreiFullText": "entityId",
  "HoreiRelation": "entityId",
  "CorpusSnapshot": "entityId",
  "SourceCatalog": "entityId",
  "HoreiIndexEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-horei": {
    "objectType": "Horei",
    "primaryKey": "entityId"
  },
  "mark-horei-repealed": {
    "objectType": "Horei",
    "primaryKey": "entityId"
  },
  "link-horei-amendment": {
    "objectType": "HoreiRelation",
    "primaryKey": "entityId"
  },
  "record-corpus-snapshot": {
    "objectType": "CorpusSnapshot",
    "primaryKey": "entityId"
  },
  "verify-full-text-integrity": {
    "objectType": "HoreiFullText",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
