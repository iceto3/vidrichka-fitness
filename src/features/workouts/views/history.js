/**
 * Read-only detail of a past workout (opened from Progress › Calendar or Workouts › Recent):
 * stats, records and every exercise's sets, plus delete. Unlike the summary right after a
 * workout, there is no confetti or "Saved" celebration, and the tab it was opened from
 * stays highlighted.
 * @module features/workouts/views/history
 */
import { html } from '../../../ui/dom.js';
import { fmtDate, fmtNum, fmtVolume, t } from '../../../core/i18n.js';
import { durationMin } from '../../../core/dates.js';
import { get } from '../../../core/store.js';
import { emit } from '../../../core/bus.js';
import { ic } from '../../../ui/icons.js';
import { topBar } from '../../../ui/components.js';
import { confirmDialog, snack } from '../../../ui/sheet.js';
import { restore } from '../../../core/trash.js';
import { exById, exName, kgText } from '../../library/api.js';
import { planName, resumeButton } from '../api.js';
import { deleteSession } from '../session.js';
import { byKg } from '../logic.js';

/**
 * One set as text: "40 kg × 10", "20 kg help × 8" (1.6.5: assistance machine) or "12 reps".
 * @param {{w: number, r: number}} x @param {boolean} weighted @param {string} exId
 */
export const setText = (x, weighted, exId) =>
  weighted ? `${kgText(exId, x.w)} × ${x.r}` : t('summary.repsN', { n: x.r });

/**
 * @param {{id: string, tab?: 'progress'|'workouts'}} p
 * @returns {import('../../../core/registry.js').View}
 */
export default ({ id, tab = 'progress' }) => {
  const backTo = tab === 'workouts' ? 'workouts' : 'progress/calendar';
  return {
    tab,
    render: () => {
      const s = get('sessions', id);
      if (!s)
        return html`<div class="content">${topBar(t('history.title'))}<p class="b mt16">${t('summary.missing')}</p></div>`;
      if (s.activity) return activityDetail(s);
      const tiles = [
        ['clock', t('summary.time'), html`${durationMin(s.durationSec)} <small>${t('unit.min')}</small>`],
        ['check', t('summary.sets'), html`${s.setsDone} <small>${t('summary.of', { n: s.setsPlanned })}</small>`],
        ['bolt', t('summary.reps'), html`${s.reps}`],
        [
          'dumbbell',
          t('summary.volume'),
          html`${fmtVolume(s.volume).value} <small>${fmtVolume(s.volume).unit}</small>`,
        ],
        ['flame', t('summary.kcal'), html`~${fmtNum(s.kcal)} <small>${t('unit.kcal')}</small>`],
        ['star', t('summary.xp'), html`<span class="gold">+${s.xp}</span>`],
      ];
      return html`<div class="content history">${topBar(planName(s), fmtDate(s.endedAt, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }))}
${s.partial ? html`<div class="card mt12 partialnote"><span class="chip warm chip-sm">${t('summary.partial')}</span><p class="muted xs b mt6">${t('summary.partialNote')}</p>${resumeButton(s, 'w100 mt10')}</div>` : ''}
<div class="grid3 mt12">${tiles.map(([i, l, v]) => html`<div class="stat"><div class="l">${ic(String(i), 15, 2.3)}${l}</div><div class="v num">${v}</div></div>`)}</div>
${(s.prs ?? []).map(
  (/** @type {any} */ p) =>
    html`<div class="card pr-card mt12 row gap12"><div class="trophy">${ic('trophy', 22, 2.2)}</div><div class="f1"><div class="xs xb caps prt">${t('summary.newRecord')}</div><div class="b">${exName(p.exId)} · ${setText(p, !!p.w, p.exId)}</div></div></div>`,
)}
<div class="section-title"><h2 class="h3">${t('history.exercises')}</h2></div>
<div class="col gap10">${s.items.map((/** @type {any} */ it) => {
        const weighted = byKg(exById(it.exId), it.sets); // 1.6.0: 0 kg = bodyweight → reps
        return html`<div class="card hex"><div class="b">${exName(it.exId)}</div>
<ol class="hsets mt6">${it.sets.map(
          (/** @type {any} */ x, /** @type {number} */ j) =>
            html`<li class="row between small b${x.done ? '' : ' muted'}"><span>${t('workout.setN', { n: j + 1 })}</span><span class="num">${x.done ? setText(x, weighted, it.exId) : t('history.notDone')}</span></li>`,
        )}</ol></div>`;
      })}</div>
<button class="btn sec danger w100 mt20" data-act="del">${ic('trash', 18, 2.2)}${t('history.delete')}</button>
</div>`;
    },
    actions: {
      // 1.6.5: edit a logged activity (type, name, day, time)
      editAct: async () => {
        (await import('./activity.js')).openActivity(id);
        return false;
      },
      del: async () => {
        const ok = await confirmDialog({
          title: t('history.deleteTitle'),
          body: t('history.deleteBody'),
          ok: t('common.delete'),
          danger: true,
        });
        const tid = ok && deleteSession(id);
        if (!tid) return false;
        snack(t('history.deleted'), () => restore(tid), undefined, { follow: true });
        emit('nav', { path: backTo, replace: true });
        return false;
      },
    },
  };
};

/**
 * 1.6.5: a logged activity – its type, time, calories and XP, with edit and delete.
 * @param {any} s
 */
function activityDetail(s) {
  const tiles = [
    ['clock', t('summary.time'), html`${durationMin(s.durationSec)} <small>${t('unit.min')}</small>`],
    ['flame', t('summary.kcal'), html`~${fmtNum(s.kcal)} <small>${t('unit.kcal')}</small>`],
    ['star', t('summary.xp'), html`<span class="gold">+${s.xp}</span>`],
  ];
  return html`<div class="content history acthist">${topBar(planName(s), fmtDate(s.endedAt, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }))}
<div class="card mt12 row gap8"><span class="chip accent chip-sm">${t('activity.chip')}</span><span class="small b muted">${t('activity.note')}</span></div>
<div class="grid3 mt12">${tiles.map(([i, l, v]) => html`<div class="stat"><div class="l">${ic(String(i), 15, 2.3)}${l}</div><div class="v num">${v}</div></div>`)}</div>
<button class="btn sec w100 mt20" data-act="editAct">${ic('edit', 18, 2.2)}${t('activity.edit')}</button>
<button class="btn sec danger w100 mt10" data-act="del">${ic('trash', 18, 2.2)}${t('history.delete')}</button>
</div>`;
}
