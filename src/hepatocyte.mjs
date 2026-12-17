import {hepaticArticles} from './hepatocyte-inspector.mjs';
import {nameHepatocyteReactions} from './hepatocyte-names.mjs';
import {hepatocyteModel} from './hepatocyte-model.mjs';
import {presentReactions} from './hepatocyte-representation.mjs';
import {placeLabels} from './hepatocyte-labels.mjs';
import {pathwayGroups} from './hepatocyte-pathways.mjs';
import structures from './hepatocyte-structures/index.json' with {type:'json'};
import plate from './hepatocyte-composition.json' with {type:'json'};
import {curveCache} from './whole-cell-curves.mjs';
import {disclosureGroups} from './whole-cell.mjs';

// Build one profile directly from the authored drawing. Injecting an empty
// drawing still exposes every reaction to Directions and Molecule Tracker.
export function finishedHepatocyte(base,drawing=plate) {
  const model=hepatocyteModel();
  const {reactions}=model;
  nameHepatocyteReactions(reactions);
  const {streets,representatives,coverage}=presentReactions(drawing,reactions);
  const geography={
    nodes:structuredClone(drawing.nodes), streets, representatives, coverage, annotations:{},
    contours:drawing.contours, extent:drawing.extent, guides:drawing.guides,
    landmarks:drawing.headings, regions:drawing.regions, plateScale:drawing.scale,
    composition:drawing.composition, measure:curveCache(),
    disclosure:disclosureGroups(drawing,representatives),
  };
  geography.prepare=()=>{ placeLabels(geography,reactions); delete geography.prepare; };
  return {...base,...model,geography,structures,pathwayGroups,articles:hepaticArticles};
}
