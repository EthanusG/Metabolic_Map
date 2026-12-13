# Metabolic Map

An interactive atlas of cellular metabolism, designed to be navigated like a map rather than read like a textbook: compartments are geography, metabolites are locations, and reactions are directed roads you can pan, zoom, search and trace.

**Live site: <https://ethanusg.github.io/Metabolic_Map/>**

## What it does

- **Eleven cell contexts plus teaching comparisons** — human hepatocyte, skeletal myocyte, cardiomyocyte, astrocyte, neuron, white and brown adipocytes, C₄ maize mesophyll and bundle sheath, C₃ leaf, germinating oilseed, enterocyte, and organism comparisons. The hepatocyte view carries 508 reactions, 400 primary pools and 106 named pathways.
- **Compartment geography** — cytosol, mitochondrial matrix and intermembrane space, endoplasmic reticulum, peroxisome, lipid droplet, lysosomal lumen, bile canaliculus and the extracellular boundary are drawn as regions, and reactions sit in their real location.
- **Biochemical notation** — red catabolic and blue anabolic arrows, separated antiparallel arrows for reversible reactions, tangential curved side arrows for secondary substrates and products, and individually coloured ATP/redox carrier markers.
- **Directions** — built-in pathways, plus "Find routes" between any two pools. Routes are validated for elemental and charge balance, and each carries a net equation with an ATP/redox ledger where the model supports one.
- **Search and inspection** — one search across metabolites, enzymes, reactions and pathways, with compartment disambiguation; selecting anything opens its structure, formula, related reactions and regulation.
- **Map behaviour** — continuous pointer-centred zoom with progressive detail, retractable sidebar, keyboard navigation, light and dark appearances, reduced-motion support, and a portrait bottom-sheet layout.

## Running locally

The site is plain HTML, CSS and ES modules with no build step and no dependencies.

```sh
python3 -m http.server 8000
# open http://localhost:8000/
```

A local server is required: the app imports ES modules and a JSON module, which browsers block on `file://` origins.

## Layout

| Path | Contents |
| --- | --- |
| `index.html` | Entry point: map viewport, sidebar, detail pane, controls |
| `src/` | Application modules, stylesheet, structure SVGs and icon assets |
| `src/chemistry.mjs` | Chemical identities, reaction participants, stoichiometry, route accounting |
| `src/map.mjs`, `src/camera.mjs` | Layer rendering, semantic zoom, viewport transform |
| `src/route-search.mjs`, `src/route-summary.mjs` | Route solving and the energy/redox ledger |
| `illustrations/hepatocyte/hepatocyte-topology.json` | Biochemical register for the hepatocyte view |

## Scientific basis

Reaction participants, coefficients, direction and compartment are recorded per pool, and every reaction is checked for elemental and charge balance. Directions only report conversions the model can balance; transport steps and cell assignments carry their own evidence, and unresolved mechanisms are marked rather than guessed.

Structure diagrams are drawn with [RDKit](https://www.rdkit.org/) from [ChEBI release 258](https://www.ebi.ac.uk/chebi/downloads/) by EMBL-EBI. Enzyme classifications use [ENZYME](https://enzyme.expasy.org/) from the SIB Swiss Institute of Bioinformatics. Both are credited under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Course material is the primary authority for scope; reference links to Reactome, Rhea and PubMed appear alongside the reactions that rely on them.

Trajectory calculations describe conversions the model supports. Predicting flux, regulation under a given condition, and ATP yields outside the stated assumptions require additional evidence, and the interface says so where it applies.

## Licence

MIT — see [LICENSE](LICENSE).
