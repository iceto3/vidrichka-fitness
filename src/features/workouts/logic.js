/**
 * Workout maths (pure): set/volume totals, calorie estimate, personal-record detection,
 * "last time" lookups, progression suggestions and new-session defaults.
 * @module features/workouts/logic
 */

/** @typedef {{w: number, r: number, done: boolean, doneAt?: number}} WSet */
/** @typedef {{exId: string, rest: number, target: {reps: number, weight: number}, sets: WSet[]}} WItem */
/** @typedef {{id: string, endedAt: number, items: WItem[]}} WSession */

/** Heaviest weight a set can have (kg); typed values and the + button stop here. */
export const MAX_KG = 500;

/** A set weight rounded to 0.25 kg and kept within 0…{@link MAX_KG}. @param {number} v */
export const clampKg = (v) => Math.min(MAX_KG, Math.max(0, Math.round((Number(v) || 0) * 4) / 4));

/**
 * 1.6.0: does an exercise log kilos? Weighted ones always; bodyweight ones with
 * `optionalWeight` take an optional added weight (0 kg = bodyweight, no separate weighted
 * variant). Unknown exercises count as weighted (as before).
 * @param {{weighted?: boolean, optionalWeight?: boolean}|undefined|null} ex
 */
export const logsKg = (ex) => (ex ? !!(ex.weighted || ex.optionalWeight) : true);

/**
 * 1.6.0: should a set / a list of sets be shown and compared by kilos? A weighted exercise
 * always; an optional-weight one only once some added weight was used (else by reps).
 * @param {{weighted?: boolean, optionalWeight?: boolean}|undefined|null} ex @param {{w: number}[]} sets
 */
export const byKg = (ex, sets) => (ex ? !!ex.weighted || (!!ex.optionalWeight && sets.some((s) => s.w > 0)) : true);

/**
 * 1.6.2 (tester: the Bulgarian split squat's ± went 0 → 2.5 → 5 kg, so Ралица's 4 kg could
 * only be typed): the kg ± step per exercise. Bodyweight exercises with an optional added
 * weight step by 1 kg (light dumbbells / kettlebells: 2, 4, 6 …); weighted ones keep the
 * Profile step (2.5 kg by default). Typed values keep 0.25 kg resolution (clampKg).
 * @param {{weighted?: boolean, optionalWeight?: boolean}|undefined|null} ex @param {number} setting
 */
export const kgStep = (ex, setting) => (ex && !ex.weighted && ex.optionalWeight ? 1 : Number(setting) || 2.5);

/**
 * 1.6.5: how the sets of an exercise compare. `true` = more kg is better (then more reps),
 * `'assist'` = less kg is better (an assistance machine: the kg is the machine's help),
 * `false` = by reps. @typedef {boolean|'assist'} KgRank
 */

/**
 * 1.6.5: the ranking for an exercise, given whether it is compared by kilos at all
 * (`logsKg` / `byKg`). An `assisted` exercise ranks by least assistance.
 * @param {{assisted?: boolean}|undefined|null} ex @param {boolean} kg
 * @returns {KgRank}
 */
export const kgRank = (ex, kg) => (kg && ex?.assisted ? 'assist' : kg);

/** Default MET for strength training when exercises have none. */
export const DEFAULT_MET = 5;

/**
 * Totals for a workout.
 * @param {WItem[]} items
 * @param {(id: string) => {weighted: boolean, optionalWeight?: boolean, assisted?: boolean}|undefined} exById
 */
export function summarize(items, exById) {
  let setsDone = 0,
    setsPlanned = 0,
    reps = 0,
    volume = 0;
  for (const it of items) {
    const ex = exById(it.exId);
    // 1.6.0: added weight counts (0 kg adds nothing); 1.6.5: an assistance machine's help is not lifted
    const weighted = logsKg(ex) && !ex?.assisted;
    for (const s of it.sets) {
      setsPlanned++;
      if (!s.done) continue;
      (setsDone++, (reps += s.r));
      if (weighted) volume += s.w * s.r;
    }
  }
  return { setsDone, setsPlanned, reps, volume: Math.round(volume) };
}

/**
 * Calories estimate: MET × body weight (kg) × hours.
 * @param {number} met
 * @param {number} kg
 * @param {number} seconds
 */
export const estimateKcal = (met, kg, seconds) => Math.round(met * kg * (Math.max(0, seconds) / 3600));

/**
 * Average MET of the exercises that were actually trained.
 * @param {WItem[]} items
 * @param {(id: string) => {met?: number}|undefined} exById
 */
export function sessionMet(items, exById) {
  const mets = items.filter((i) => i.sets.some((s) => s.done)).map((i) => exById(i.exId)?.met ?? DEFAULT_MET);
  return mets.length ? mets.reduce((a, b) => a + b, 0) / mets.length : DEFAULT_MET;
}

/**
 * Best set for an exercise across sessions (weighted: heaviest, then most reps; 1.6.5 'assist':
 * least assistance, then most reps; else most reps).
 * @param {WSession[]} sessions
 * @param {string} exId
 * @param {KgRank} weighted
 * @returns {{w: number, r: number, at: number}|null}
 */
export function bestSet(sessions, exId, weighted) {
  /** @type {{w: number, r: number, at: number}|null} */
  let best = null;
  for (const s of sessions)
    for (const it of s.items)
      if (it.exId === exId)
        for (const x of it.sets)
          if (x.done && (!best || better(x, best, weighted))) best = { w: x.w, r: x.r, at: s.endedAt };
  return best;
}

/** @param {{w: number, r: number}} a @param {{w: number, r: number}} b @param {KgRank} weighted */
const better = (a, b, weighted) =>
  weighted === 'assist'
    ? a.w < b.w || (a.w === b.w && a.r > b.r)
    : weighted
      ? a.w > b.w || (a.w === b.w && a.r > b.r)
      : a.r > b.r;

/**
 * Personal records in a session compared with earlier history (first-ever sessions set a
 * baseline and are not PRs).
 * @param {WItem[]} items
 * @param {WSession[]} history Earlier sessions.
 * @param {(id: string) => {weighted: boolean, optionalWeight?: boolean, assisted?: boolean}|undefined} exById
 * @returns {{exId: string, w: number, r: number, prevW: number, prevR: number}[]}
 */
export function detectPRs(items, history, exById) {
  const out = [];
  for (const it of items) {
    const ex = exById(it.exId);
    const weighted = kgRank(ex, logsKg(ex)); // 1.6.0: kilos first, then reps (0 kg = bodyweight); 1.6.5: assisted = less kg
    const prev = bestSet(history, it.exId, weighted);
    const now = bestSet([{ id: '', endedAt: 0, items: [it] }], it.exId, weighted);
    if (prev && now && better(now, prev, weighted))
      out.push({ exId: it.exId, w: now.w, r: now.r, prevW: prev.w, prevR: prev.r });
  }
  return out;
}

/**
 * Done sets of the most recent session containing the exercise.
 * @param {WSession[]} sessions
 * @param {string} exId
 * @returns {WSet[]}
 */
export function lastSets(sessions, exId) {
  const s = [...sessions]
    .sort((a, b) => b.endedAt - a.endedAt)
    .find((x) => x.items.some((i) => i.exId === exId && i.sets.some((y) => y.done)));
  return s?.items.find((i) => i.exId === exId)?.sets.filter((x) => x.done) ?? [];
}

/**
 * Progression nudge from last time's sets.
 * @param {WSet[]} last
 * @param {number} targetReps
 * @param {KgRank} weighted 1.6.5 'assist': every rep done → suggest less help (down to 0 kg)
 * @param {number} step Weight step (kg).
 * @returns {{kind: 'weight'|'reps', value: number}|null}
 */
export function suggest(last, targetReps, weighted, step) {
  if (!last.length) return null;
  const maxR = Math.max(...last.map((s) => s.r));
  if (weighted === 'assist') {
    const w = Math.min(...last.map((s) => s.w));
    return w > 0 && last.every((s) => s.r >= targetReps)
      ? { kind: 'weight', value: Math.max(0, w - step) }
      : { kind: 'reps', value: maxR < targetReps ? targetReps : maxR + 1 };
  }
  if (weighted) {
    const w = Math.max(...last.map((s) => s.w));
    return last.every((s) => s.r >= targetReps)
      ? { kind: 'weight', value: w + step }
      : { kind: 'reps', value: targetReps };
  }
  return { kind: 'reps', value: maxR < targetReps ? targetReps : maxR + 1 };
}

/**
 * Build the items for a new session from a plan, defaulting weights to last time's.
 * @param {{exId: string, sets: number, reps: number, weight: number, rest: number}[]} planItems
 * @param {WSession[]} sessions
 * @returns {WItem[]}
 */
export const newItems = (planItems, sessions) =>
  planItems.map((p) => {
    const last = lastSets(sessions, p.exId);
    const w = last.length ? last[last.length - 1].w : p.weight;
    return {
      exId: p.exId,
      rest: p.rest,
      target: { reps: p.reps, weight: p.weight },
      sets: Array.from({ length: p.sets }, () => ({ w, r: p.reps, done: false })),
    };
  });

/**
 * 1.6.3: a new item for an exercise added during a workout (free workout): 3 sets, last
 * time's kg (else 10 kg for a weighted exercise, 0 = bodyweight), its rest.
 * @param {string} exId @param {{weighted?: boolean, unit?: string, rest?: number}|undefined} ex @param {WSession[]} sessions
 * @returns {WItem}
 */
export const itemFor = (exId, ex, sessions) =>
  newItems(
    [{ exId, sets: 3, reps: ex?.unit === 'sec' ? 30 : 10, weight: ex?.weighted ? 10 : 0, rest: ex?.rest ?? 60 }],
    sessions,
  )[0];

/**
 * 1.6.3 „Запази като план“: plan items from a workout's items – only exercises with a done
 * set; sets = done sets, reps = the most reps done, kg = the last done set's, rest as used.
 * @param {WItem[]} items
 * @returns {{exId: string, sets: number, reps: number, weight: number, rest: number}[]}
 */
export const planFromItems = (items) =>
  items
    .map((it) => ({ it, done: it.sets.filter((s) => s.done) }))
    .filter(({ done }) => done.length)
    .map(({ it, done }) => ({
      exId: it.exId,
      sets: done.length,
      reps: Math.max(...done.map((s) => s.r)),
      weight: done[done.length - 1].w,
      rest: it.rest,
    }));

/**
 * Rough duration estimate in minutes (≈40 s work per set + rest).
 * @param {{sets: number, rest: number}[]} items
 */
export const estimateMinutes = (items) =>
  Math.max(5, Math.round(items.reduce((a, i) => a + i.sets * (40 + i.rest), 0) / 60 / 5) * 5);

/**
 * Index of the set to highlight: the next unfinished set after the most recently completed one.
 * 1.4.3 (part B): sets done before `since` (a resumed partial workout) are ignored, so a
 * resumed workout starts at its first unfinished set.
 * @param {WItem[]} items @param {number} [since]
 * @returns {[number, number]|null} [itemIndex, setIndex]
 */
export function activeSet(items, since = 0) {
  /** @type {[number, number, number]} */
  let lastDone = [-1, -1, 0];
  items.forEach((it, i) =>
    it.sets.forEach(
      (s, j) =>
        s.done && (s.doneAt ?? 0) >= since && (s.doneAt ?? 0) >= lastDone[2] && (lastDone = [i, j, s.doneAt ?? 0]),
    ),
  );
  const flat = items.flatMap((it, i) =>
    it.sets.map((s, j) => /** @type {[number, number, boolean]} */ ([i, j, s.done])),
  );
  const start = flat.findIndex(([i, j]) => i === lastDone[0] && j === lastDone[1]) + 1;
  const hit = [...flat.slice(start), ...flat.slice(0, start)].find(([, , d]) => !d);
  return hit ? [hit[0], hit[1]] : null;
}

/**
 * 1.4.3 (part B): can this saved workout be finished („Довърши тренировката с Видричка“)?
 * Only a partial workout of today, while no other workout is running.
 * @param {{partial?: boolean, endedAt: number}|null|undefined} s @param {string} today Day key.
 * @param {(ts: number) => string} dayOf Day key of a timestamp. @param {boolean} [busy] A workout is running.
 */
export const canResume = (s, today, dayOf, busy = false) => !!s?.partial && !busy && dayOf(s.endedAt) === today;

/**
 * After deleting a workout: the later workouts whose PRs (and so XP) change once it is gone.
 * @param {(WSession & {prs?: any[], xp?: number, setsDone: number, setsPlanned?: number, partial?: boolean, activity?: any})[]} rest Remaining sessions.
 * @param {number} goneAt `endedAt` of the deleted workout.
 * @param {(id: string) => {weighted: boolean, optionalWeight?: boolean}|undefined} exById
 * @param {(s: {setsDone: number, prs: number, partial?: boolean, setsPlanned?: number}) => number} xpFor
 * @returns {{id: string, prs: any[], xp: number}[]}
 */
export function recomputeAfterDelete(rest, goneAt, exById, xpFor) {
  const out = [];
  /** @type {WSession[]} */
  const history = [];
  for (const s of [...rest].sort((a, b) => a.endedAt - b.endedAt)) {
    // 1.6.5: a logged activity has no sets / PRs – its fixed XP never changes
    if (s.endedAt > goneAt && !s.activity) {
      const done = s.items.filter((it) => it.sets.some((x) => x.done));
      const prs = detectPRs(done, history, exById);
      const xp = xpFor({ setsDone: s.setsDone, prs: prs.length, partial: !!s.partial, setsPlanned: s.setsPlanned });
      if (JSON.stringify(prs) !== JSON.stringify(s.prs ?? []) || xp !== s.xp) out.push({ id: s.id, prs, xp });
    }
    history.push(s);
  }
  return out;
}
