<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-jp.go.e-gov.elaws — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-jp-go-e-gov-elaws-v1`
- **Display Name**: e-Gov Horei Corpus Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `eGovHoreiCorpusToRepositoryAnchor` -> `gov.RepositoryAnchor`, `eGovHoreiCorpusToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `Horei` (PK: `entityId`) — A single Japanese national law (horei) — constitution, statute, cabinet order, imperial decree, ministry order, or rule — as cataloged by the e-Gov API.
- `HoreiFullText` (PK: `entityId`) — The verbatim full text of a statute as returned by the e-Gov API, preserved byte-for-byte.
- `HoreiRelation` (PK: `entityId`) — A directed dependency edge between two statutes, representing amendment, delegation, or cross-reference relationships.
- `CorpusSnapshot` (PK: `entityId`) — An immutable point-in-time snapshot of the entire horei corpus, used for custody and reproducibility.
- `SourceCatalog` (PK: `entityId`) — Custody record for a single source file in the DataLad dataset, tracking SHA-256 and byte count for integrity.
- `HoreiIndexEntry` (PK: `entityId`) — A lightweight index record for a single statute, stored in the git-tracked index layer for fast querying without requiring full text retrieval.
