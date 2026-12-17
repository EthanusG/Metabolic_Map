# Metabolic Map

Metabolic Map is an interactive atlas of metabolism in a human hepatocyte. Explore how reactions connect across cellular compartments, trace a route between metabolites, and follow how molecules change along that route. The hepatocyte model contains 573 reaction and transport records and 123 selectable pathways and collections. The default whole-cell drawing contains 454 metabolite stations and 444 individually drawn reactions. Another 129 records use shared drawings.

[Open the published map](https://ethanusg.github.io/Metabolic_Map/)

## Explore the map

- **Jump to a compartment.** Select its name in the sidebar. When the sidebar is collapsed, hover over a two-letter badge to see the full name.
- **Inspect a reaction.** Select a metabolite node or reaction arrow on the map, or find it with **Search**. Zoom in to see enzyme names and nearby reaction participants. Select an enzyme to inspect its regulation. Open **Map key** for the arrow colors and line styles.
- **Follow a pathway.** Open **Directions**, expand a family under **Pathways**, and select a pathway. Try **Glycolysis** for a familiar route.
- **Find a route.** In **Directions**, choose the metabolite and compartment for both **From** and **To**, then select **Find routes**. Select a result to highlight it on the map. Expand **Net reaction** to see the overall equation and any additional starting pools.

## Molecule Tracker

On a named pathway, select **Track molecules**. On a calculated route, select the information button **ⓘ** on its card. In **Route Details**, use **Back**, **Forward**, or **Autoplay** to follow the sequence. The map follows the current step and highlights its reaction and metabolites.

Where atom correspondences are verified, the tracker aligns the structures and animates the matched atoms between steps. It can show multiple molecules when a reaction splits or joins them, and keep a molecule in view as another reactant enters for the next step. Transport can carry the same depiction across compartments. Symmetric groups can move as a unit without assigning equivalent atoms. Independent branches and changes of representative fragment can crossfade. Compounds without a verified depiction are shown by name. Large carriers may be abbreviated, and representative fragments, such as glycogen reaction sites, are labeled.

## Model scope and sources

Directions searches eligible reactions independently of drawing coverage. It prioritizes complete taught conversions and identifies additional carbon inputs. The Tracker follows the chemical sequence even where a reaction shares a drawing or has no individual road. Net equations account for the substrates and products included in the route. ATP equivalents are theoretical estimates. Predicting flux or deciding which route a cell uses under specific conditions requires additional physiological data. Some multienzyme transformations and repetitive cycles are shown as net steps or representative examples.

- **Structures.** The tracker renders structures in the browser with RDKit.js. Its bundled data uses ChEBI release 258 (EMBL-EBI, CC BY 4.0) and selected PubChem records. [ChEBI](https://www.ebi.ac.uk/chebi/downloads/) · [PubChem](https://pubchem.ncbi.nlm.nih.gov/docs/pug-rest) · [RDKit notice](src/vendor/rdkit/LICENSE.txt)
- **Atom mappings.** Correspondences draw on MetAMDB, Recon 3D, and documented reaction chemistry checked against the depicted structures. Ambiguous atom identities are left unassigned. [MetAMDB](https://doi.org/10.3390/metabo12020122) · [Recon 3D](https://doi.org/10.1186/s13321-017-0223-1) · [IUBMB enzyme nomenclature](https://iubmb.qmul.ac.uk/enzyme/)
- **Reaction and map references.** The composition records pathway scope and source notes. Enzyme classifications draw on SIB’s ENZYME database. [ENZYME](https://enzyme.expasy.org/)

## Run locally

From this directory, start a static server with Python 3.

```sh
python3 -m http.server 8000
```

Open [the local map](http://127.0.0.1:8000/). The map and its bundled RDKit runtime run in the browser.

## License

[MIT](LICENSE)
