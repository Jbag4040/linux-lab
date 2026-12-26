/* Linux Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// Phone and small-tablet behaviour. On a wide screen none of this runs: the outline, the lesson and the
// terminal all fit side by side. On a narrow one they cannot, so the lesson and the terminal become two
// panes you switch between, the outline becomes a drawer, and the terminal grows a strip of the keys that
// a phone keyboard hides (Tab, |, ~, / and the rest) so commands can be typed without digging through
// three keyboard layers. The terminal also follows the on-screen keyboard instead of hiding behind it.
const PHONE = '(max-width:820px),(max-width:1100px) and (max-height:520px)';
const $ = id => document.getElementById(id);

// The keys a Linux learner needs most and an iPhone or Android keyboard buries. 'key' sends a real key
// press to the input (the terminal already knows Tab and ArrowUp); 'ins' types a character at the cursor.
const KEYS = [
  { label: 'Tab', key: 'Tab', wide: true, hint: 'Complete' },
  { label: '↑', key: 'ArrowUp', hint: 'Previous command' },
  { label: '/', ins: '/' }, { label: '-', ins: '-' }, { label: '~', ins: '~' },
  { label: '|', ins: '|' }, { label: '>', ins: '>' }, { label: '*', ins: '*' },
  { label: '$', ins: '$' }, { label: '"', ins: '"' },
];

// Every element this layer drives. If the page is missing one (an index.html that did not travel with its
// scripts, say), the layer refuses to start rather than throwing half-way through and taking the rest of
// app.js down with it. The mobile layer is an enhancement; the app has to run without it.
const NEEDS = ['app', 'side', 'navback', 'in', 'minitask', 'out', 'keys', 'tabLesson', 'tabTerm', 'tabChapters', 'tabChaptersT', 'tabLessonT', 'tabTermT', 'navClose', 'dcloseT', 'nav', 'lesson'];

export function initMobile({ t }) {
  const missing = NEEDS.filter(id => !$(id));
  if (missing.length) throw new Error('index.html is missing: ' + missing.join(', '));
  const app = $('app'), aside = $('side'), back = $('navback'), input = $('in'), mini = $('minitask');
  const tabs = { lesson: $('tabLesson'), term: $('tabTerm') };
  const mq = matchMedia(PHONE);
  const sig = () => $('lesson').innerHTML;
  // Whether the task needs its expander. It can only be measured while the terminal pane is on screen:
  // in the lesson pane the whole terminal is display:none, where every height reads as zero.
  const measure = () => requestAnimationFrame(() => {
    if (mini.hidden || !mini.clientHeight) return;
    mini.classList.toggle('fits', mini.scrollHeight <= mini.clientHeight + 1);
  });
  let lastSig = null;

  // ---- panes
  const pane = () => app.dataset.pane;
  const setPane = (p, focus) => {
    app.dataset.pane = p;
    tabs.lesson.setAttribute('aria-pressed', String(p === 'lesson'));
    tabs.term.setAttribute('aria-pressed', String(p === 'term'));
    document.body.classList.toggle('termpane', p === 'term' && mq.matches && !app.hidden);
    if (p === 'lesson') tabs.lesson.classList.remove('nudge');
    if (p === 'term') {
      lastSig = sig();
      measure();
      if (focus && !input.disabled) input.focus({ preventScroll: true });
      $('out').scrollTop = $('out').scrollHeight;
    } else window.scrollTo({ top: 0 });
  };
  tabs.lesson.onclick = () => setPane('lesson');
  tabs.term.onclick = () => setPane('term', true);

  // ---- outline drawer
  const drawer = open => {
    aside.classList.toggle('open', open);
    if (open) setTimeout(() => aside.querySelector('[aria-current]')?.scrollIntoView({ block: 'center' }), 0);
    back.hidden = !open;
    $('tabChapters').setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('noscroll', open);
  };
  $('tabChapters').onclick = () => drawer(!aside.classList.contains('open'));
  back.onclick = () => drawer(false);
  $('navClose').onclick = () => drawer(false);
  mini.onclick = () => { if (!mini.classList.contains('fits')) mini.classList.toggle('open'); };
  // picking a lesson in the drawer should show that lesson, not leave you staring at the outline
  $('nav').addEventListener('click', e => { if (e.target.closest('button') && mq.matches) { drawer(false); setPane('lesson'); } });
  addEventListener('keydown', e => { if (e.key === 'Escape' && aside.classList.contains('open')) drawer(false); });

  // ---- the key strip
  $('keys').replaceChildren(...KEYS.map(k => {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = k.label; b.tabIndex = -1;
    if (k.wide) b.className = 'wide';
    if (k.hint) b.title = k.hint, b.setAttribute('aria-label', k.hint);
    // pointerdown, not click: the input must never lose focus, or the keyboard closes between taps
    b.addEventListener('pointerdown', e => {
      e.preventDefault();
      if (input.disabled) return;
      input.focus({ preventScroll: true });
      if (k.key) { input.dispatchEvent(new KeyboardEvent('keydown', { key: k.key, bubbles: true, cancelable: true })); return; }
      const a = input.selectionStart ?? input.value.length, z = input.selectionEnd ?? a;
      input.value = input.value.slice(0, a) + k.ins + input.value.slice(z);
      input.setSelectionRange(a + k.ins.length, a + k.ins.length);
    });
    return b;
  }));

  // ---- keep the terminal above the on-screen keyboard
  const vv = window.visualViewport;
  if (vv) {
    const sync = () => document.documentElement.style.setProperty('--vvh', Math.round(vv.height) + 'px');
    vv.addEventListener('resize', sync); vv.addEventListener('scroll', sync); sync();
  }

  // ---- leaving the workspace (menu, change user) must not leave the body locked
  new MutationObserver(() => { if (app.hidden) { drawer(false); document.body.classList.remove('termpane', 'noscroll'); } else setPane(pane()); })
    .observe(app, { attributes: true, attributeFilter: ['hidden'] });
  mq.addEventListener('change', () => { drawer(false); setPane(pane()); });

  return {
    // Called after every render: mirrors the lesson's task into the terminal pane, so the goal stays on
    // screen while you type, and marks the Lesson tab when the task changed while you were in the terminal.
    syncTask() {
      const task = document.querySelector('#lesson .task');
      if (!task) { mini.hidden = true; mini.innerHTML = ''; return; }
      const c = task.cloneNode(true), list = c.querySelector('ul');
      if (list) { // a scenario: show the stage being worked on, not the whole list
        const items = [...list.children], at = items.findIndex(li => !li.classList.contains('ok'));
        const n = items.filter(li => li.classList.contains('ok')).length;
        // the lesson's own heading ("Stages", "Objectives") is already translated: reuse it with a counter
        const head = (c.querySelector('b')?.textContent ?? '').replace(/:\s*$/, '');
        c.innerHTML = at < 0
          ? `<b>${head} ${items.length}/${items.length}</b> · ${t().mDone}`
          : `<b>${head} ${n + 1}/${items.length}</b> ${items[at].innerHTML}`;
      }
      mini.innerHTML = c.innerHTML;
      mini.hidden = false;
      mini.classList.remove('open');
      measure(); // a one-line task needs no expander; a five-line objective does
      // something moved in the lesson while you were typing: mark the tab so you know to look
      if (pane() === 'term') {
        if (lastSig !== null && sig() !== lastSig) tabs.lesson.classList.add('nudge');
        lastSig = sig();
      }
    },
    // The item was just completed. There is nothing left to type, and on a wide screen the lesson panel
    // would be right there showing what comes next, so bring the same thing into view on a narrow one.
    solved() {
      if (!mq.matches || pane() !== 'term') return;
      setPane('lesson');
      // land on what changed, not on the first paragraph of a long lesson
      requestAnimationFrame(() => document.querySelector('#lesson .task')?.scrollIntoView({ block: 'center' }));
    },
    labels() {
      $('tabLessonT').textContent = t().mLesson;
      $('tabTermT').textContent = t().mTerminal;
      $('tabChaptersT').textContent = t().mChapters;
      $('tabChapters').setAttribute('aria-label', t().mChapters);
      $('dcloseT').textContent = t().mChapters;
    },
  };
}
