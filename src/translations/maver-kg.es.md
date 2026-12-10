## El problema

Los documentos técnicos suelen describir componentes, requisitos y relaciones en lenguaje natural. Convertir ese texto en un grafo de conocimiento facilita que otros programas consulten las relaciones. Un modelo de lenguaje puede proponer entradas rápidamente, pero algunas carecen de evidencia o resultan poco plausibles.

## Cómo funciona MAVer-KG

1. **Extracción y normalización.** El sistema divide el documento en fragmentos. Un modelo de lenguaje extrae triples de sujeto, predicado y objeto, y normaliza los nombres de las relaciones.
2. **Verificación.** Un verificador de sentido común basado en representaciones vectoriales filtra los triples. Un agente propone relaciones adicionales por razonamiento inductivo y las envía al mismo verificador.
3. **Comparación y curación.** El sistema comprueba si los triples ya existen en el grafo, asigna etiquetas del dominio a las entidades nuevas y prepara las consultas de actualización.
4. **Actualización.** El sistema añade la información nueva al grafo Neo4j, que parte de un esquema del dominio.

## El caso de estudio

El artículo analiza documentos técnicos de ingeniería de sistemas de automoción y conducción automatizada. El ejemplo muestra cómo transformar texto especializado en un grafo que otros sistemas pueden consultar o ampliar.

El [capítulo publicado](https://link.springer.com/chapter/10.1007/978-3-032-13562-9_31) describe el caso de estudio. El [repositorio](https://github.com/ross-mr/MAVer-KG) contiene la implementación, la configuración y los documentos utilizados.

## Cita

Martínez Rodríguez, M. R., Nouri, A., Fei, Z., & Hedblom, M. M. (2026). An LLM and Embeddings-Based Multi-agentic System for Knowledge Graph Construction and Verification. *PRIMA 2025: Principles and Practice of Multi-Agent Systems*, 400–417.

Springer indica 2026 como año de citación. El capítulo apareció en línea en diciembre de 2025.
