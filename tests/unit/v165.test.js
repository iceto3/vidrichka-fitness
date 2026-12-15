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
