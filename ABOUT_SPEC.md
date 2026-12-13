# About text specification

The inspector's **About** paragraph is the one place that explains why a map entity matters. It is not a summary of data shown elsewhere on the panel.

Implementation: `src/about.mjs`. Rules are enforced by `tools/about-lint.mjs`.

## What About must answer

1. **What is it** — identify the molecule, step or route in plain biochemical terms.
2. **What is it doing here** — its role in this cell and this map: what it feeds, drains, commits or limits.
3. **What should I keep in mind** — optional, only when there is a real caveat: grouping, unresolved mechanism, model evidence, compartment-specific behaviour.

## What About must not contain

- Pathway membership ("Part of glycolysis"), which the Reactions list already shows.
- The compartment name, which is the subtitle.
- A restatement of the reaction equation, formula, charge or molar mass.
- Source citations; those belong in References.
- Speculation. If the mechanism is unresolved, say so instead of inventing one.

## Per-type shape

| Type | Sentence 1 | Sentence 2 (role) | Sentence 3 (optional) | Word cap |
|---|---|---|---|---|
| Metabolite pool | What the compound is and which junction it marks | What this pool feeds or drains, named concretely | Evidence or context caveat | 40 |
| Reaction | What the step accomplishes | Control: rate-limiting, allosteric, hormonal, or none | Grouping, isoform, unresolved direction | 45 |
| Transport step | What crosses, which direction, by what mechanism | Why it matters to the cell | Qualified or unresolved mechanism | 30 |
| Enzyme-bound cofactor | What the prosthetic group does in this enzyme | How it is regenerated | Bound vs mobile distinction | 25 |
| Pathway | What the traversal converts, source to destination | Accounting basis: per what, what is grouped or omitted | Cell leg, fed or fasting condition | 55 |

## Shared rules

- Third person, present tense, declarative. Sentence 1 names its subject; it never opens with "It", "Per", "Part of", "Mapped in", "The model" or "The map".
- One idea per sentence, three sentences maximum, final punctuation required.
- American spelling. App notation throughout: NAD⁺, NADP⁺, H₂O, CO₂, Pᵢ, α-ketoglutarate, β-oxidation.
- Use ASCII only where the string is an alias or a formula (`H2O` for molecular weight parsing); prose uses the subscript forms.
- Uncertainty is stated, not hedged: "unresolved", "grouped as a net reaction", "direction inferred from".

## How text is resolved

| Type | Precedence |
|---|---|
| Metabolite | `poolAbout[id]` → `chemicalAbout[chemical]` → omitted |
| Reaction | `reactionAbout[id]` → the record's authored `description` → family template → omitted |
| Pathway | `pathwayAbout[id]` → the route's `note` → omitted |

Family templates cover mechanical classes that share one true sentence: the fatty acid synthesis rounds, the β-oxidation rounds (even and odd chains), the outer-membrane passages, the qualified inter-membrane transfers, and the odd-chain carnitine shuttle. A template is authored once and reused by id, so a correction propagates to every member.

An absent text omits the section entirely. Nothing is generated from pathway membership or from the equation; filler is worse than nothing.

## Adding or changing text

1. Add the entry to the matching table in `src/about.mjs`, keyed by the displayed name for metabolites and by the reaction or route id otherwise.
2. Run `node tools/about-lint.mjs`. It reports per-profile coverage and fails on banned openers, British spellings, missing punctuation, double spaces and texts over the word cap.
3. Run `node validate.mjs` and `node validate-atlas.mjs`.
4. Check the rendered paragraph in the browser before publishing: open the entity and read the About section.
