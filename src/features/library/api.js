/**
 * Public API of the exercise library: lookups, localized names and muscle tags.
 * @module features/library/api
 */
import { EXERCISES, MUSCLE_GROUPS } from '../../data/exercises.js';
import { L, fmtKg, fmtNum, t } from '../../core/i18n.js';
import { html } from '../../ui/dom.js';
import { cuesOf } from '../../data/cues.js';

const byId = new Map(EXERCISES.map((e) => [e.id, e]));

export { EXERCISES, MUSCLE_GROUPS };

/** Exercise by id. @param {string} id */
export const exById = (id) => byId.get(id);

/**
 * 1.6.5: kilos of a set as text – "40 kg", or "20 kg help" for an assistance machine
 * (`assisted`: the kg is the machine's help). @param {string} id @param {number} w
 */
export const kgText = (id, w) => (byId.get(id)?.assisted ? t('unit.kgAssistN', { n: fmtNum(w, 2) }) : fmtKg(w));

/** 1.6.5: the kg unit label of an exercise („кг“ or „кг помощ“). @param {string} id */
export const kgUnit = (id) => t(byId.get(id)?.assisted ? 'unit.kgAssist' : 'unit.kg');

/** Localized exercise name (falls back to the id for unknown/removed exercises). @param {string} id */
export const exName = (id) => L(byId.get(id)?.name) || id;

/**
 * Muscle tag chips (primary = orange, secondary = teal, bodyweight = grey).
 * @param {import('../../data/exercises.js').Exercise} ex
 * @param {number} [max]
 */
export const muscleTags = (ex, max = 3) =>
  html`${!ex.weighted ? html`<span class="tag t-muted">${t('equip.bodyweight')}</span>` : ''}${[
    ...ex.primary.map((m) => html`<span class="tag t-warm">${t(`muscle.${m}`)}</span>`),
    ...ex.secondary.map((m) => html`<span class="tag t-acc">${t(`muscle.${m}`)}</span>`),
  ].slice(0, ex.weighted ? max : max - 1)}`;

/** Reps label key for an exercise's unit. @param {string} id */
export const repsLabel = (id) => t(`unit.${byId.get(id)?.unit ?? 'reps'}`);

/**
 * YouTube link: the coach's technique video when there is one (1.6.0, data/cues.js), else a
 * search (never goes dead). @param {string} id
 */
export const youtubeUrl = (id) =>
  cuesOf(id)?.video ??
  `https://www.youtube.com/results?search_query=${encodeURIComponent(`${byId.get(id)?.name.en ?? id} technique`)}`;

/** Label of the YouTube button (1.6.0: "Watch the video" for the coach's video). @param {string} id */
export const youtubeLabel = (id) => t(cuesOf(id)?.video ? 'library.coachVideo' : 'library.youtube');

/** Equipment types in the library filter (1.6.0: + kettlebell, band). */
export const EQUIPMENT = ['barbell', 'dumbbell', 'kettlebell', 'band', 'trx', 'machine', 'cable', 'bodyweight']; // 1.6.5: + trx
