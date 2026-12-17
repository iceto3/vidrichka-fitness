/**
 * 1.6.5 e2e (run from smoke.mjs after 1.6.4, or alone with `--flow v165`) at 360 px:
 * the TRX filter lists its 8 exercises with the equipment icon; the assisted pull-up logs
 * „кг помощ“; „Запиши активност“ logs yoga for a past day with the duration and date
 * wheels, shows it in the calendar and history, edits it to Pilates and deletes it.
 */
import assert from 'node:assert/strict';
import { pickWheel, setDate } from './wheel.mjs';

/**
 * @param {any} page
 * @param {any} h helpers from smoke.mjs run()
 */
export async function v165(page, h) {
  const { go, settle, shot, layer, rows, clearCel, closeAll } = h;
  await page.setViewportSize({ width: 360, height: 780 });
  await go('profile');
  await page.locator('.lang [data-v="bg"]').click();
  await settle();
  await closeAll();
  await clearCel();
  const dayOf = (/** @type {number} */ ts) =>
    page.evaluate((ts) => {
      const d = new Date(ts);
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    }, ts);
  const today = await dayOf(await page.evaluate(() => Date.now()));
  const past = await page.evaluate(() => {
    const d = new Date(Date.now() - 2 * 864e5);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  });

  // Library: the TRX filter lists the 8 TRX exercises with the equipment icon
  await go('library');
  await settle();
  await closeAll();
  await page.locator('.fchip[data-act="equip"][data-v="trx"]').click();
  await settle();
  const names = (await page.locator('.exrow .exname').allInnerTexts()).map((x) => x.trim());
  assert.equal(names.length, 8, 'TRX filter: 8 exercises');
  for (const n of ['Лицеви опори на TRX', 'Ролка на TRX', 'Сгъване за задно бедро на TRX'])
    assert.ok(names.includes(n), n);
  assert.equal(await page.locator('.exrow svg.exfb').count(), 8, 'equipment icon thumbnails');
  await page.locator('.fchip[data-act="equip"][data-v="machine"]').click();
  await settle();
  const mach = (await page.locator('.exrow .exname').allInnerTexts()).map((x) => x.trim());
  for (const n of [
    'Сгъване за задно бедро от седеж',
    'Набиране на машина с противотежест',
    'Странично раменно повдигане на уред',
    'Раменна преса на уред',
    'Гръдна преса на уред',
  ])
    assert.ok(mach.includes(n), n);
  await shot('trx-165');

  // Assisted pull-up in a free workout: the kg is labelled as help
  await go('workouts');
  await settle();
  await closeAll();
  await page.locator('[data-act="startFree"]').click();
  await page.locator('.wtop').waitFor();
  await page.locator('[data-act="addEx"]').click();
  await layer.locator('.exsearch input').waitFor();
  await layer.locator('.exsearch input').fill('противотежест');
  await layer.locator('.exsearch input').dispatchEvent('input');
  await settle();
  await layer.locator('.exrow[data-act="pick"]', { hasText: 'Набиране на машина с противотежест' }).click();
  await settle();
  const card = page.locator('section.ex', { hasText: 'Набиране на машина с противотежест' });
  await card.waitFor();
  assert.match(await card.innerText(), /кг помощ/);
  assert.equal(await card.locator('.assistnote').count(), 1);
  await page.locator('.set.active .done-b.go').click();
  await settle();
  if (await page.locator('.restbar').count()) {
    await page.locator('.restbar [data-act="skip"]').click();
    await page.locator('.restbar').waitFor({ state: 'detached' });
  }
  await page.locator('.wtop [data-act="finish"]').click();
  await layer.getByRole('button', { name: /^Край$/ }).click();
  await page.locator('.summary').waitFor();
  await page.waitForTimeout(2600);
  await clearCel();
  console.log('  ✔ 1.6.5 TRX filter + new machines; assisted pull-up logs „кг помощ“');

  // „Запиши активност“: yoga, 45 min, two days ago
  await go('workouts');
  await settle();
  await closeAll();
  await page.locator('[data-act="logActivity"]').click();
  await layer.locator('.acttype').first().waitFor();
  assert.equal(await layer.locator('.acttype').count(), 5);
  await layer.locator('.acttype[data-v="other"]').click();
  await settle();
  assert.equal(await layer.locator('.actname').count(), 1, '„Друго“ asks for a name');
  await layer.locator('.acttype[data-v="yoga"]').click();
  await settle();
  await layer.locator('.actdur').click();
  await pickWheel(page, layer, { hour: 0, minute: 45 });
  await settle();
  await setDate(page, layer.locator('.actdate'), past, layer);
  await settle();
  assert.match(await layer.locator('.actkcal').innerText(), /ккал/);
  await shot('activity-165');
  await layer.locator('[data-act="save"]').click();
  await settle();
  let acts = (await rows('sessions')).filter((/** @type {any} */ s) => s.planId === 'activity');
  assert.equal(acts.length, 1);
  assert.deepEqual(acts[0].activity, { type: 'yoga', minutes: 45 });
  assert.equal(await dayOf(acts[0].endedAt), past, 'logged for the past day');
  assert.ok(acts[0].kcal > 0 && acts[0].xp === 50);
  assert.ok(past < today);

  // Calendar → history detail → edit → delete
  await go('progress/calendar');
  await settle();
  await closeAll();
  const row = page.locator('.lrow', { hasText: 'Йога' });
  await row.waitFor();
  assert.match(await row.innerText(), /Активност/);
  assert.match(await row.innerText(), /45/);
  await row.click();
  await page.locator('.acthist').waitFor();
  await page.locator('[data-act="editAct"]').click();
  await layer.locator('.acttype[data-v="pilates"]').click();
  await settle();
  await layer.locator('[data-act="save"]').click();
  await settle();
  await closeAll();
  acts = (await rows('sessions')).filter((/** @type {any} */ s) => s.planId === 'activity');
  assert.equal(acts[0].activity.type, 'pilates');
  assert.equal(acts[0].xp, 50, 'edit keeps the XP');
  assert.match(await page.locator('.acthist').innerText(), /Пилатес/);
  await page.locator('.acthist [data-act="del"]').click();
  await layer.locator('[data-act="ok"]').click();
  await settle();
  acts = (await rows('sessions')).filter((/** @type {any} */ s) => s.planId === 'activity');
  assert.equal(acts.length, 0, 'deleted');
  await closeAll();
  console.log('  ✔ 1.6.5 Запиши активност: past day, calendar, edit, delete');

  await go('profile');
  await page.locator('.lang [data-v="en"]').click();
  await settle();
}
