/**
 * 1.6.0: the coach's short cues and technique videos for the exercises of the two home
 * programs (from the coach's PDF program; videos: the coach's own YouTube channel, each
 * checked against the exercise it belongs to). Exercises without a verified technique card
 * (data/technique.js) show these cues instead; a `video` replaces the YouTube search link.
 * 1.6.1: `sources` – ExRx / ACE pages the cues were checked against (only real, matching pages).
 * Texts are kept gender-neutral (imperatives), so no `{ f, m }` variants are needed.
 * @module data/cues
 */

/** @typedef {{text: string, url: string}} CueSource */
/** @typedef {{bg: string[], en: string[], video?: string, sources?: CueSource[]}} Cues */

/** @param {string} id YouTube video id */
const yt = (id) => `https://www.youtube.com/watch?v=${id}`;

/** @type {Record<string, Cues>} */
export const CUES = {
  kb_swing: {
    bg: [
      'Застани в широк (сумо) разкрач, коленете са леко свити.',
      'Наведи се от таза с изправен гръб и стегнат корем.',
      'Избутай пудовката напред с тласък от седалището, не с ръцете.',
    ],
    en: [
      'Stand in a wide (sumo) stance with soft knees.',
      'Hinge at the hips with a flat back and braced core.',
      'Drive the kettlebell forward with your glutes, not your arms.',
    ],
    sources: [
      { text: 'ExRx.net – Kettlebell Two Arm Swing', url: 'https://exrx.net/WeightExercises/Kettlebell/KBTwoArmSwing' },
      {
        text: 'ACE Exercise Library – Swing',
        url: 'https://www.acefitness.org/resources/everyone/exercise-library/391/swing/',
      },
    ],
  },
  band_lateral_walk: {
    bg: [
      'Ластикът е на 1 пръст над коленете.',
      'Торсът е леко наведен напред, гърбът е прав, коремът – стегнат, седалището – назад.',
      'Малки стъпки: две наляво, после две надясно.',
      'Разтварянето идва от коляното, не от стъпалото.',
    ],
    en: [
      'Band one finger above the knees.',
      'Lean forward slightly: flat back, braced core, hips back.',
      'Small steps: two to the left, then two to the right.',
      'Push out from the knees, not the feet.',
    ],
    video: yt('XhhtM8thS5M'),
  },
  knee_push_up: {
    bg: [
      'Ръцете са на нивото на гърдите.',
      'При спускане лактите са на около 45° от тялото.',
      'Целта е 10 повторения – когато стане тежко, прави колкото можеш.',
    ],
    en: [
      'Hands level with your chest.',
      'Keep the elbows at about 45° as you lower.',
      'Aim for 10 reps – when it gets hard, do as many as you can.',
    ],
    video: yt('a6B_iuuERT8'),
  },
  db_bent_over_row: {
    bg: ['Гърбът е изправен, коремът – стегнат през цялото време.', 'Дърпай дъмбелите към таза с мускулите на гърба.'],
    en: ['Keep your back straight and core braced throughout.', 'Pull the dumbbells towards your hips with your back.'],
    video: yt('TKMUEFcIZUs'),
  },
  one_arm_db_row: {
    bg: [
      'Подпри се с ръка и коляно (на пейка или диван).',
      'Спусни ръката, докато плешката се изпъне.',
      'Дърпай с мускула на гърба, не с ръката.',
    ],
    en: [
      'Support yourself with one hand and knee (on a bench or sofa).',
      'Lower the arm until the shoulder blade stretches.',
      'Pull with your back muscle, not your arm.',
    ],
    video: yt('1oavfYp8TBU'),
  },
  lying_db_french_press: {
    bg: [
      'Легни на постелка, сгъни ръцете и насочи лактите към тавана.',
      'Разгъвай нагоре, без да местиш лактите – така работи само трицепсът.',
    ],
    en: [
      'Lie on a mat, bend your arms and point the elbows at the ceiling.',
      'Extend up without moving the elbows, so only the triceps work.',
    ],
    video: yt('GxfNt34rFwY'),
  },
  cross_body_crunch: {
    bg: [
      'Повдигни едновременно горната и долната част на тялото до седнало положение.',
      'Събери левия крак и дясната ръка по средата.',
      'Легни обратно и повтори с другата страна.',
    ],
    en: [
      'Lift your upper and lower body together towards sitting.',
      'Bring the left leg and right hand together in the middle.',
      'Lie back down and repeat on the other side.',
    ],
    video: yt('g3ETmdtmn2w'),
  },
  single_leg_hip_thrust: {
    bg: [
      'Същите правила като при хип тръста на два крака.',
      'Когато стане лесно, сложи дъмбел (напр. 4 кг) върху работещия крак.',
    ],
    en: ['Same rules as the two-leg hip thrust.', 'When it gets easy, put a dumbbell (e.g. 4 kg) on the working leg.'],
    video: yt('4vOc3_R0SLI'),
  },
  single_leg_rdl: {
    bg: [
      'Започни без тежест.',
      'Гърбът е изправен при навеждането, коремът – задължително стегнат.',
      'Когато стане лесно, вземи тежест (напр. 6 кг) в противоположната ръка.',
    ],
    en: [
      'Start without weight.',
      'Keep your back straight as you hinge and always brace your core.',
      'When it gets easy, hold a weight (e.g. 6 kg) in the opposite hand.',
    ],
    video: yt('HcMekCmNEa0'),
  },
  band_glute_kickback: {
    bg: [
      'Ластикът е на 1 пръст над коленете.',
      'Ритай назад – движението идва от седалището, кръстът не се движи.',
      'Ако имаш тежести за краката, можеш да ги добавиш.',
    ],
    en: [
      'Band one finger above the knees.',
      'Kick back – the movement comes from the glutes, the lower back stays still.',
      'Add ankle weights if you have them.',
    ],
    video: yt('Mq8ivBp6FLg'),
  },
  band_abductor_kick: {
    bg: [
      'Ластикът е на 1 пръст над коленете.',
      'Ритай настрани – движението идва от седалището, кръстът не се движи.',
      'Не подпирай коляното в земята между повторенията.',
    ],
    en: [
      'Band one finger above the knees.',
      'Kick out to the side – the movement comes from the glutes, the lower back stays still.',
      "Don't rest the knee on the floor between reps.",
    ],
  },
  barbell_row: {
    bg: [
      'Застани като за гребане: гърбът е изправен, коремът – стегнат.',
      'Дърпай лоста към таза и събирай плешките назад.',
    ],
    en: [
      'Get into the row position: straight back, braced core.',
      'Pull the bar to your hips and squeeze the shoulder blades back.',
    ],
    video: yt('JNKxr-Dn2Jk'),
  },
  front_raise: {
    bg: [
      'Вдигай ръцете напред до нивото на очите.',
      'Спускай бавно и с контрол.',
      'Ако е тежко, хвани една тежест с двете ръце.',
    ],
    en: [
      'Raise your arms forward to eye level.',
      'Lower slowly and under control.',
      'If it is too heavy, hold one weight with both hands.',
    ],
    video: yt('zT2j9noC4u0'),
  },
  overhead_triceps_extension: {
    bg: ['Насочи лакътя към тавана.', 'Разгъвай само от лакътя.', 'Коремът е стегнат през цялото време.'],
    en: ['Point the elbow at the ceiling.', 'Extend from the elbow only.', 'Keep your core braced throughout.'],
    video: yt('9COpcY4wwhI'),
  },
  hammer_curl: {
    bg: ['При сгъването лакътят винаги сочи надолу.', 'Спускай бавно и контролирано, докато ръцете се изпънат докрай.'],
    en: [
      'Keep the elbows pointing down as you curl.',
      'Lower slowly and under control until the arms are fully straight.',
    ],
    video: yt('QuUXhaihxBA'),
  },
  kb_knee_tuck_situp: {
    bg: [
      'Дръж пудовката (напр. 4 кг) пред гърдите.',
      'Сгъвай коленете към тежестта, без краката да опират в пода.',
      'Отпусни се назад, докато легнеш изцяло.',
    ],
    en: [
      'Hold the kettlebell (e.g. 4 kg) at your chest.',
      'Bring the knees to the weight without your feet touching the floor.',
      'Lower back until you are lying flat.',
    ],
    video: yt('-FukOmkiN20'),
  },
  // 1.6.1: the kettlebell list – cues checked against the linked ExRx / ACE pages where they
  // exist; no source is listed where there is no matching page (never a made-up one)
  kb_one_arm_swing: {
    bg: [
      'Пудовката е малко пред теб, стъпалата – малко по-широко от раменете.',
      'Наведи се от таза с прав гръб, хвани дръжката с една ръка и я „подай“ назад между краката.',
      'Изпъни рязко таза и коленете – пудовката се издига до височината на гърдите от тласъка на седалището, не от рамото.',
      'Не позволявай на торса да се извърти – раменете остават успоредни на пода.',
    ],
    en: [
      'The kettlebell is slightly in front of you, feet a bit wider than the shoulders.',
      'Hinge at the hips with a flat back, grip the handle with one hand and hike it back between your legs.',
      'Snap the hips and knees straight – the bell rises to chest height from the glutes, not the shoulder.',
      'Resist the twist – keep the shoulders square.',
    ],
    sources: [
      { text: 'ExRx.net – Kettlebell Swing', url: 'https://exrx.net/WeightExercises/Kettlebell/KBSwing' },
      {
        text: 'ACE Exercise Library – Single-arm Swing',
        url: 'https://www.acefitness.org/resources/everyone/exercise-library/392/single-arm-swing/',
      },
    ],
  },
  kb_sumo_deadlift: {
    bg: [
      'Застани в широк разкрач, пръстите леко навън, пудовката е между стъпалата.',
      'Клекни с избутване на таза назад, гърбът е прав, хвани дръжката с две ръце.',
      'Изправи се, като натискаш пода с цялото стъпало и стягаш седалището горе.',
      'Коленете следват посоката на пръстите.',
    ],
    en: [
      'Stand wide with toes slightly out, the kettlebell between your feet.',
      'Sit the hips back with a flat back and grip the handle with both hands.',
      'Stand up by pushing the floor away and squeeze the glutes at the top.',
      'Knees track over the toes.',
    ],
    sources: [
      {
        text: 'ExRx.net – Kettlebell Sumo Deadlift',
        url: 'https://exrx.net/WeightExercises/Kettlebell/KBSumoDeadlift',
      },
    ],
  },
  kb_good_morning: {
    bg: [
      'Дръж пудовката до гърдите с двете ръце, стъпалата – на ширина на таза.',
      'Коленете са леко свити, наведи се напред от таза с прав гръб.',
      'Спри, когато усетиш опъване в задната част на бедрата, и се изправи със стягане на седалището.',
      'Използвай лека тежест – гърбът не се закръгля.',
    ],
    en: [
      'Hold the kettlebell at your chest with both hands, feet hip-width apart.',
      'With soft knees, hinge forward at the hips with a flat back.',
      'Stop when you feel the stretch in the hamstrings and stand up by squeezing the glutes.',
      'Go light – the back never rounds.',
    ],
    sources: [
      { text: 'ExRx.net – Barbell Good-morning', url: 'https://exrx.net/WeightExercises/Hamstrings/BBGoodMorning' },
    ],
  },
  kb_goblet_squat: {
    bg: [
      'Дръж пудовката за рогата пред гърдите, стъпалата – на ширина на раменете или малко по-широко.',
      'Клекни, като таза отива назад и надолу, гърбът е прав, гърдите – нагоре.',
      'Слез поне до успоредно на пода и се изправи, като натискаш с цялото стъпало.',
      'Коленете сочат в посоката на пръстите.',
    ],
    en: [
      'Hold the kettlebell by the horns at your chest, feet shoulder-width or a bit wider.',
      'Squat by sitting the hips back and down, back straight, chest up.',
      'Go to at least parallel and stand up pushing through the whole foot.',
      'Knees point the same way as the toes.',
    ],
    sources: [
      { text: 'ExRx.net – Kettlebell Goblet Squat', url: 'https://exrx.net/WeightExercises/Kettlebell/KBGobletSquat' },
    ],
  },
  kb_sumo_squat: {
    bg: [
      'Широк разкрач, пръстите сочат навън, пудовката виси с изпънати ръце между краката.',
      'Клекни право надолу, като избутваш коленете навън, гърбът остава изправен.',
      'Изправи се и стегни седалището горе.',
    ],
    en: [
      'Take a wide stance with toes out, the kettlebell hanging between your legs with straight arms.',
      'Squat straight down pushing the knees out, back upright.',
      'Stand up and squeeze the glutes at the top.',
    ],
  },
  walking_lunge: {
    bg: [
      'Направи голяма крачка напред и спусни задното коляно към пода.',
      'Предното коляно е над стъпалото, торсът е изправен, коремът – стегнат.',
      'Оттласни се и изнеси задния крак напред в следващия напад.',
      'С тежест: пудовка в ръцете отстрани или пред гърдите.',
    ],
    en: [
      'Take a big step forward and lower the back knee towards the floor.',
      'Front knee over the foot, torso tall, core braced.',
      'Push off and bring the back leg forward into the next lunge.',
      'With weight: kettlebells at your sides or one at the chest.',
    ],
    sources: [
      {
        text: 'ACE – 5 Lunge Variations (Walking Lunge)',
        url: 'https://www.acefitness.org/resources/everyone/blog/6971/5-lunge-variations-for-leaner-legs/',
      },
    ],
  },
  lateral_lunge: {
    bg: [
      'Застани с крака на ширина на таза и направи широка крачка встрани.',
      'Избутай таза назад и свий коляното на стъпващия крак – другият крак остава изпънат.',
      'Оттласни се обратно в изходна позиция.',
      'Стъпалата остават успоредни, пръстите – напред.',
    ],
    en: [
      'Stand hip-width and take a wide step to the side.',
      'Push the hips back and bend the stepping knee – the other leg stays straight.',
      'Push back to the start.',
      'Keep both feet parallel, toes forward.',
    ],
    sources: [
      {
        text: 'ACE Exercise Library – Lateral Lunge',
        url: 'https://www.acefitness.org/resources/everyone/exercise-library/364/lateral-lunge/',
      },
    ],
  },
  curtsy_lunge: {
    bg: [
      'Стъпи с единия крак назад и диагонално зад другия – като при реверанс.',
      'Спусни се, докато предното бедро стане почти успоредно на пода.',
      'Тазът и раменете остават обърнати напред, предното коляно е над стъпалото.',
      'Оттласни се с предния крак обратно в изходна позиция.',
    ],
    en: [
      'Step one leg back and diagonally behind the other – like a curtsy.',
      'Lower until the front thigh is almost parallel to the floor.',
      'Keep the hips and shoulders facing forward, front knee over the foot.',
      'Push through the front leg back to the start.',
    ],
  },
  step_up: {
    bg: [
      'Стъпи с целия крак на стабилна пейка или стъпало.',
      'Изкачи се, като натискаш с горния крак – долният само помага малко.',
      'Коляното е над втория пръст, торсът е изправен.',
      'Слез контролирано назад.',
    ],
    en: [
      'Place the whole foot on a stable bench or step.',
      'Step up by driving through the top leg – the bottom leg barely helps.',
      'Knee over the second toe, torso tall.',
      'Step back down under control.',
    ],
    sources: [
      {
        text: 'ACE Exercise Library – Step-up',
        url: 'https://www.acefitness.org/resources/everyone/exercise-library/28/step-up/',
      },
      { text: 'ExRx.net – Dumbbell Step-up', url: 'https://exrx.net/WeightExercises/Quadriceps/DBStepUp' },
    ],
  },
  calf_raise: {
    bg: [
      'Застани с изправен торс и крака на ширина на таза; можеш да стъпиш с пръстите на стъпало.',
      'Повдигни петите максимално високо и задръж за момент.',
      'Спусни бавно, докато петите слязат под нивото на пръстите.',
    ],
    en: [
      'Stand tall, feet hip-width; you can stand with the balls of the feet on a step.',
      'Rise onto your toes as high as you can and hold briefly.',
      'Lower slowly until the heels drop below the toes.',
    ],
  },
  kb_gorilla_row: {
    bg: [
      'Две пудовки между стъпалата, широк разкрач, наведи се от таза с прав гръб и свити колене.',
      'Хвани двете дръжки и дърпай едната пудовка към кръста, докато другата натиска пода.',
      'Редувай страните, без да въртиш таза и раменете.',
    ],
    en: [
      'Two kettlebells between your feet, wide stance, hinge at the hips with a flat back and bent knees.',
      'Hold both handles and row one bell to your hip while the other presses into the floor.',
      'Alternate sides without twisting the hips or shoulders.',
    ],
  },
  kb_high_pull: {
    bg: [
      'Започни като при мах: наведи се от таза с прав гръб, пудовката е между краката.',
      'Изпъни рязко таза и дръпни пудовката към гърдите с лакът високо и встрани.',
      'Пудовката остава близо до тялото; върни я контролирано надолу.',
    ],
    en: [
      'Start like a swing: hinge with a flat back, the kettlebell between your legs.',
      'Snap the hips and pull the bell towards your chest, elbow high and out.',
      'Keep the bell close to the body and lower it under control.',
    ],
  },
  kb_one_arm_press: {
    bg: [
      'Пудовката е пред гърдите, отвън на предмишницата, китката е права.',
      'Стегни корема и седалището и избутай нагоре, докато ръката се изпъне.',
      'Спусни бавно обратно пред гърдите, лакътят е близо до тялото.',
    ],
    en: [
      'Hold the kettlebell at the chest, resting on the outside of the forearm, wrist straight.',
      'Brace the core and glutes and press up until the arm is straight.',
      'Lower slowly back to the chest, elbow close to the body.',
    ],
    sources: [
      { text: 'ExRx.net – Kettlebell Press', url: 'https://exrx.net/WeightExercises/Kettlebell/KBPress' },
      {
        text: 'ACE Exercise Library – Single-arm Overhead Press',
        url: 'https://www.acefitness.org/resources/everyone/exercise-library/395/single-arm-overhead-press/',
      },
    ],
  },
  kb_push_press: {
    bg: [
      'Пудовката (или две) е пред гърдите, стъпалата – на ширина на таза.',
      'Направи кратко сгъване в коленете с изправен торс.',
      'Изпъни рязко краката и с този тласък избутай пудовката над главата.',
      'Спусни контролирано обратно пред гърдите.',
    ],
    en: [
      'Hold the kettlebell (or two) at the chest, feet hip-width.',
      'Dip briefly at the knees with an upright torso.',
      'Drive the legs straight and use that drive to press the bell overhead.',
      'Lower under control back to the chest.',
    ],
    sources: [
      {
        text: 'ACE Exercise Library – Double Push Press',
        url: 'https://www.acefitness.org/resources/everyone/exercise-library/384/double-push-press/',
      },
      {
        text: 'ACE Exercise Library – Push Press',
        url: 'https://www.acefitness.org/resources/everyone/exercise-library/24/push-press/',
      },
    ],
  },
  kb_floor_press: {
    bg: [
      'Легни по гръб на пода със свити колене, пудовката е над гърдите, китката е права.',
      'Спусни, докато горната част на ръката докосне пода, лакътят е на около 45° от тялото.',
      'Избутай нагоре, докато ръката се изпъне.',
    ],
    en: [
      'Lie on your back on the floor, knees bent, the kettlebell over your chest, wrist straight.',
      'Lower until the upper arm touches the floor, elbow at about 45° from the body.',
      'Press up until the arm is straight.',
    ],
  },
  kb_floor_pullover: {
    bg: [
      'Легни по гръб, хвани пудовката с две ръце над гърдите, лактите са леко свити.',
      'Спусни я бавно зад главата, докато ръцете се изпънат назад, без да извиваш кръста.',
      'Върни я над гърдите със стягане на гърба и корема.',
    ],
    en: [
      'Lie on your back and hold the kettlebell with both hands over your chest, elbows slightly bent.',
      'Lower it slowly behind your head without arching the lower back.',
      'Bring it back over the chest by tightening the back and core.',
    ],
    sources: [
      { text: 'ExRx.net – Dumbbell Pullover', url: 'https://exrx.net/WeightExercises/PectoralSternal/DBPullover' },
    ],
  },
  kb_halo: {
    bg: [
      'Дръж пудовката за рогата пред гърдите, дъното е нагоре.',
      'Обиколи бавно главата с нея – покрай едното рамо, зад тила и обратно пред гърдите.',
      'Коремът и седалището са стегнати, тялото не се люлее; смени посоката.',
    ],
    en: [
      'Hold the kettlebell by the horns at your chest, bottom up.',
      'Slowly circle it around your head – past one shoulder, behind the head and back to the chest.',
      "Keep the core and glutes tight so the body doesn't sway; switch direction.",
    ],
    sources: [
      {
        text: 'ACE Exercise Library – Halo',
        url: 'https://www.acefitness.org/resources/everyone/exercise-library/394/halo/',
      },
    ],
  },
  russian_twist: {
    bg: [
      'Седни, свий коленете и наклони торса назад с прав гръб.',
      'Завърти раменете и ръцете (или пудовката) към едната страна, после към другата.',
      'Движението идва от торса, не само от ръцете; за по-трудно повдигни стъпалата.',
    ],
    en: [
      'Sit, bend your knees and lean back with a straight back.',
      'Rotate the shoulders and hands (or the kettlebell) to one side, then the other.',
      'The movement comes from the trunk, not just the arms; lift the feet to make it harder.',
    ],
  },
  kb_windmill: {
    bg: [
      'Вдигни пудовката над главата с изпъната ръка, стъпалата са широко и леко обърнати.',
      'Погледът е към пудовката; избутай таза настрани и се наведи към другия крак.',
      'Плъзни свободната ръка по крака надолу, ръката с пудовката остава вертикална.',
      'Изправи се бавно и смени страната.',
    ],
    en: [
      'Press the kettlebell overhead with a straight arm, feet wide and slightly turned.',
      'Eyes on the bell; push the hips out to the side and bend towards the other foot.',
      'Slide the free hand down the leg while the bell arm stays vertical.',
      'Stand up slowly and switch sides.',
    ],
    sources: [
      { text: 'ExRx.net – Kettlebell Windmill', url: 'https://exrx.net/WeightExercises/Kettlebell/KBWindmill' },
      {
        text: 'ACE Exercise Library – High Windmill',
        url: 'https://www.acefitness.org/resources/everyone/exercise-library/386/high-windmill/',
      },
    ],
  },
  kb_plank_pull_through: {
    bg: [
      'Застани в планк на изпънати ръце, пудовката е до едната ти ръка, малко зад нея.',
      'С другата ръка издърпай пудовката под тялото на другата страна.',
      'Тазът не се върти и не се повдига – тялото остава в права линия.',
      'Редувай страните.',
    ],
    en: [
      'Get into a high plank with the kettlebell just beside and behind one hand.',
      'Reach under with the other hand and drag the bell to the other side.',
      'Keep the hips from rotating or rising – the body stays in a straight line.',
      'Alternate sides.',
    ],
  },
  kb_suitcase_carry: {
    bg: [
      'Вдигни пудовката с една ръка, като при мъртва тяга, с прав гръб.',
      'Ходи бавно с изправен торс – не се накланяй към тежестта.',
      'Раменете са назад и надолу, коремът – стегнат; смени ръката.',
    ],
    en: [
      'Pick the kettlebell up in one hand like a deadlift, back flat.',
      "Walk slowly standing tall – don't lean towards the weight.",
      'Shoulders back and down, core braced; switch hands.',
    ],
    sources: [
      {
        text: 'ACE Exercise Library – Suitcase Carry',
        url: 'https://www.acefitness.org/resources/everyone/exercise-library/389/suitcase-carry/',
      },
    ],
  },
  kb_farmer_walk: {
    bg: [
      'Вдигни по една пудовка във всяка ръка с прав гръб.',
      'Ходи с къси, стабилни крачки, торсът е изправен.',
      'Раменете са назад и надолу, хватът е здрав, коремът – стегнат.',
    ],
    en: [
      'Pick up a kettlebell in each hand with a flat back.',
      'Walk with short, steady steps, torso tall.',
      'Shoulders back and down, firm grip, core braced.',
    ],
    sources: [
      { text: "ExRx.net – Kettlebell Farmer's Walk", url: 'https://exrx.net/WeightExercises/Kettlebell/KBFarmersWalk' },
      {
        text: "ACE Exercise Library – Farmer's Carry",
        url: 'https://www.acefitness.org/resources/everyone/exercise-library/359/farmer-s-carry/',
      },
    ],
  },
  kb_turkish_get_up: {
    bg: [
      'Легни по гръб, избутай пудовката нагоре с една ръка; кракът от същата страна е свит.',
      'Погледът е към пудовката; надигни се на лакът, после на дланта.',
      'Повдигни таза, прибери другия крак под себе си на коляно и се изправи от напад.',
      'Върни се надолу по същия път, бавно; ръката с пудовката остава изпъната.',
    ],
    en: [
      'Lie on your back and press the kettlebell up with one arm; the same-side leg is bent.',
      'Eyes on the bell; come up onto the elbow, then the hand.',
      'Lift the hips, sweep the other leg under onto the knee and stand up from the lunge.',
      'Reverse the steps slowly; the bell arm stays straight.',
    ],
    sources: [
      {
        text: 'ExRx.net – Kettlebell Turkish Get-up',
        url: 'https://exrx.net/WeightExercises/Kettlebell/KBTurkishGetup',
      },
      {
        text: 'ACE Exercise Library – Turkish Get-up',
        url: 'https://www.acefitness.org/resources/everyone/exercise-library/388/turkish-get-up/',
      },
    ],
  },
  kb_clean: {
    bg: [
      'Започни като при мах с една ръка: пудовката е между краката, гърбът е прав.',
      'Изпъни рязко таза и дръпни пудовката близо до тялото.',
      'Завърти ръката под нея и я „хвани“ пред гърдите, отвън на предмишницата, без да удря китката.',
      'Върни я надолу между краката и повтори.',
    ],
    en: [
      'Start like a one-arm swing: the bell between your legs, back flat.',
      'Snap the hips and pull the bell up close to the body.',
      'Rotate the hand under it and catch it at the chest on the outside of the forearm, without it banging the wrist.',
      'Drop it back between the legs and repeat.',
    ],
    sources: [{ text: 'ExRx.net – Kettlebell Clean', url: 'https://exrx.net/WeightExercises/Kettlebell/KBClean' }],
  },
  kb_thruster: {
    bg: [
      'Дръж пудовката (или две) пред гърдите, стъпалата са на ширина на раменете.',
      'Клекни с прав гръб и гърди нагоре.',
      'Изправи се рязко и с този тласък избутай пудовката над главата в едно движение.',
      'Спусни я пред гърдите и започни следващия клек.',
    ],
    en: [
      'Hold the kettlebell (or two) at the chest, feet shoulder-width.',
      'Squat with a flat back and chest up.',
      'Stand up explosively and use that drive to press the bell overhead in one movement.',
      'Lower it to the chest and go straight into the next squat.',
    ],
  },
  kb_snatch: {
    bg: [
      'Започни като при мах с една ръка, гърбът е прав.',
      'Изпъни рязко таза и дръпни пудовката нагоре близо до тялото.',
      'Пъхни ръката под нея и я завърши над главата с изпъната ръка – без удар в предмишницата.',
      'Свали я контролирано между краката; учи го с лека тежест.',
    ],
    en: [
      'Start like a one-arm swing with a flat back.',
      'Snap the hips and pull the bell up close to the body.',
      'Punch the hand through and finish overhead with a straight arm – no bang on the forearm.',
      'Bring it back down between the legs under control; learn it with a light bell.',
    ],
    sources: [{ text: 'ExRx.net – Kettlebell Snatch', url: 'https://exrx.net/WeightExercises/Kettlebell/KBSnatch' }],
  },
  // 1.6.3 gym machines (no illustrations; YouTube search link, ExRx where checked)
  leg_extension: {
    bg: [
      'Седни на уреда. Гърбът е опрян в облегалката, а коленете са на оста на въртене.',
      'Валякът е точно над глезените, не върху тях.',
      'Изпъни краката контролирано, без да заключваш коленете в горна точка.',
      'Спусни тежестта бавно, докато коленете са свити около 90°.',
    ],
    en: [
      'Sit on the machine. Back against the pad, knees in line with the pivot.',
      'The pad sits just above the ankles, not on them.',
      'Extend the legs under control and do not lock the knees at the top.',
      'Lower the weight slowly until the knees are at about 90°.',
    ],
    sources: [
      { text: 'ExRx.net – Lever Leg Extension', url: 'https://exrx.net/WeightExercises/Quadriceps/LVLegExtension' },
    ],
  },
  seated_ab_crunch: {
    bg: [
      'Седни и закрепи подбедриците под валяка. Хвани дръжките до раменете или над главата, според уреда.',
      'Стегни корема и сгъни трупа напред, сякаш сближаваш ребрата към таза.',
      'Не дърпай с ръцете и не дърпай врата.',
      'Върни се бавно в изходна позиция, без да отпускаш корема.',
    ],
    en: [
      'Sit and hook the shins under the pad. Hold the handles at the shoulders or overhead, depending on the machine.',
      'Brace the core and curl the torso forward, bringing the ribs towards the hips.',
      'Do not pull with the arms or yank the neck.',
      'Return slowly to the start and keep the core tight.',
    ],
    sources: [
      {
        text: 'ExRx.net – Lever Seated Crunch',
        url: 'https://exrx.net/WeightExercises/RectusAbdominis/LVSeatedCrunch',
      },
    ],
  },
  hip_abductor: {
    bg: [
      'Седни на уреда и постави външната страна на бедрата към подложките. Гърбът е опрян.',
      'Разтвори краката навън срещу съпротивлението, с движение от тазобедрената става.',
      'Задръж за момент в крайна точка, без да извиваш кръста.',
      'Върни краката бавно, без да удряш тежестите.',
    ],
    en: [
      'Sit on the machine with the outer thighs against the pads and your back supported.',
      'Open the legs against the resistance from the hips.',
      'Pause briefly at the end without arching the lower back.',
      'Bring the legs back slowly and do not let the plates slam.',
    ],
    sources: [
      {
        text: 'ExRx.net – Lever Seated Hip Abduction',
        url: 'https://exrx.net/WeightExercises/HipAbductor/LVSeatedHipAbduction',
      },
    ],
  },
  hip_adductor: {
    bg: [
      'Седни на уреда и постави вътрешната страна на бедрата към подложките.',
      'Събери краката едно към друго срещу съпротивлението, с движение от тазобедрената става.',
      'Не помагай с трупа и не отлепяй кръста от облегалката.',
      'Разтвори краката бавно до изходната позиция.',
    ],
    en: [
      'Sit on the machine with the inner thighs against the pads.',
      'Bring the legs together against the resistance from the hips.',
      'Do not lean the torso or lift the lower back off the pad.',
      'Open the legs slowly back to the start.',
    ],
    sources: [
      {
        text: 'ExRx.net – Lever Seated Hip Adduction',
        url: 'https://exrx.net/WeightExercises/HipAdductors/LVSeatedHipAdduction',
      },
    ],
  },
  // 1.6.3: coach cues for illustrated library exercises (shown above the detailed technique)
  lying_leg_curl: {
    bg: [
      'Легни по корем на уреда. Коленете са на оста на въртене, а тазът е притиснат към пейката.',
      'Валякът е малко над петите, не върху ахилесовото сухожилие.',
      'Сгъни коленете и изтегли валяка към седалището контролирано, до над 90°.',
      'Спусни бавно, докато коленете почти се изпънат. Кръстът не се извива.',
    ],
    en: [
      'Lie face down on the machine. Knees in line with the pivot, hips pressed into the pad.',
      'The pad sits just above the heels, not on the Achilles tendon.',
      'Curl the pad towards the glutes under control, past 90°.',
      'Lower slowly until the knees are almost straight. Do not arch the lower back.',
    ],
    sources: [
      { text: 'ExRx.net – Lever Lying Leg Curl', url: 'https://exrx.net/WeightExercises/Hamstrings/LVLyingLegCurl' },
    ],
  },
  hip_thrust: {
    bg: [
      'Горната част на гърба е на ръба на пейката, а тежестта е върху таза.',
      'Цялото стъпало е на пода, а подбедриците са вертикални в горна точка.',
      'Избутай таза нагоре, докато раменете, тазът и коленете са в линия.',
      'Ребрата са прибрани, кръстът не се извива. Спусни контролирано.',
    ],
    en: [
      'Upper back on the edge of the bench, the weight across the hips.',
      'Feet flat on the floor, shins vertical at the top.',
      'Drive the hips up until shoulders, hips and knees are in line.',
      'Ribs down, no arching of the lower back. Lower under control.',
    ],
    sources: [
      { text: 'ExRx.net – Barbell Hip Thrust', url: 'https://exrx.net/WeightExercises/GluteusMaximus/BBHipThrust' },
    ],
  },
  romanian_deadlift: {
    bg: [
      'Движението е панта в таза: тазът назад, коленете леко свити, гърбът прав.',
      'Щангата остава плътно до краката през цялото движение.',
      'Спускай, докато усетиш разтягане в задното бедро, не до пода на всяка цена.',
      'Погледът е надолу и леко напред. Изправи се с тласък от таза.',
    ],
    en: [
      'Hinge at the hips: hips back, soft knees, flat back.',
      'Keep the bar close to the legs throughout.',
      'Lower until you feel a hamstring stretch, not all the way to the floor at all costs.',
      'Look down and slightly forward. Stand up by driving the hips.',
    ],
    sources: [
      {
        text: 'ACE Exercise Library – Romanian Deadlift',
        url: 'https://www.acefitness.org/resources/everyone/exercise-library/317/romanian-deadlift/',
      },
    ],
  },
  leg_press: {
    bg: [
      'Гърбът и седалището са опрени в облегалката през цялото време.',
      'Стъпалата са в средата на платформата, а коленете следват пръстите.',
      'Спусни, докато коленете са около 90°. Бедрата не притискат гърдите.',
      'Избутай, без да заключваш коленете горе.',
    ],
    en: [
      'Back and hips stay against the pad throughout.',
      'Feet mid-platform, knees tracking over the toes.',
      'Lower until the knees are at about 90°. Thighs should not press into the chest.',
      'Press out without locking the knees at the top.',
    ],
    sources: [
      { text: 'ExRx.net – Sled 45° Leg Press', url: 'https://exrx.net/WeightExercises/Quadriceps/SL45LegPress' },
    ],
  },
  cable_kickback: {
    bg: [
      'Маншетът е на глезена, закачен за долната макара. Хвани машината за опора.',
      'Торсът е почти неподвижен, с лек наклон напред, а опорното коляно е меко.',
      'Изпъни крака назад от таза, без да извиваш кръста.',
      'Върни бавно и контролирано, без да се люлееш.',
    ],
    en: [
      'Ankle cuff on the low pulley. Hold the machine for support.',
      'Keep the torso nearly still with a slight lean, stance knee soft.',
      'Extend the leg back from the hip without arching the lower back.',
      'Return slowly and do not swing.',
    ],
    sources: [
      {
        text: 'ExRx.net – Cable Glute Kickback',
        url: 'https://exrx.net/WeightExercises/GluteusMaximus/CBGluteKickback',
      },
    ],
  },
  lat_pulldown: {
    bg: [
      'Хватът е широк, гърдите са напред, а наклонът назад е лек и постоянен.',
      'Дръпни лоста пред лицето към горната част на гърдите, не зад врата.',
      'Лактите сочат надолу. Прибери ги към тялото в долна точка.',
      'Горе ръцете се изпъват контролирано.',
    ],
    en: [
      'Wide grip, chest up, a slight steady lean back.',
      'Pull the bar in front of the face to the upper chest, not behind the neck.',
      'Elbows point down. Draw them in at the bottom.',
      'Extend the arms under control at the top.',
    ],
    sources: [
      {
        text: 'ACE Exercise Library – Seated Lat Pulldown',
        url: 'https://www.acefitness.org/resources/everyone/exercise-library/158/seated-lat-pulldown/',
      },
    ],
  },
  seated_cable_row: {
    bg: [
      'Седни с леко свити колене и стъпала опрени на платформата. Гърбът е прав.',
      'Дръпни към корема, лактите близо до тялото, а лопатките се събират в края.',
      'Торсът остава почти неподвижен, без люлеене напред-назад.',
      'Върни бавно, без тежестта да дърпа раменете напред.',
    ],
    en: [
      'Sit with soft knees and feet on the platform. Keep a flat back.',
      'Pull towards the belly, elbows close, shoulder blades together at the end.',
      'The torso stays nearly still – no rocking.',
      'Return slowly so the weight does not pull the shoulders forward.',
    ],
    sources: [{ text: 'ExRx.net – Cable Seated Row', url: 'https://exrx.net/WeightExercises/BackGeneral/CBSeatedRow' }],
  },
  db_bench_press: {
    bg: [
      'Легни на пейката. Стъпалата са на пода, лопатките са прибрани, кръстът не се извива прекалено.',
      'Горе дъмбелите са над раменете, без да се удрят един в друг.',
      'Спусни до гърдите с лакти около 45°, предмишниците са вертикални.',
      'Избутай контролирано. Китките са прави.',
    ],
    en: [
      'Lie on the bench. Feet on the floor, shoulder blades tucked, no excessive arch.',
      'At the top the dumbbells are over the shoulders and do not clang together.',
      'Lower to the chest with elbows at about 45°, forearms vertical.',
      'Press under control. Keep the wrists straight.',
    ],
    sources: [
      { text: 'ExRx.net – Dumbbell Bench Press', url: 'https://exrx.net/WeightExercises/PectoralSternal/DBBenchPress' },
    ],
  },
  biceps_curl: {
    bg: [
      'Застани изправено, лактите са до тялото и не се движат напред-назад.',
      'Сгъни дъмбелите нагоре, докато дланите сочат нагоре в горна точка.',
      'Спускай бавно до пълна амплитуда, без люлеене на трупа.',
      'Китките са неутрални, без да се огъват назад.',
    ],
    en: [
      'Stand tall, elbows by the sides and still.',
      'Curl the dumbbells up until the palms face up at the top.',
      'Lower slowly through a full range and do not swing the torso.',
      'Keep the wrists neutral, not bent back.',
    ],
    sources: [{ text: 'ExRx.net – Dumbbell Curl', url: 'https://exrx.net/WeightExercises/Biceps/DBCurl' }],
  },
  triceps_pushdown: {
    bg: [
      'Лактите са до тялото и неподвижни. Торсът е с лек наклон напред.',
      'Изпъни ръцете надолу докрай, без да „падаш“ върху лоста.',
      'Върни нагоре, докато предмишниците са близо до рамото.',
      'Китките са в линия с предмишницата.',
    ],
    en: [
      'Elbows by the sides and still. Slight lean forward.',
      'Extend the arms all the way down without leaning on the bar.',
      'Return until the forearms are close to the upper arm.',
      'Wrists in line with the forearms.',
    ],
    sources: [{ text: 'ExRx.net – Cable Pushdown', url: 'https://exrx.net/WeightExercises/Triceps/CBPushdown' }],
  },
  push_up: {
    bg: [
      'Ръцете са под раменете, малко по-широко от тях.',
      'Тялото е в права линия: тазът нито увисва, нито се вдига.',
      'Спусни с лакти около 45° от тялото, докато гърдите са близо до пода.',
      'Изпъни ръцете горе. Коремът е стегнат през цялото време.',
    ],
    en: [
      'Hands under the shoulders, a little wider than them.',
      'The body is a straight line: hips neither sag nor pike.',
      'Lower with elbows at about 45° until the chest is close to the floor.',
      'Lock the arms out at the top. Keep the core tight throughout.',
    ],
    sources: [{ text: 'ExRx.net – Push-up', url: 'https://exrx.net/WeightExercises/PectoralSternal/BWPushup' }],
  },
  glute_bridge: {
    bg: [
      'Легни по гръб, петите са близо до седалището, натискът е през петите.',
      'Избутай таза нагоре, докато раменете, тазът и коленете са в линия.',
      'Коремът е стегнат, кръстът не се извива.',
      'Коленете остават над стъпалата, без да се разтварят или събират.',
    ],
    en: [
      'Lie on your back, heels close to the hips, press through the heels.',
      'Drive the hips up until shoulders, hips and knees are in line.',
      'Brace the core and do not arch the lower back.',
      'Knees stay over the feet, not caving in or flaring out.',
    ],
    sources: [
      {
        text: 'ACE Exercise Library – Glute Bridge',
        url: 'https://www.acefitness.org/resources/everyone/exercise-library/49/glute-bridge/',
      },
    ],
  },
  bodyweight_squat: {
    bg: [
      'Застани с крака около ширината на раменете, пръстите леко навън, ръцете напред за баланс.',
      'Спускай таза назад и надолу, петите остават на пода, гърбът е прав.',
      'Коленете следват пръстите. Долу бедрата са около успоредни на пода.',
      'Изправи се, без да заключваш коленете рязко.',
    ],
    en: [
      'Stand about shoulder-width, toes slightly out, arms forward for balance.',
      'Sit the hips back and down, heels down, flat back.',
      'Knees track over the toes. At the bottom the thighs are about parallel to the floor.',
      'Stand up without snapping the knees into a lock.',
    ],
    sources: [{ text: 'ExRx.net – Squat', url: 'https://exrx.net/WeightExercises/Quadriceps/BWSquat' }],
  },
  plank: {
    bg: [
      'Лактите са под раменете, предмишниците са на пода.',
      'Тялото е в права линия от главата до петите, коленете са изпънати.',
      'Стегни корема и седалището, без тазът да увисва или да се вдига.',
      'Вратът е неутрален, погледът е към пода. Дишай спокойно.',
    ],
    en: [
      'Elbows under the shoulders, forearms on the floor.',
      'A straight line from head to heels, knees straight.',
      'Brace the core and glutes so the hips neither sag nor pike.',
      'Neutral neck, look at the floor. Breathe steadily.',
    ],
    sources: [{ text: 'ExRx.net – Front Plank', url: 'https://exrx.net/WeightExercises/RectusAbdominis/BWFrontPlank' }],
  },
  dead_bug: {
    bg: [
      'Легни по гръб. Коленете са над таза под 90°, ръцете са над раменете.',
      'Кръстът е притиснат към пода през цялото време.',
      'Изпъни противоположна ръка и крак бавно, докато петата е близо до пода.',
      'Върни и смени страната. Ако кръстът се отлепи, намаля амплитудата.',
    ],
    en: [
      'Lie on your back. Knees over the hips at 90°, arms over the shoulders.',
      'Keep the lower back pressed into the floor throughout.',
      'Slowly extend the opposite arm and leg until the heel is close to the floor.',
      'Return and switch sides. If the back lifts, shorten the range.',
    ],
    sources: [
      {
        text: 'ACE Exercise Library – Supine Dead Bug',
        url: 'https://www.acefitness.org/resources/everyone/exercise-library/147/supine-dead-bug/',
      },
    ],
  },
  // 1.6.5: seated leg curl (the coach's video from Ralitsa), three Matrix machines and TRX
  seated_leg_curl: {
    bg: [
      'Нагласи облегалката така, че коленете да са на оста на въртене.',
      'Валякът е над петите, а горният валяк притиска бедрата над коленете.',
      'Сгъни коленете и придърпай валяка под седалката, без да се надигаш от седалката.',
      'Върни бавно, без да изпъваш рязко коленете.',
    ],
    en: [
      'Set the back pad so the knees line up with the pivot.',
      'The lower pad sits above the heels and the thigh pad holds the thighs above the knees.',
      'Bend the knees and pull the pad under the seat without lifting off the seat.',
      'Return slowly without snapping the knees straight.',
    ],
    video: yt('0_0Snw1ibRQ'),
    sources: [
      { text: 'ExRx.net – Lever Seated Leg Curl', url: 'https://exrx.net/WeightExercises/Hamstrings/LVSeatedLegCurl' },
    ],
  },
  assisted_pull_up: {
    bg: [
      'Избери помощта с щифта: килограмите тук са помощта на машината, а не тежест.',
      'Коленичи или стъпи на платформата и хвани дръжките малко по-широко от раменете.',
      'Издърпай се, докато брадичката мине над дръжките, като сваляш лопатките надолу.',
      'Спусни се бавно до изпънати ръце. По-малко килограми помощ значи повече сила.',
    ],
    en: [
      'Pick the help with the pin: the kg here is the machine’s assistance, not a load.',
      'Kneel or stand on the platform and hold the handles a little wider than the shoulders.',
      'Pull up until the chin clears the handles, drawing the shoulder blades down.',
      'Lower slowly to straight arms. Less assistance means more strength.',
    ],
    sources: [
      {
        text: 'ExRx.net – Machine-assisted Pull-up',
        url: 'https://exrx.net/WeightExercises/LatissimusDorsi/AsPullupOpenKneeling',
      },
    ],
  },
  machine_lateral_raise: {
    bg: [
      'Нагласи седалката така, че раменете да са на оста на уреда.',
      'Опри лактите или ръцете във възглавничките отстрани.',
      'Повдигни ръцете встрани до височината на раменете, без да вдигаш раменете към ушите.',
      'Спусни бавно и контролирано.',
    ],
    en: [
      'Set the seat so the shoulders line up with the machine pivot.',
      'Rest the elbows or arms against the side pads.',
      'Raise the arms out to shoulder height without shrugging.',
      'Lower slowly and under control.',
    ],
    sources: [
      {
        text: 'ExRx.net – Lever Isolateral Lateral Raise',
        url: 'https://exrx.net/WeightExercises/DeltoidLateral/LVLateralRaise',
      },
    ],
  },
  machine_shoulder_press: {
    bg: [
      'Нагласи седалката така, че дръжките да са малко над раменете.',
      'Гърбът е опрян в облегалката, коремът е стегнат.',
      'Избутай дръжките нагоре, без да заключваш лактите.',
      'Спусни бавно до височината на раменете.',
    ],
    en: [
      'Set the seat so the handles are slightly above the shoulders.',
      'Keep the back against the pad and the core braced.',
      'Press the handles up without locking the elbows.',
      'Lower slowly to shoulder height.',
    ],
    sources: [
      {
        text: 'ExRx.net – Lever Shoulder Press',
        url: 'https://exrx.net/WeightExercises/DeltoidAnterior/LVShoulderPress',
      },
    ],
  },
  machine_chest_press: {
    bg: [
      'Нагласи седалката така, че дръжките да са на височината на средата на гърдите.',
      'Опри гърба и лопатките в облегалката.',
      'Избутай дръжките напред, без да заключваш лактите.',
      'Върни бавно, докато усетиш леко разтягане в гърдите.',
    ],
    en: [
      'Set the seat so the handles are at mid-chest height.',
      'Keep the back and shoulder blades against the pad.',
      'Push the handles forward without locking the elbows.',
      'Return slowly until you feel a light stretch in the chest.',
    ],
    sources: [
      { text: 'ExRx.net – Lever Chest Press', url: 'https://exrx.net/WeightExercises/PectoralSternal/LVChestPress' },
    ],
  },
  trx_push_up: {
    bg: [
      'Пъхни стъпалата в примките на лентите, на около 30 см от пода.',
      'Застани в права опора на дланите, тялото е права линия.',
      'Спусни гърдите към пода и избутай нагоре, без да провисваш в кръста.',
    ],
    en: [
      'Put the feet in the TRX foot cradles, about 30 cm off the floor.',
      'Hold a high plank on the hands with the body in a straight line.',
      'Lower the chest towards the floor and push back up without sagging the hips.',
    ],
    sources: [
      {
        text: 'ACE Exercise Library – TRX Suspended Push-up',
        url: 'https://www.acefitness.org/resources/everyone/exercise-library/89/trx-reg-suspended-push-up/',
      },
    ],
  },
  trx_fly: {
    bg: [
      'Застани с лице от котвата, хвани дръжките с изпънати ръце пред гърдите.',
      'Наклони тялото напред, то остава права линия.',
      'Разтвори ръцете встрани с леко свити лакти и се спусни контролирано.',
      'Събери ръцете пред гърдите, за да се изправиш.',
    ],
    en: [
      'Face away from the anchor and hold the handles with straight arms in front of the chest.',
      'Lean forward with the body in a straight line.',
      'Open the arms out to the sides with soft elbows and lower under control.',
      'Bring the hands together in front of the chest to come back up.',
    ],
    sources: [
      { text: 'TRX Training – How to Do a TRX Chest Fly', url: 'https://www.trxtraining.com/blogs/news/trx-chest-fly' },
    ],
  },
  trx_dip: {
    bg: [
      'Хвани дръжките с изпънати ръце до тялото, лентите са скъсени.',
      'Свий коленете или ги опри на пода за помощ.',
      'Спусни тялото, като свиеш лактите назад до около 90°.',
      'Избутай се нагоре до изпънати ръце, без да вдигаш раменете.',
    ],
    en: [
      'Hold the handles with straight arms at your sides, straps shortened.',
      'Bend the knees or keep the feet on the floor for help.',
      'Lower by bending the elbows back to about 90°.',
      'Press back up to straight arms without shrugging.',
    ],
    sources: [{ text: 'TRX Training – TRX Dip', url: 'https://www.trxtraining.com/blogs/news/trx-dip' }],
  },
  trx_inverted_row: {
    bg: [
      'Хвани дръжките и се облегни назад с изпънати ръце, тялото е права линия.',
      'Колкото по-хоризонтално е тялото, толкова е по-трудно.',
      'Придърпай гърдите към дръжките, като събираш лопатките.',
      'Спусни се бавно до изпънати ръце.',
    ],
    en: [
      'Hold the handles and lean back with straight arms, body in a straight line.',
      'The more horizontal the body, the harder it gets.',
      'Pull the chest to the handles, squeezing the shoulder blades together.',
      'Lower slowly back to straight arms.',
    ],
    sources: [
      { text: 'ExRx.net – Suspended Inverted Row', url: 'https://exrx.net/WeightExercises/BackGeneral/STInvertedRow' },
    ],
  },
  trx_fallout: {
    bg: [
      'Застани с лице от котвата, хвани дръжките пред тялото с изпънати ръце.',
      'Стегни корема и седалището, тялото е права линия.',
      'Изпъни ръцете над главата и се наклони напред, без да провисваш в кръста.',
      'Върни ръцете надолу, за да се изправиш.',
    ],
    en: [
      'Face away from the anchor and hold the handles in front with straight arms.',
      'Brace the core and glutes, body in a straight line.',
      'Reach the arms overhead and lean forward without the lower back sagging.',
      'Pull the arms back down to return to standing.',
    ],
    sources: [{ text: 'Fit Father Project – TRX Fallout', url: 'https://www.fitfatherproject.com/trx-fallout/' }],
  },
  trx_biceps_curl: {
    bg: [
      'Застани с лице към котвата, хвани дръжките с длани нагоре и се облегни назад.',
      'Лактите са на височината на раменете, тялото е права линия.',
      'Сгъни лактите и придърпай дланите към челото, лактите не мърдат.',
      'Изпъни бавно ръцете.',
    ],
    en: [
      'Face the anchor, hold the handles palms up and lean back.',
      'Elbows at shoulder height, body in a straight line.',
      'Bend the elbows to bring the hands to the forehead, elbows stay still.',
      'Straighten the arms slowly.',
    ],
    sources: [{ text: 'ExRx.net – Suspended Arm Curl', url: 'https://exrx.net/WeightExercises/Brachialis/STArmCurl' }],
  },
  trx_single_leg_squat: {
    bg: [
      'Застани с лице към котвата, хвани дръжките с леко свити ръце.',
      'Повдигни единия крак пред себе си.',
      'Клекни на опорния крак, като изнасяш таза назад, коляното следва пръстите.',
      'Изправи се с натиск от петата, помагай си с ръцете само колкото е нужно.',
    ],
    en: [
      'Face the anchor and hold the handles with slightly bent arms.',
      'Lift one leg in front of you.',
      'Squat on the standing leg, hips back, knee in line with the toes.',
      'Stand up through the heel and use the arms only as much as needed.',
    ],
    sources: [
      {
        text: 'TRX Training – TRX Single-Leg Squat',
        url: 'https://www.trxtraining.com/blogs/news/trx-single-leg-squat',
      },
      {
        text: 'ACE – TRX Leg Exercises',
        url: 'https://www.acefitness.org/resources/everyone/blog/5931/trx-leg-exercises/',
      },
    ],
  },
  trx_hamstring_curl: {
    bg: [
      'Легни по гръб и пъхни петите в примките под котвата.',
      'Повдигни таза, тялото е права линия от раменете до петите.',
      'Придърпай петите към седалището, без да спускаш таза.',
      'Изпъни краката бавно.',
    ],
    en: [
      'Lie on your back with the heels in the cradles under the anchor.',
      'Lift the hips so the body is straight from shoulders to heels.',
      'Pull the heels towards the glutes without dropping the hips.',
      'Straighten the legs slowly.',
    ],
    sources: [
      {
        text: 'ACE Exercise Library – TRX Hamstrings Curl',
        url: 'https://www.acefitness.org/resources/everyone/exercise-library/86/trx-reg-hamstrings-curl/',
      },
      { text: 'TRX Training – TRX Hamstring Curl', url: 'https://www.trxtraining.com/blogs/news/trx-hamstring-curl' },
    ],
  },
  // the coach's videos for the library exercises of the home programs (they keep their
  // verified technique card; the video replaces the YouTube search link)
  back_squat: {
    bg: [
      'Лостът се движи вертикално над средата на стъпалото.',
      'Гърбът е неутрален: без подвиване на таза долу и без прекомерно извиване.',
      'Коленете следват пръстите, петите не се отлепят от пода.',
      'Тазът и раменете се издигат заедно, коремът е стегнат.',
    ],
    en: [
      'The bar travels vertically over mid-foot.',
      'Neutral back: no tucking at the bottom and no excessive arch.',
      'Knees track over the toes, heels stay down.',
      'Hips and shoulders rise together, core braced.',
    ],
    video: yt('6SX8fOZ2xSc'),
  },
  reverse_lunge: {
    bg: [
      'Направи дълга крачка назад, задното коляно стига почти до пода.',
      'Предното коляно е над глезена и сочи по посока на пръстите.',
      'Торсът е изправен, тежестта е главно на предния крак.',
      'Отблъсни се от предната пета и се върни в стоеж. Редувай страните.',
    ],
    en: [
      'Take a long step back, rear knee almost to the floor.',
      'Front knee over the ankle, pointing in line with the toes.',
      'Torso upright, most of the load on the front leg.',
      'Push through the front heel back to stand. Alternate sides.',
    ],
    video: yt('adbvywmfLpU'),
  },
  lateral_raise: {
    bg: [
      'Тежестите са леки, лактите са леко свити.',
      'Повдигай встрани само до нивото на раменете. Лактите водят движението.',
      'Китките са неутрални, без да се издигат по-високо от лактите.',
      'Торсът е изправен, без люлеене и без извиване на кръста.',
    ],
    en: [
      'Light weights, elbows slightly bent.',
      'Raise out to the sides only to shoulder height. The elbows lead.',
      'Neutral wrists, not higher than the elbows.',
      'Torso still, no swinging and no arching of the lower back.',
    ],
    video: yt('f7O4k88h-iQ'),
  },
  db_shoulder_press: {
    bg: [
      'Долу лактите са под китките, а дъмбелите са до раменете.',
      'Избутай нагоре, докато ръцете са изпънати над главата, без рязко заключване.',
      'Гърбът е опрян, коремът е стегнат, без накланяне назад.',
      'Лактите леко сочат напред. Спускай контролирано до раменете.',
    ],
    en: [
      'At the bottom, elbows under the wrists, dumbbells at the shoulders.',
      'Press up until the arms are straight overhead, without a hard lockout.',
      'Back supported, core braced, no leaning back.',
      'Elbows slightly forward. Lower under control to the shoulders.',
    ],
    video: yt('db5tTrvqYiU'),
  },
  bulgarian_split_squat: {
    bg: [
      'Задното стъпало е на пейката, пейката е около височината на коляното.',
      'Предната пета е на пода, коляното следва пръстите.',
      'Спускай, докато задното коляно е близо до пода. Торсът е изправен или с лек наклон напред.',
      'Избутай се от предната пета нагоре.',
    ],
    en: [
      'Rear foot on the bench, bench about knee height.',
      'Front heel down, knee tracking over the toes.',
      'Lower until the rear knee is close to the floor. Torso upright or a slight lean.',
      'Push up through the front heel.',
    ],
    video: yt('z3nkTqRcmHM'),
  },
};

/** Cues of an exercise (undefined when it has none). @param {string} id */
export const cuesOf = (id) => (Object.hasOwn(CUES, id) ? CUES[id] : undefined);
