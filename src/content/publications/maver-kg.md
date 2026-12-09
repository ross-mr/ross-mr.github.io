---
title: An LLM and Embeddings-Based Multi-agentic System for Knowledge Graph Construction and Verification
authors: [Miranda R. Martínez Rodríguez, Ali Nouri, Zhennan Fei, Maria M. Hedblom]
venue: "PRIMA 2025 proceedings, pp. 400–417"
year: 2025
status: Published
draft: false
summary: A multi-agent approach to extracting, verifying and extending knowledge graphs from natural-language text.
walkthrough: maver-kg
figures:
  - src: figures/maver-kg-architecture.png
    alt: "MAVer-KG architecture showing triplet extraction, predicate normalization, commonsense verification, inductive reasoning, matching, curation and graph updates in Neo4j."
    caption: "MAVer-KG system architecture. Text passes through extraction, normalization and verification. Proposed inferences return to the verifier, and the pipeline checks the graph for existing triples before curation and update."
bibtex: |
  @inproceedings{martinezrodriguez2026maverkg,
    author    = {Martínez Rodríguez, Miranda R. and Nouri, Ali and Fei, Zhennan and Hedblom, Maria M.},
    title     = {An {LLM} and Embeddings-Based Multi-agentic System for Knowledge Graph Construction and Verification},
    booktitle = {{PRIMA} 2025: Principles and Practice of Multi-Agent Systems},
    editor    = {Dima, Catalin and Ferrando, Angelo and Malvone, Vadim},
    series    = {Lecture Notes in Computer Science},
    volume    = {16366},
    pages     = {400--417},
    year      = {2026},
    publisher = {Springer, Cham},
    doi       = {10.1007/978-3-032-13562-9_31}
  }
links:
  - label: Publisher
    url: https://link.springer.com/chapter/10.1007/978-3-032-13562-9_31
  - label: DOI
    url: https://doi.org/10.1007/978-3-032-13562-9_31
  - label: Code
    url: https://github.com/ross-mr/MAVer-KG
---

## The problem

Technical documents often describe components, requirements and relationships in prose. Turning that text into a knowledge graph makes those relationships easier for software to query. A language model can propose graph entries quickly, but some proposals may be unsupported or implausible.

## How MAVer-KG works

1. **Extract and normalize relationships.** The pipeline splits the document into chunks. A language model extracts subject–predicate–object triples and normalizes relationship names. For example, “is equipped with” becomes `hasPart`.
2. **Check plausible candidates.** An embedding-based commonsense verifier filters the extracted triples. On the first pass, an inductive reasoner proposes additional relationships, which go back through the same verifier.
3. **Match and curate.** The matcher checks whether triples already exist in the graph. The curator maps the remaining entities to domain labels and prepares the queries used by the graph updater.
4. **Update the graph.** The updater adds the new information to the Neo4j graph, which starts with an initial domain schema.

## What the case study shows

The paper follows formal documents from automotive systems engineering and automated driving. The running example illustrates how the pipeline can convert domain-specific prose into a graph that other systems can query or extend.

The [published chapter](https://link.springer.com/chapter/10.1007/978-3-032-13562-9_31) describes the case study. The [project repository](https://github.com/ross-mr/MAVer-KG) includes the implementation, configurations and source documents used by the pipeline.

## Citation

Martínez Rodríguez, M. R., Nouri, A., Fei, Z., & Hedblom, M. M. (2026). An LLM and Embeddings-Based Multi-agentic System for Knowledge Graph Construction and Verification. *PRIMA 2025: Principles and Practice of Multi-Agent Systems*, 400–417.

Springer lists 2026 as the citation year. The chapter first appeared online in December 2025.
