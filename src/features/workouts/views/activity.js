/**
 * 1.6.5 „Запиши активност“ sheet: type chips (Пилатес, Йога, Йогалатес, Калистеника, Друго
 * with a name), the day (date wheel, not in the future), the time (duration wheel) and a
 * live calorie estimate. Also edits a logged activity.
 * @module features/workouts/views/activity
 */
import { html } from '../../../ui/dom.js';
import { L, fmtNum, t } from '../../../core/i18n.js';
import { dayKey } from '../../../core/dates.js';
import { get } from '../../../core/store.js';
import { emit } from '../../../core/bus.js';
import { ic } from '../../../ui/icons.js';
import { dateField, durationField } from '../../../ui/components.js';
import { closeSheet, openSheet, toast } from '../../../ui/sheet.js';
import { parseDuration } from '../../../ui/wheel.js';
import { bodyWeight } from '../../body/api.js';
import { ACTIVITIES, activityKcal, saveActivity } from '../activity.js';

const ERR = {
  type: 'activity.err.type',
  name: 'activity.err.name',
  time: 'activity.err.time',
  future: 'activity.err.future',
  date: 'activity.err.date',
};

/**
 * Open the activity sheet – empty, or with a logged activity to edit.
 * @param {string} [id] Session id of the activity to edit.
 */
export function openActivity(id = '') {
  const s = id ? get('sessions', id) : null;
  const v = {
    type: s?.activity?.type ?? 'pilates',
    name: s?.activity?.name ?? '',
    minutes: s?.activity?.minutes ?? 60,
    date: s ? dayKey(new Date(s.endedAt)) : dayKey(),
  };
  const kg = s?.bodyKg ?? bodyWeight();
  openSheet({
    render:
      () => html`<div class="row between"><h2 class="h2">${t(s ? 'activity.editTitle' : 'activity.title')}</h2><button class="iconbtn" data-close aria-label="${t('common.close')}">${ic('close', 20)}</button></div>
<div class="small b muted mt12">${t('activity.type')}</div>
<div class="row gap6 wrap mt6" role="group" aria-label="${t('activity.type')}">${Object.keys(ACTIVITIES).map((k) => html`<button class="chip fchip acttype${v.type === k ? ' on' : ''}" data-act="type" data-v="${k}" aria-pressed="${String(v.type === k)}">${L(ACTIVITIES[k].name)}</button>`)}</div>
${v.type === 'other' ? html`<label class="field mt12"><span>${t('activity.name')}</span><input class="input actname" maxlength="40" data-input="name" value="${v.name}" placeholder="${t('activity.namePh')}"></label>` : ''}
<label class="field mt12"><span>${t('activity.date')}</span>${dateField({ value: v.date, act: 'date', max: dayKey(), label: t('activity.date'), cls: 'actdate' })}</label>
<label class="field mt12"><span>${t('activity.duration')}</span>${durationField({ value: v.minutes / 60, act: 'dur', maxHours: 8, label: t('activity.duration'), cls: 'actdur' })}</label>
<p class="muted small b mt10 actkcal">${ic('flame', 15, 2.3)} ${t('activity.kcal', { n: fmtNum(activityKcal(v.type, kg, v.minutes)) })}</p>
<button class="btn w100 mt16" data-act="save">${ic('check', 20, 3)}${t('common.save')}</button>`,
    actions: {
      type: (el) => void (v.type = el.dataset.v ?? 'pilates'),
      name: (el) => ((v.name = /** @type {HTMLInputElement} */ (el).value), false),
      date: (el) => void (v.date = String(/** @type {any} */ (el).value || v.date)),
      dur: (el) => {
        const d = parseDuration(String(/** @type {any} */ (el).value ?? ''));
        if (d) v.minutes = d.h * 60 + d.m;
      },
      save: () => {
        const r = saveActivity(v, id);
        if (r.ok === false) {
          toast(t(ERR[r.err] ?? ERR.date));
          return false;
        }
        closeSheet();
        toast(t(s ? 'activity.updated' : 'activity.saved'));
        emit('ui:refresh');
        return false;
      },
    },
  });
}
