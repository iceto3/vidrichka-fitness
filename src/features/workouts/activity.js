/**
 * 1.6.5 „Запиши активност“ (Ralitsa's feedback): a free-form activity – Pilates, yoga,
 * yogalates, calisthenics or another named one – logged with its time only, no exercises.
 *
 * Stored as a finished session in the `sessions` store (`planId: 'activity'`, no items, an
 * `activity` field), so the streak, weekly goal, calendar, history, backups and
 * "Recently deleted" treat it as a full workout with no new store and no migration. Old
 * backups have no such rows; a new backup opened in an older version shows it as an empty
 * workout (nothing is lost).
 * @module features/workouts/activity
 */
import { get, put, uid } from '../../core/store.js';
import { dayKey, parseDay } from '../../core/dates.js';
import { bodyWeight } from '../body/api.js';
import { XP, award } from '../motivation/api.js';
import { estimateKcal } from './logic.js';

/** Plan id of an activity session. */
export const ACTIVITY_PLAN = 'activity';

/** Longest activity (minutes) – the duration wheel's 8 hours. */
export const MAX_ACTIVITY_MIN = 8 * 60;

/**
 * Activity types with their MET (2024 Adult Compendium of Physical Activities,
 * https://pacompendium.com/conditioning-exercise/). The Compendium has no yogalates entry,
 * so it uses Pilates, general; „Друго“ uses general light-to-moderate calisthenics.
 * @type {Record<string, {met: number, code: string, name: {bg: string, en: string}}>}
 */
export const ACTIVITIES = {
  pilates: { met: 2.8, code: '02105 Pilates, general', name: { bg: 'Пилатес', en: 'Pilates' } },
  yoga: { met: 2.3, code: '02175 Yoga, general', name: { bg: 'Йога', en: 'Yoga' } },
  yogalates: { met: 2.8, code: '02105 Pilates, general (closest)', name: { bg: 'Йогалатес', en: 'Yogalates' } },
  calisthenics: {
    met: 3.8,
    code: '02022 Calisthenics, moderate effort',
    name: { bg: 'Калистеника', en: 'Calisthenics' },
  },
  other: { met: 3.5, code: '02030 Calisthenics, light or moderate, general', name: { bg: 'Друго', en: 'Other' } },
};

/** @typedef {keyof typeof ACTIVITIES} ActivityType */
/** @typedef {{type: string, name?: string, minutes: number, date: string}} ActivityInput */

/** Is this session a logged activity? @param {any} s */
export const isActivity = (s) => s?.planId === ACTIVITY_PLAN;

/** Calories of an activity: MET × body weight × hours. @param {string} type @param {number} kg @param {number} minutes */
export const activityKcal = (type, kg, minutes) => estimateKcal(ACTIVITIES[type]?.met ?? 0, kg, minutes * 60);

/**
 * Check an activity form and build its session row (pure). A past day is kept at noon;
 * today is the save time. Editing (`prev`) keeps the id, the XP and – on the same day – the
 * time. @param {ActivityInput} input
 * @param {{now: number, bodyKg: number, id: string, prev?: any}} ctx
 * @returns {{ok: true, row: any} | {ok: false, err: 'type'|'name'|'time'|'future'|'date'}}
 */
export function activityRow(input, ctx) {
  const type = String(input.type ?? '');
  if (!Object.hasOwn(ACTIVITIES, type)) return { ok: false, err: 'type' };
  const name = String(input.name ?? '')
    .trim()
    .slice(0, 40);
  if (type === 'other' && !name) return { ok: false, err: 'name' };
  const minutes = Math.round(Number(input.minutes));
  if (!(minutes > 0) || minutes > MAX_ACTIVITY_MIN) return { ok: false, err: 'time' };
  const date = String(input.date ?? '');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(parseDay(date).getTime())) return { ok: false, err: 'date' };
  const today = dayKey(new Date(ctx.now));
  if (date > today) return { ok: false, err: 'future' };
  const prev = ctx.prev;
  const endedAt =
    prev && dayKey(new Date(prev.endedAt)) === date
      ? prev.endedAt
      : date === today
        ? ctx.now
        : new Date(`${date}T12:00`).getTime();
  const label = type === 'other' ? { bg: name, en: name } : ACTIVITIES[type].name;
  return {
    ok: true,
    row: {
      ...(prev ?? {}),
      id: ctx.id,
      planId: ACTIVITY_PLAN,
      name: label,
      activity: { type, ...(type === 'other' ? { name } : {}), minutes },
      startedAt: endedAt - minutes * 60000,
      endedAt,
      durationSec: minutes * 60,
      items: [],
      setsDone: 0,
      setsPlanned: 0,
      reps: 0,
      volume: 0,
      prs: [],
      kcal: activityKcal(type, ctx.bodyKg, minutes),
      bodyKg: ctx.bodyKg,
      xp: prev?.xp ?? XP.activity,
    },
  };
}

/**
 * Save a new activity (`id` empty) or an edited one. A new one earns the fixed activity XP
 * once (ledger `session:<id>`, as a workout); an edit changes no XP.
 * @param {ActivityInput} input @param {string} [id]
 */
export function saveActivity(input, id = '', now = Date.now()) {
  const prev = id ? get('sessions', id) : undefined;
  if (id && !isActivity(prev)) return /** @type {const} */ ({ ok: false, err: 'date' });
  const r = activityRow(input, { now, bodyKg: prev?.bodyKg ?? bodyWeight(), id: id || uid('s'), prev });
  if (!r.ok) return r;
  put('sessions', r.row);
  if (!prev) award(`session:${r.row.id}`, r.row.xp);
  return r;
}
