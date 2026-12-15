// 1.6.5: Ralitsa's feedback – new machines, TRX, optional kg, assisted pull-up, „Запиши активност“.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { EXERCISES } from '../../src/data/exercises.js';
import { CUES } from '../../src/data/cues.js';
import { setLang, t } from '../../src/core/i18n.js';
import bg from '../../src/data/i18n/bg.js';
import en from '../../src/data/i18n/en.js';
import { bestSet, detectPRs, kgRank, kgStep, logsKg, suggest, summarize } from '../../src/features/workouts/logic.js';

globalThis.addEventListener ??= () => {};
globalThis.removeEventListener ??= () => {};

const byId = (/** @type {string} */ id) => EXERCISES.find((e) => e.id === id);
const exById = (/** @type {string} */ id) => /** @type {any} */ (byId(id));
const sess = (/** @type {number} */ at, /** @type {[number, number][]} */ sets, exId = 'assisted_pull_up') => ({
  id: `s${at}`,
  endedAt: at,
  items: [{ exId, rest: 90, target: { reps: 8, weight: 0 }, sets: sets.map(([w, r]) => ({ w, r, done: true })) }],
});

test('1.6.5 library: seated leg curl, 3 Matrix machines, assisted pull-up, 8 TRX; names, kg, cues', () => {
  assert.equal(EXERCISES.length, 79);
  assert.equal(new Set(EXERCISES.map((e) => e.id)).size, 79);
  const machines = {
    seated_leg_curl: 'Сгъване за задно бедро от седеж',
    machine_lateral_raise: 'Странично раменно повдигане на уред',
    machine_shoulder_press: 'Раменна преса на уред',
    machine_chest_press: 'Гръдна преса на уред',
    assisted_pull_up: 'Набиране на машина с противотежест',
  };
  for (const [id, name] of Object.entries(machines)) {
    const e = byId(id);
    assert.ok(e, id);
    assert.equal(e.name.bg, name);
    assert.equal(e.equipment, 'machine');
    assert.equal(e.weighted, true);
    assert.equal(kgStep(e, 2.5), 2.5, `${id}: Profile kg step`);
  }
  assert.equal(byId('lying_leg_curl')?.name.bg, 'Сгъване за задно бедро', 'the lying curl keeps its name');
  assert.equal(CUES.seated_leg_curl.video, 'https://www.youtube.com/watch?v=0_0Snw1ibRQ');
  const trx = EXERCISES.filter((e) => e.equipment === 'trx');
  assert.deepEqual(
    trx.map((e) => e.name.bg),
    [
      'Лицеви опори на TRX',
      'Флайс на TRX',
      'Кофички на TRX',
      'Обърнато гребане на TRX',
      'Ролка на TRX',
      'Бицепсово сгъване на TRX',
      'Клек на един крак на TRX',
      'Сгъване за задно бедро на TRX',
    ],
  );
  for (const e of trx) {
    assert.equal(logsKg(e), false, `${e.id}: reps, no kg`);
    const c = CUES[e.id];
    assert.ok(c && c.bg.length >= 3 && c.bg.length === c.en.length && c.sources?.length, `${e.id} cues + sources`);
  }
  for (const id of Object.keys(machines)) assert.ok(CUES[id]?.sources?.length, `${id} sources`);
});

test('1.6.5 TRX: own equipment filter, labels and equipment-icon thumbnail', async () => {
  const { EQUIPMENT } = await import('../../src/features/library/api.js');
  assert.ok(EQUIPMENT.includes('trx'));
  assert.equal(bg['equip.trx'], 'TRX');
  assert.equal(en['equip.trx'], 'TRX');
  const L = await import('../../src/features/library/views/list.js');
  L.resetFilters();
  L.filterActions.equip(/** @type {any} */ ({ dataset: { v: 'trx' } }));
  assert.equal(L.filtered().length, 8);
  L.resetFilters();
  const { exThumb } = await import('../../src/features/library/thumb.js');
  const { PATHS } = await import('../../src/ui/icons.js');
  assert.ok(PATHS.trx);
  assert.ok(String(exThumb('trx_push_up')).includes(PATHS.trx));
});

test('1.6.5: plank and the 3 band exercises take an optional added kg (0 = bodyweight, 1 kg steps)', () => {
  for (const id of ['plank', 'band_lateral_walk', 'band_glute_kickback', 'band_abductor_kick']) {
    const e = byId(id);
    assert.equal(e?.weighted, false, id);
    assert.equal(e?.optionalWeight, true, id);
    assert.equal(logsKg(e), true, id);
    assert.equal(kgStep(e, 2.5), 1, id);
  }
});

test('1.6.5 assisted pull-up: kg is help, so less kg is the better set and the record', () => {
  const ex = exById('assisted_pull_up');
  assert.equal(ex.assisted, true);
  assert.equal(kgRank(ex, true), 'assist');
  assert.equal(kgRank(exById('back_squat'), true), true);
  assert.equal(kgRank(ex, false), false);
  const hist = [sess(1, [[30, 8]]), sess(2, [[25, 6]])];
  assert.deepEqual(bestSet(hist, 'assisted_pull_up', 'assist'), { w: 25, r: 6, at: 2 });
  // less help → PR
  const now = sess(3, [[20, 5]]).items;
  assert.deepEqual(detectPRs(now, hist, exById), [{ exId: 'assisted_pull_up', w: 20, r: 5, prevW: 25, prevR: 6 }]);
  // more help → no PR, even with more reps
  assert.deepEqual(detectPRs(sess(3, [[40, 12]]).items, hist, exById), []);
  // same help, more reps → PR
  assert.equal(detectPRs(sess(3, [[25, 9]]).items, hist, exById).length, 1);
  // a normal machine is unchanged: more kg is better
  const legs = [sess(1, [[30, 8]], 'leg_extension')];
  assert.equal(detectPRs(sess(2, [[20, 8]], 'leg_extension').items, legs, exById).length, 0);
  assert.equal(detectPRs(sess(2, [[35, 8]], 'leg_extension').items, legs, exById).length, 1);
});

test('1.6.5 assisted pull-up: progression nudges less help (not below 0), volume ignores the help', () => {
  const last = [
    { w: 30, r: 8, done: true },
    { w: 30, r: 8, done: true },
  ];
  assert.deepEqual(suggest(last, 8, 'assist', 2.5), { kind: 'weight', value: 27.5 });
  assert.deepEqual(suggest([{ w: 2, r: 8, done: true }], 8, 'assist', 2.5), { kind: 'weight', value: 0 });
  assert.deepEqual(suggest([{ w: 30, r: 6, done: true }], 8, 'assist', 2.5), { kind: 'reps', value: 8 });
  assert.deepEqual(suggest([{ w: 0, r: 8, done: true }], 8, 'assist', 2.5), { kind: 'reps', value: 9 });
  assert.deepEqual(suggest(last, 8, true, 2.5), { kind: 'weight', value: 32.5 }, 'weighted unchanged');
  assert.equal(summarize(sess(1, [[30, 8]]).items, exById).volume, 0);
  assert.equal(summarize(sess(1, [[30, 8]], 'leg_extension').items, exById).volume, 240);
});

test('1.6.5 assisted pull-up: kg is labelled as help everywhere', async () => {
  const { kgText, kgUnit } = await import('../../src/features/library/api.js');
  const { setText } = await import('../../src/features/workouts/views/history.js');
  await setLang('bg');
  assert.equal(kgUnit('assisted_pull_up'), 'кг помощ');
  assert.equal(kgUnit('leg_extension'), 'кг');
  assert.equal(kgText('assisted_pull_up', 20), '20 кг помощ');
  assert.equal(setText({ w: 20, r: 6 }, true, 'assisted_pull_up'), '20 кг помощ × 6');
  assert.equal(t('workout.tryKgAssist', { n: 15 }), 'Опитай с 15 кг помощ днес');
  assert.match(t('workout.assistNote'), /помощта на машината/);
  await setLang('en');
  assert.equal(kgText('assisted_pull_up', 20), '20 kg help');
});

test('1.6.5 activity: pure row – types, name for „Друго“, time, past day ok, future rejected, kcal by MET', async () => {
  const { activityRow, ACTIVITIES, activityKcal, MAX_ACTIVITY_MIN } =
    await import('../../src/features/workouts/activity.js');
  const { dayKey } = await import('../../src/core/dates.js');
  const now = new Date(2026, 11, 15, 19, 30).getTime();
  const ctx = { now, bodyKg: 60, id: 's_a' };
  assert.deepEqual(Object.keys(ACTIVITIES), ['pilates', 'yoga', 'yogalates', 'calisthenics', 'other']);
  assert.deepEqual(
    Object.values(ACTIVITIES).map((a) => a.met),
    [2.8, 2.3, 2.8, 3.8, 3.5],
  );
  assert.equal(activityKcal('pilates', 60, 60), 168, '2.8 MET × 60 kg × 1 h');
  assert.equal(activityKcal('yoga', 70, 90), Math.round(2.3 * 70 * 1.5));
  const ok = activityRow({ type: 'pilates', minutes: 45, date: '2026-12-15' }, ctx);
  assert.equal(ok.ok, true);
  const row = /** @type {any} */ (ok).row;
  assert.equal(row.planId, 'activity');
  assert.deepEqual(row.activity, { type: 'pilates', minutes: 45 });
  assert.deepEqual(row.name, { bg: 'Пилатес', en: 'Pilates' });
  assert.equal(row.endedAt, now, 'today = the save time');
  assert.equal(row.durationSec, 2700);
  assert.equal(row.kcal, Math.round(2.8 * 60 * 0.75));
  assert.equal(row.xp, 50);
  assert.deepEqual(row.items, []);
  assert.equal(row.setsDone, 0);
  assert.equal(row.partial, undefined, 'never partial');
  const past = /** @type {any} */ (activityRow({ type: 'yoga', minutes: 60, date: '2026-12-10' }, ctx)).row;
  assert.equal(dayKey(new Date(past.endedAt)), '2026-12-10', 'a past day');
  assert.deepEqual(activityRow({ type: 'yoga', minutes: 60, date: '2026-12-16' }, ctx), { ok: false, err: 'future' });
  assert.deepEqual(activityRow({ type: 'other', minutes: 60, date: '2026-12-15' }, ctx), { ok: false, err: 'name' });
  const other = /** @type {any} */ (
    activityRow({ type: 'other', name: '  Стречинг ', minutes: 30, date: '2026-12-15' }, ctx)
  ).row;
  assert.deepEqual(other.activity, { type: 'other', name: 'Стречинг', minutes: 30 });
  assert.deepEqual(other.name, { bg: 'Стречинг', en: 'Стречинг' });
  assert.deepEqual(activityRow({ type: 'yoga', minutes: 0, date: '2026-12-15' }, ctx), { ok: false, err: 'time' });
  assert.deepEqual(activityRow({ type: 'yoga', minutes: MAX_ACTIVITY_MIN + 1, date: '2026-12-15' }, ctx), {
    ok: false,
    err: 'time',
  });
  assert.deepEqual(activityRow({ type: 'run', minutes: 30, date: '2026-12-15' }, ctx), { ok: false, err: 'type' });
  assert.deepEqual(activityRow({ type: 'yoga', minutes: 30, date: 'x' }, ctx), { ok: false, err: 'date' });
});

test('1.6.5 activity: counts for streak, weekly goal and calendar day; fixed XP; edit keeps XP; delete + restore', async () => {
  const { all, get, kv } = await import('../../src/core/store.js');
  const { saveActivity, isActivity } = await import('../../src/features/workouts/activity.js');
  const { computeStats } = await import('../../src/features/motivation/stats.js');
  const { deleteSession, restoreSession } = await import('../../src/features/workouts/session.js');
  const { restore } = await import('../../src/core/trash.js');
  const { dayKey } = await import('../../src/core/dates.js');
  const now = Date.now();
  const today = dayKey(new Date(now));
  const r = saveActivity({ type: 'yogalates', minutes: 50, date: today }, '', now);
  assert.equal(r.ok, true);
  const id = /** @type {any} */ (r).row.id;
  const s = get('sessions', id);
  assert.ok(isActivity(s));
  assert.equal(kv('xp', {})[`session:${id}`]?.amt, 50, 'fixed XP, once');
  const stats = computeStats({
    sessions: all('sessions'),
    food: [],
    measurements: [],
    photos: [],
    goalAt: () => 1,
    waterGoal: 8,
    now: new Date(now),
  });
  assert.equal(stats.workedOutToday, true);
  assert.ok(stats.streak.thisWeek >= 1, 'weekly goal');
  assert.equal(stats.streak.weeks >= 1, true, 'the week reaches a goal of 1');
  // edit: other type and time – same id, same XP, new kcal
  const e = saveActivity({ type: 'calisthenics', minutes: 30, date: today }, id, now + 1000);
  assert.equal(e.ok, true);
  const s2 = get('sessions', id);
  assert.equal(s2.activity.type, 'calisthenics');
  assert.equal(s2.durationSec, 1800);
  assert.equal(s2.endedAt, s.endedAt, 'same day keeps the time');
  assert.equal(s2.xp, 50);
  assert.equal(s2.kcal, Math.round(3.8 * s2.bodyKg * 0.5));
  assert.equal(kv('xp', {})[`session:${id}`]?.amt, 50);
  // move it to a past day
  const y = dayKey(new Date(now - 2 * 864e5));
  assert.equal(saveActivity({ type: 'calisthenics', minutes: 30, date: y }, id, now).ok, true);
  assert.equal(dayKey(new Date(get('sessions', id).endedAt)), y);
  // editing a workout id as an activity is refused
  assert.equal(saveActivity({ type: 'yoga', minutes: 30, date: today }, 'nope', now).ok, false);
  // delete → bin, XP removed; restore → back with its XP
  const tid = deleteSession(id);
  assert.ok(tid);
  assert.equal(get('sessions', id), undefined);
  assert.equal(kv('xp', {})[`session:${id}`], undefined);
  assert.ok(restore(String(tid)));
  if (!get('sessions', id)) throw new Error('restored');
  restoreSession(/** @type {any} */ ({ rows: [{ row: get('sessions', id) }], extra: {} }));
  assert.equal(get('sessions', id).xp, 50);
  assert.equal(kv('xp', {})[`session:${id}`]?.amt, 50);
});

test('1.6.5 activity: deleting an earlier workout never zeroes a later activity; backups migrate it unchanged', async () => {
  const { recomputeAfterDelete } = await import('../../src/features/workouts/logic.js');
  const act = {
    id: 'a',
    endedAt: 20,
    items: [],
    setsDone: 0,
    prs: [],
    xp: 50,
    activity: { type: 'yoga', minutes: 30 },
  };
  assert.deepEqual(
    recomputeAfterDelete([/** @type {any} */ (act)], 10, exById, () => 0),
    [],
  );
  const { migrate, DATA_VERSION } = await import('../../src/core/migrations.js');
  const snap = {
    app: 'vidrichka-fitness',
    version: DATA_VERSION,
    stores: { sessions: [{ ...act, planId: 'activity' }] },
  };
  assert.deepEqual(migrate(structuredClone(snap)).stores.sessions, snap.stores.sessions);
  assert.equal(DATA_VERSION, 5, 'no new data version: the activity is an ordinary session row');
});

test('1.6.5 activity: labels (bg + en, no English in Bulgarian)', async () => {
  await setLang('bg');
  assert.equal(t('activity.log'), 'Запиши активност');
  for (const k of Object.keys(bg).filter((x) => x.startsWith('activity.'))) {
    assert.ok(/** @type {any} */ (en)[k], k);
    assert.doesNotMatch(String(/** @type {any} */ (bg)[k]).replace(/\{\w+\}/g, ''), /[A-Za-z]/, k);
  }
  await setLang('en');
});

test("1.6.5: version, What's new (bg + en), CHANGELOG (beta)", async () => {
  const { readFileSync } = await import('node:fs');
  const { NOTES } = await import('../../src/features/whatsnew/notes.js');
  assert.equal(JSON.parse(readFileSync('package.json', 'utf8')).version, '1.6.5');
  const lock = JSON.parse(readFileSync('package-lock.json', 'utf8'));
  assert.equal(lock.version, '1.6.5');
  assert.equal(lock.packages[''].version, '1.6.5');
  const { APP_VERSION } = await import('../../src/core/version.js');
  assert.equal(APP_VERSION, '1.6.5');
  assert.match(readFileSync('CHANGELOG.md', 'utf8'), /## \[1\.6\.5\] – 2026-12-15 \(beta\)/);
  assert.equal(NOTES[0].v, '1.6.5');
  const keys = NOTES[0].items.map(([, k]) => k);
  assert.deepEqual(keys, ['whatsNew.activity165', 'whatsNew.machines165', 'whatsNew.trx165']);
  const { PATHS } = await import('../../src/ui/icons.js');
  for (const [icon] of NOTES[0].items) assert.ok(PATHS[icon], icon);
  for (const k of keys) {
    assert.ok(/** @type {any} */ (bg)[k] && /** @type {any} */ (en)[k], k);
    assert.doesNotMatch(String(/** @type {any} */ (bg)[k]).replace(/\bTRX\b/g, ''), /[A-Za-z]/, k);
  }
});
