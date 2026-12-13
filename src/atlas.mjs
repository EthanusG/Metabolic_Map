// Keep the course inventory independent of the plate built from it.
import { profiles as base } from './base-atlas.mjs';
import { finishedHepatocyte } from './hepatocyte.mjs';

export const profiles = base.map(view => view.id==='liver' ? finishedHepatocyte(view) : view);
export const profilesById = new Map(profiles.map(profile=>[profile.id,profile]));
