/* Renders LESSON (content.js) and wires up the activities.

   Copied from /happy-sexy-millionaire/ and given two modes, the way /hank/
   has them, because Lewis wants this one both for class and for students
   reading alone:

   - 自學 (self-study) is what a student gets from the plain URL. The Chinese
     is shown, and the 中文 switch hides it when they want to test themselves.
     No teacher panel.
   - 教學 (teaching) is the house style below. Open /atomic-habits/#teach once
     on a device to make it the teacher's; the bar then shows a 自學／教學
     switch, so the student view can still be checked from the same laptop.

   Neither mode saves answers. The rules of the teaching half:

   - Nothing is scored and nothing is saved. A fresh load is a fresh lesson,
     which is what you want between two clients on the same laptop. The only
     things kept in localStorage are device settings: the chosen voice, the
     speed, and whether Chinese starts visible.
   - Chinese is hidden until it is asked for. Any English line can be tapped,
     or the 中文 switch in the bar reveals the lot.
   - Wrong answers do not accumulate anywhere. They wobble, explain themselves
     and stay open, because the answer is going to be discussed out loud.
   - The teacher panel is deliberately faint. It sits in the top bar and opens
     over the lesson rather than replacing it, so a discussion in progress is
     never lost.

   Two block types are new here and not in the wealth-habits renderer:
   `passage`, a reading text whose target words open a gloss where they stand,
   and `quiz`, a comprehension question that explains itself once answered.
*/

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

function text(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/* A handful of fields in content.js are written as HTML on purpose, because a
   usage note is unreadable without italics: the glossary definitions, the note
   bodies, and the `why` line under an answer. Those go in unescaped. Every
   other string goes through text(). */
function rich(s) {
  return String(s);
}

function el(html) {
  const t = document.createElement('template');
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
}

/* An English line with its Chinese held behind it. The 中 chip is the visible
   affordance; clicking anywhere in the block does the same thing. */
function pair(en, zh, cls = '') {
  if (!zh) return `<div class="pair ${cls}"><p class="en">${text(en)}</p></div>`;
  return `
    <div class="pair ${cls}" data-zh>
      <p class="en">${text(en)}<button class="zh-chip" title="顯示中文">中</button></p>
      <p class="zh">${text(zh)}</p>
    </div>`;
}

function speakBtn(sentence, cls = 'say') {
  return `<button class="${cls}" data-say="${text(sentence)}" title="Listen"
    aria-label="Listen">🔊</button>`;
}

/* Lists that hold `{ en, zh }` rather than bare English. Accept either, so the
   page never depends on both files being edited in the same breath. */
function bilingual(x) {
  return typeof x === 'string' ? { en: x, zh: '' } : x;
}

/* Fisher–Yates, used only to scramble the right-hand column of a matching
   exercise so the pairs are not sitting on the same row. */
function shuffled(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ---------------------------------------------------------------- blocks

let uid = 0;

/* Splits a passage paragraph on its {{target words}}, turning each one into a
   button and pushing the gloss it opens onto `found`. A word with no matching
   glossary entry falls back to ordinary text rather than throwing — a typo in
   content.js should cost you a highlight, not the page. */
function marked(en, glossary, found) {
  return en.split(/(\{\{[^}]+\}\})/).map((part) => {
    const m = part.match(/^\{\{([^}]+)\}\}$/);
    if (!m) return text(part);

    const entry = glossary.find((g) => g.term === m[1]);
    if (!entry) return text(m[1]);

    const id = `g${uid++}`;
    found.push({ id, entry });
    return `<button class="term" data-g="${id}" aria-expanded="false">${text(m[1])}</button>`;
  }).join('');
}

// What the 🔊 button should read out: the paragraph without its braces.
function plain(en) {
  return en.replace(/\{\{([^}]+)\}\}/g, '$1');
}

const BLOCKS = {
  lead: (b) => `<div class="lead">${pair(b.en, b.zh)}</div>`,

  // A pointer to another page in this site. Signage, so it is bilingual at all
  // times and never hides behind a chip.
  link: (b) => `
    <a class="cross" href="${text(b.href)}">
      <span class="cross-go" aria-hidden="true">→</span>
      <span class="cross-t">
        <span class="cross-en">${text(b.en)}</span>
        <span class="cross-zh">${text(b.zh)}</span>
        <span class="cross-note">${text(b.noteEn)}</span>
        <span class="cross-note cross-note-zh">${text(b.noteZh)}</span>
      </span>
    </a>`,

  passage: (b) => `
    <div class="reading">
      <h4 class="label"><span class="en">${text(b.en)}</span>
        <button class="zh-chip" title="顯示中文">中</button>
        <span class="zh">${text(b.zh)}</span></h4>
      <p class="hint">${text(b.hintEn)}<span class="hint-zh">${text(b.hintZh)}</span></p>
      ${b.paras.map((p) => {
        const found = [];
        const body = marked(p.en, b.glossary, found);
        return `
          <div class="para pair" data-zh>
            <p class="en">${body}${speakBtn(plain(p.en), 'say say-quiet')}
              <button class="zh-chip" title="顯示中文">中</button></p>
            ${found.map(({ id, entry }) => `
              <div class="gloss" id="${id}" hidden>
                <p class="gloss-w">${text(entry.term)}
                  <span class="gloss-zh">${text(entry.zh)}</span></p>
                <p class="gloss-def">${rich(entry.def)}</p>
              </div>`).join('')}
            <p class="zh">${text(p.zh)}</p>
          </div>`;
      }).join('')}
    </div>`,

  quiz: (b) => `
    <div class="activity quiz" data-act="quiz">
      <h4 class="label"><span class="en">${text(b.en)}</span>
        <button class="zh-chip" title="顯示中文">中</button>
        <span class="zh">${text(b.zh)}</span></h4>
      <p class="hint">${text(b.hintEn)}<span class="hint-zh">${text(b.hintZh)}</span></p>
      ${b.items.map((it, n) => `
        <div class="q" data-answer="${it.answer}">
          <div class="q-line pair" data-zh>
            <p class="en"><span class="gap-n">${n + 1}</span>
              <span class="q-text">${text(it.en)}
                <button class="zh-chip" title="顯示中文">中</button></span></p>
            <p class="zh">${text(it.zh)}</p>
          </div>
          <ul class="qopts">
            ${it.options.map((o, i) => `
              <li><button class="chip qopt" data-i="${i}">${text(o)}</button></li>`).join('')}
          </ul>
          <p class="why"><span class="en">${rich(it.why.en)}</span>
            <span class="zh">${rich(it.why.zh)}</span></p>
        </div>`).join('')}
    </div>`,

  quote: (b) => `
    <figure class="quote">
      <blockquote>
        <p class="en">${text(b.en)}${speakBtn(b.en, 'say say-quiet')}
          <button class="zh-chip" title="顯示中文">中</button></p>
        <p class="zh">${text(b.zh)}</p>
      </blockquote>
      <figcaption>— ${text(b.by)}</figcaption>
    </figure>`,

  summary: (b) => `
    <div class="summary pair" data-zh>
      <p class="en">${text(b.en)}${speakBtn(b.en, 'say say-quiet')}
        <button class="zh-chip" title="顯示中文">中</button></p>
      <p class="zh">${text(b.zh)}</p>
    </div>`,

  note: (b) => `
    <aside class="note">
      <h4><span class="en">${text(b.en)}</span>
        <button class="zh-chip" title="顯示中文">中</button>
        <span class="zh">${text(b.zh)}</span></h4>
      <div class="pair" data-zh>
        <p class="en">${rich(b.bodyEn)}</p>
        <p class="zh">${rich(b.bodyZh)}</p>
      </div>
    </aside>`,

  /* Collocation cards. English is face up; the Chinese and an example
     sentence are behind a tap, so the class can try the meaning first. */
  phrases: (b) => `
    <div class="phrases">
      <h4 class="label"><span class="en">${text(b.en)}</span>
        <button class="zh-chip" title="顯示中文">中</button>
        <span class="zh">${text(b.zh)}</span></h4>
      <ul class="cards">
        ${b.items.map((i) => `
          <li class="card" tabindex="0" role="button" aria-expanded="false">
            <p class="card-en">${text(i.en)}${speakBtn(i.en)}</p>
            <div class="card-back">
              <p class="card-zh">${text(i.zh)}</p>
              <p class="card-eg">${text(i.eg)}${speakBtn(i.eg, 'say say-quiet')}</p>
              ${i.egZh ? `<p class="card-eg-zh">${text(i.egZh)}</p>` : ''}
            </div>
          </li>`).join('')}
      </ul>
    </div>`,

  match: (b) => {
    const id = `m${uid++}`;
    const rights = shuffled(b.pairs.map((p, i) => ({ ...p, i })));
    return `
      <div class="activity match" data-act="match" id="${id}">
        <h4 class="label"><span class="en">${text(b.en)}</span>
          <button class="zh-chip" title="顯示中文">中</button>
          <span class="zh">${text(b.zh)}</span></h4>
        <p class="hint">${text(b.hintEn)}<span class="hint-zh">${text(b.hintZh)}</span></p>
        <div class="match-grid">
          <ul class="col col-a">
            ${b.pairs.map((p, i) => `
              <li><button class="chip" data-side="a" data-i="${i}">${text(p.a)}</button></li>`).join('')}
          </ul>
          <ul class="col col-b">
            ${rights.map((p) => `
              <li><button class="chip" data-side="b" data-i="${p.i}">${text(p.b)}</button></li>`).join('')}
          </ul>
        </div>
        <p class="tally"><span class="done">0</span> / ${b.pairs.length}</p>
      </div>`;
  },

  gap: (b) => `
    <div class="activity gaps" data-act="gap">
      <h4 class="label"><span class="en">${text(b.en)}</span>
        <button class="zh-chip" title="顯示中文">中</button>
        <span class="zh">${text(b.zh)}</span></h4>
      ${b.items.map((it, n) => {
        const [before, after] = text(it.text).split('___');
        return `
          <div class="gap" data-answer="${it.answer}">
            <div class="gap-line pair" ${it.textZh ? 'data-zh' : ''}>
              <p class="en"><span class="gap-n">${n + 1}</span>
                <span class="gap-text">${before}<span class="slot"></span>${after || ''}${
                  it.textZh ? '<button class="zh-chip" title="顯示中文">中</button>' : ''}</span></p>
              ${it.textZh ? `<p class="zh">${text(it.textZh)}</p>` : ''}
            </div>
            <ul class="opts">
              ${it.options.map((o, i) => `
                <li><button class="chip" data-i="${i}">${text(o)}</button></li>`).join('')}
            </ul>
            <p class="why"><span class="en">${rich(it.why.en)}</span>
              <span class="zh">${rich(it.why.zh)}</span></p>
          </div>`;
      }).join('')}
    </div>`,

  poll: (b) => `
    <div class="activity poll" data-act="poll">
      <h4 class="label"><span class="en">${text(b.en)}</span>
        <button class="zh-chip" title="顯示中文">中</button>
        <span class="zh">${text(b.zh)}</span></h4>
      <p class="hint">${text(b.hintEn)}<span class="hint-zh">${text(b.hintZh)}</span></p>
      ${b.items.map((i) => `
        <div class="poll-row">
          <div class="pair" data-zh>
            <p class="en">${text(i.en)}<button class="zh-chip" title="顯示中文">中</button></p>
            <p class="zh">${text(i.zh)}</p>
          </div>
          <div class="poll-btns" role="group">
            <button class="chip" data-v="agree">Agree<em>同意</em></button>
            <button class="chip" data-v="unsure">Not sure<em>不確定</em></button>
            <button class="chip" data-v="disagree">Disagree<em>不同意</em></button>
          </div>
        </div>`).join('')}
    </div>`,

  discuss: (b) => `
    <div class="discuss">
      <h4 class="label"><span class="en">${text(b.en)}</span>
        <button class="zh-chip" title="顯示中文">中</button>
        <span class="zh">${text(b.zh)}</span></h4>
      ${b.items.map((i) => `
        <div class="ask">
          <div class="pair" data-zh>
            <p class="en">${text(i.en)}${speakBtn(i.en, 'say say-quiet')}
              <button class="zh-chip" title="顯示中文">中</button></p>
            <p class="zh">${text(i.zh)}</p>
          </div>
          <button class="reveal" aria-expanded="false">Useful language 可用句型</button>
          <ul class="starters" hidden>
            ${i.starters.map(bilingual).map((s) => `
              <li><span class="en">${text(s.en)}${speakBtn(s.en, 'say say-quiet')}</span>
                ${s.zh ? `<span class="zh">${text(s.zh)}</span>` : ''}</li>`).join('')}
          </ul>
        </div>`).join('')}
    </div>`,

  task: (b) => `
    <div class="activity task" data-act="task">
      <h4 class="label"><span class="en">${text(b.en)}</span>
        <button class="zh-chip" title="顯示中文">中</button>
        <span class="zh">${text(b.zh)}</span></h4>
      <div class="pair task-how" data-zh>
        <p class="en">${text(b.instructionEn)}<button class="zh-chip" title="顯示中文">中</button></p>
        <p class="zh">${text(b.instructionZh)}</p>
      </div>
      <ul class="prompts">
        ${b.prompts.map((p) => `
          <li><button class="prompt">
            <span class="en">${text(p.en)}</span>
            <span class="zh">${text(p.zh)}</span>
          </button></li>`).join('')}
      </ul>
      ${b.checklist ? `
        <div class="checklist">
          <p class="checklist-head">Target phrases <em>目標片語</em>
            <span class="count"><span class="n">0</span> used 已使用</span></p>
          <ul>
            ${b.checklist.map(bilingual).map((c) => `
              <li><button class="tick"><span class="box"></span>
                <span class="tick-t"><span class="en">${text(c.en)}</span>
                ${c.zh ? `<span class="zh">${text(c.zh)}</span>` : ''}</span></button></li>`).join('')}
          </ul>
        </div>` : ''}
      ${b.frames ? `
        <div class="frames">
          <p class="checklist-head">Sentence frames <em>句型</em></p>
          <ul>
            ${b.frames.map(bilingual).map((f) => `
              <li><span class="en">${text(f.en)}${speakBtn(f.en, 'say say-quiet')}</span>
                ${f.zh ? `<span class="zh">${text(f.zh)}</span>` : ''}</li>`).join('')}
          </ul>
        </div>` : ''}
    </div>`,

  // ---- blocks for the slides ------------------------------------------

  /* The 1% chart. Drawn by drawCompound() below at the box's real size, so it
     stays sharp and readable from a phone to a projector. */
  compound: () => `
    <div class="compound">
      <div class="cmp-ctrl">
        <label for="cmpDays"><span class="en">Days</span> <span class="zh-inline">天數</span>
          <b class="cmp-n">365</b></label>
        <input type="range" id="cmpDays" min="1" max="365" value="365">
      </div>
      <div class="cmp-vals">
        <p><b class="cmp-up">37.78</b><span>1% better every day · 每天進步 1%</span></p>
        <p><b class="cmp-down">0.03</b><span>1% worse every day · 每天退步 1%</span></p>
      </div>
      <div class="cmp-fig"><svg class="cmp-svg" role="img"
        aria-label="1.01 to the power of n against 0.99 to the power of n"></svg></div>
      <p class="hint">Drag the slider. Both lines start at 1.
        <span class="hint-zh">拖動滑桿。兩條線的起點都是 1。</span></p>
    </div>`,

  loop: () => {
    const S = [
      ['Cue', '提示', 'Something you notice', '你注意到的東西', 'a dark room', '一個暗暗的房間'],
      ['Craving', '渴望', 'The prediction or desire', '預期或渴望', 'wanting to see', '想要看得見'],
      ['Response', '回應', 'The action you take', '你採取的行動', 'flipping the switch', '按下開關'],
      ['Reward', '獎賞', 'The feedback that closes the loop', '讓迴圈完整的回饋', 'the lights come on', '燈亮了'],
    ];
    return `
      <ol class="loop">
        ${S.map((s, i) => `
          <li class="pair" data-zh>
            <p class="en"><b>${i + 1}. ${s[0]}</b><button class="zh-chip" title="顯示中文">中</button><br>
              ${s[2]} <i>(e.g. ${s[4]})</i></p>
            <p class="zh"><b>${s[1]}</b>：${s[3]}（例：${s[5]}）</p>
          </li>`).join('')}
      </ol>
      <p class="hint">Read clockwise from the top left: 1 → 2 → 3 → 4 → back to 1.
        <span class="hint-zh">從左上開始順時針讀：1 → 2 → 3 → 4 → 回到 1。</span></p>`;
  },

  laws: () => {
    const L = [
      ['Cue', '提示', 'Make it obvious', '讓它顯而易見', 'Make it invisible', '讓它隱而不現'],
      ['Craving', '渴望', 'Make it attractive', '讓它有吸引力', 'Make it unattractive', '讓它毫無吸引力'],
      ['Response', '回應', 'Make it easy', '讓它輕而易舉', 'Make it difficult', '讓它困難無比'],
      ['Reward', '獎賞', 'Make it satisfying', '讓它令人滿足', 'Make it unsatisfying', '讓它令人不滿'],
    ];
    return `
      <div class="laws" data-act="laws">
        <div class="laws-tog" role="group" aria-label="Build or break">
          <button class="chip on" data-side="build">To build a good habit <em>建立好習慣</em></button>
          <button class="chip" data-side="break">To break a bad habit <em>戒除壞習慣</em></button>
        </div>
        <ol class="laws-rows">
          ${L.map((l, i) => `
            <li class="pair" data-zh>
              <span class="laws-n">Law ${i + 1}</span>
              <span class="laws-ph">${l[0]}<span class="zh-inline">${l[1]}</span></span>
              <p class="en"><span class="b">${l[2]}</span><span class="k">${l[4]}</span>
                <button class="zh-chip" title="顯示中文">中</button></p>
              <p class="zh"><span class="b">${l[3]}</span><span class="k">${l[5]}</span></p>
            </li>`).join('')}
        </ol>
      </div>`;
  },

  points: (b) => `
    <div class="points">
      <h4 class="label"><span class="en">${text(b.en)}</span>
        <button class="zh-chip" title="顯示中文">中</button>
        <span class="zh">${text(b.zh)}</span></h4>
      ${b.subEn ? pair(b.subEn, b.subZh, 'points-sub') : ''}
      <ul>
        ${b.items.map((i) => `
          <li class="pair" data-zh>
            <p class="en"><b>${text(i.k)}.</b> ${text(i.en)}${speakBtn(`${i.k}. ${i.en}`, 'say say-quiet')}
              <button class="zh-chip" title="顯示中文">中</button></p>
            <p class="zh"><b>${text(i.kz)}</b>：${text(i.zh)}</p>
          </li>`).join('')}
      </ul>
    </div>`,

  case: (b) => `
    <aside class="case">
      <h4><span class="en">${text(b.en)}</span>
        <button class="zh-chip" title="顯示中文">中</button>
        <span class="zh">${text(b.zh)}</span></h4>
      ${pair(b.storyEn, b.storyZh)}
      <div class="case-take">${pair(`Takeaway: ${b.takeEn}`, `重點：${b.takeZh}`)}</div>
    </aside>`,

  /* Hats, haircuts and tattoos on two axes. Plain HTML: each dot is placed by
     percentage, and its label sits beside it rather than on top. */
  scale: (b) => `
    <div class="points scale">
      <h4 class="label"><span class="en">${text(b.en)}</span>
        <button class="zh-chip" title="顯示中文">中</button>
        <span class="zh">${text(b.zh)}</span></h4>
      ${pair(b.subEn, b.subZh, 'points-sub')}
      <div class="scale-grid">
        <div class="scale-plot" aria-hidden="true">
          <span class="ax ax-y">Impact &amp; permanence ↑ <span class="zh-inline">影響與永久性</span></span>
          <span class="ax ax-x">Reversibility → <span class="zh-inline">可逆程度</span></span>
          ${b.items.map((i, n) => `
            <span class="dot d${n}" style="left:${i.x * 100}%;bottom:${i.y * 100}%">
              <i></i><b>${text(i.k)}</b></span>`).join('')}
        </div>
        <ul>
          ${b.items.map((i, n) => `
            <li class="pair d${n}" data-zh>
              <p class="en"><b>${text(i.k)}.</b> ${text(i.en)}<button class="zh-chip" title="顯示中文">中</button></p>
              <p class="zh"><b>${text(i.kz)}</b>：${text(i.zh)}</p>
            </li>`).join('')}
        </ul>
      </div>
      ${pair(b.footEn, b.footZh, 'scale-foot')}
    </div>`,
};

// ---------------------------------------------------------------- build

function buildCover() {
  const i = LESSON.intro;
  return `
    <header class="cover" id="top">
      <p class="kicker">${text(LESSON.kicker)}</p>
      <h1><span class="en">${text(LESSON.title)}</span>
        <button class="zh-chip" title="顯示中文">中</button>
        <span class="zh">${text(LESSON.titleZh)}</span></h1>
      ${pair(i.en, i.zh, 'cover-intro')}
      <div class="goals">
        ${pair(i.goalsEn, i.goalsZh, 'goals-intro')}
        <ul>
          ${i.goals.map((g) => `
            <li class="pair" data-zh>
              <p class="en">${text(g.en)}</p>
              <p class="zh">${text(g.zh)}</p>
            </li>`).join('')}
        </ul>
      </div>
      <p class="source">${text(LESSON.source.en)}
        <span class="zh">${text(LESSON.source.zh)}</span></p>
    </header>`;
}

/* A step. The heading is a button, so the fold works from the keyboard and
   announces itself; the body carries `.step-body` and is hidden by the `folded`
   class rather than the `hidden` attribute, so print can override it and unfold
   everything. */
function buildStep(s, open) {
  const blocks = s.blocks.map((b) => {
    const fn = BLOCKS[b.t];
    if (!fn) throw new Error(`Unknown block type "${b.t}" in step ${s.id}`);
    return fn(b);
  }).join('');

  return `
    <section class="step ${open ? '' : 'folded'}" id="${s.id}">
      <h2 class="step-head">
        <button class="step-btn" aria-expanded="${open}" aria-controls="body-${s.id}">
          <span class="n">${s.n}</span>
          <span class="titles"><span class="en">${text(s.en)}</span>
            <span class="zh">${text(s.zh)}</span></span>
          <span class="fold" aria-hidden="true"></span>
        </button>
      </h2>
      <div class="step-body" id="body-${s.id}">
        ${blocks}
      </div>
    </section>`;
}

function buildNav() {
  return `
    <nav class="toc" aria-label="Lesson steps">
      <p class="toc-head">Lesson 課程</p>
      <ul>
        <li><a href="#top" data-target="top"><span class="n">·</span>
          <span class="t"><span class="en">Start</span><span class="zh">開始</span></span></a></li>
        ${LESSON.steps.map((s) => `
          <li><a href="#${s.id}" data-target="${s.id}"><span class="n">${s.n}</span>
            <span class="t"><span class="en">${text(s.en)}</span>
            <span class="zh">${text(s.zh)}</span></span></a></li>`).join('')}
      </ul>
    </nav>`;
}

document.title = `${LESSON.title} · ${LESSON.titleZh}`;

$('#nav').appendChild(el(buildNav()));

const doc = $('#doc');
doc.appendChild(el(buildCover()));

/* Open the step named in the URL, or the first one. Unlike the notebook page,
   which opens its newest session, a lesson is worked through front to back — so
   the way in is step 1. A hash that matches nothing falls back to the same
   place, so an old link cannot land on a page with everything shut. */
const wanted = decodeURIComponent(location.hash.slice(1));
const steps = LESSON.steps;
const openId = steps.some((s) => s.id === wanted)
  ? wanted
  : (steps.length ? steps[0].id : '');

steps.forEach((s) => doc.appendChild(el(buildStep(s, s.id === openId))));

// ---------------------------------------------------------------- folding

function setFold(section, open) {
  section.classList.toggle('folded', !open);
  $('.step-btn', section).setAttribute('aria-expanded', String(open));
}

/* Two ways to open a step, and they mean different things.

   `openStep` is "take me to this one" — the contents list, the URL hash, and
   the link at the end of the lesson. It folds the others, so following a link
   lands on one step rather than on that step plus whatever happened to be open
   already.

   Tapping a heading is the other way, and it is deliberately additive: nothing
   else closes, so the passage can sit open above the gap fill that uses it. */
function openStep(id, sole = true) {
  const section = document.getElementById(id);
  // "#top" is the cover, and an unknown id is an old link — neither is a step,
  // and neither should fold the page down on its way past.
  if (!section || !section.classList.contains('step')) return null;
  if (sole) $$('.step').forEach((s) => { if (s !== section) setFold(s, false); });
  setFold(section, true);
  return section;
}

// ---------------------------------------------------------------- Chinese

const store = {
  get(k, fallback) {
    try { const v = localStorage.getItem(`ah.${k}`); return v === null ? fallback : v; }
    catch { return fallback; }
  },
  set(k, v) { try { localStorage.setItem(`ah.${k}`, v); } catch { /* private mode */ } },
};

const zhToggle = $('#zhToggle');

function setAllZh(on) {
  document.body.classList.toggle('zh-all', on);
  zhToggle.setAttribute('aria-pressed', String(on));
  $('#zhAll').checked = on;
}

// ---------------------------------------------------------------- modes

/* `#teach` is not an anchor. It makes this device the teacher's, once, and is
   stripped from the address bar so it is never copied on to a student. */
let TEACHER = store.get('teacher', '0') === '1';
if (location.hash === '#teach') {
  TEACHER = true;
  store.set('teacher', '1');
  store.set('mode', 'teach');
  history.replaceState(null, '', location.pathname + location.search);
}

let mode = 'self';

function setMode(m, remember) {
  mode = TEACHER ? m : 'self';
  document.body.classList.toggle('mode-teach', mode === 'teach');
  document.body.classList.toggle('mode-self', mode === 'self');
  if (remember) store.set('mode', mode);
  $$('#modeSeg button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mode === mode)));
  $('#modeSeg').hidden = !TEACHER;
  $('#panelToggle').hidden = mode !== 'teach';
  if (mode !== 'teach') setPanel(false);
  // 自學 opens with the Chinese showing; 教學 with it away.
  setAllZh(mode === 'self');
}

zhToggle.addEventListener('click', () => setAllZh(!document.body.classList.contains('zh-all')));

/* One click handler for the whole document. Every interactive part of the
   lesson is a button or a card inside it, so this stays in one place rather
   than being scattered across the block builders. */
doc.addEventListener('click', (e) => {
  const t = e.target;

  // ---- speak
  const say = t.closest('.say');
  if (say) { e.stopPropagation(); speak(say.dataset.say); return; }

  // ---- a link keeps its ordinary behaviour; one pointing at a step on this
  //      page opens it first, or the jump lands on a folded heading
  const a = t.closest('a');
  if (a) {
    const to = a.getAttribute('href') || '';
    if (to.startsWith('#')) openStep(decodeURIComponent(to.slice(1)));
    return;
  }

  // ---- fold / unfold a step
  const head = t.closest('.step-btn');
  if (head) {
    const section = head.closest('.step');
    setFold(section, section.classList.contains('folded'));
    return;
  }

  // ---- a target word in the reading passage
  const term = t.closest('.term');
  if (term) { e.stopPropagation(); setGloss(term, term.getAttribute('aria-expanded') !== 'true'); return; }

  // ---- reveal Chinese for one line
  const chip = t.closest('.zh-chip');
  if (chip) {
    e.stopPropagation();
    // Climb to the nearest ancestor that actually holds the Chinese, whatever
    // the block wrapped it in — a .pair, a heading, a blockquote.
    let host = chip.parentElement;
    while (host && !host.querySelector('.zh')) host = host.parentElement;
    if (host) host.classList.toggle('open');
    return;
  }
  const line = t.closest('.pair[data-zh]');
  if (line && !t.closest('button')) { line.classList.toggle('open'); return; }

  // ---- collocation card
  const card = t.closest('.card');
  if (card) {
    const open = card.classList.toggle('open');
    card.setAttribute('aria-expanded', String(open));
    return;
  }

  // ---- useful language
  const reveal = t.closest('.reveal');
  if (reveal) {
    const list = reveal.nextElementSibling;
    const open = list.hidden;
    list.hidden = !open;
    reveal.setAttribute('aria-expanded', String(open));
    return;
  }

  const btn = t.closest('button');
  if (!btn) return;

  const act = btn.closest('[data-act]');
  if (!act) return;

  const kind = act.dataset.act;
  if (kind === 'match') matchClick(act, btn);
  else if (kind === 'gap') gapClick(btn);
  else if (kind === 'quiz') quizClick(btn);
  else if (kind === 'poll') pickOne(btn);
  else if (kind === 'task') taskClick(act, btn);
  else if (kind === 'laws') lawsClick(act, btn);
});

// Cards are focusable, so keep them operable from the keyboard.
doc.addEventListener('keydown', (e) => {
  const card = e.target.closest('.card');
  if (card && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); card.click(); }
});

// ---------------------------------------------------------------- activities

function wobble(node) {
  node.classList.remove('no');
  void node.offsetWidth;   // restart the animation if it is already running
  node.classList.add('no');
  setTimeout(() => node.classList.remove('no'), 500);
}

// A glossed word and the card it opens, kept in step with each other.
function setGloss(term, open) {
  const box = document.getElementById(term.dataset.g);
  if (!box) return;
  box.hidden = !open;
  term.setAttribute('aria-expanded', String(open));
  term.classList.toggle('on', open);
}

/* Matching: pick a phrase on the left, then its partner on the right. A
   correct pair locks; a wrong one wobbles and clears, so the exercise cannot
   reach a stuck state. */
function matchClick(act, btn) {
  if (!btn.classList.contains('chip') || btn.classList.contains('done')) return;

  const picked = $('.chip.picked', act);

  if (!picked || picked.dataset.side === btn.dataset.side) {
    if (picked) picked.classList.remove('picked');
    if (picked === btn) return;
    btn.classList.add('picked');
    return;
  }

  if (picked.dataset.i === btn.dataset.i) {
    [picked, btn].forEach((c) => {
      c.classList.remove('picked');
      c.classList.add('done');
    });
    const done = $$('.chip.done', act).length / 2;
    $('.tally .done', act).textContent = done;
    if (done === $$('.col-a .chip', act).length) act.classList.add('all-done');
  } else {
    wobble(btn);
    wobble(picked);
    picked.classList.remove('picked');
  }
}

function gapClick(btn) {
  const gap = btn.closest('.gap');
  if (!gap || gap.classList.contains('solved')) return;

  if (Number(btn.dataset.i) === Number(gap.dataset.answer)) {
    $('.slot', gap).textContent = btn.textContent;
    gap.classList.add('solved');
    btn.classList.add('done');
  } else {
    wobble(btn);
    btn.classList.add('out');
  }
}

/* Comprehension: the wrong options stay on screen and stay legible. A wrong
   pick is dimmed rather than removed, because "why is that one tempting?" is
   the question the teacher actually wants to ask. */
function quizClick(btn) {
  if (!btn.classList.contains('qopt')) return;
  const q = btn.closest('.q');
  if (!q || q.classList.contains('solved')) return;

  if (Number(btn.dataset.i) === Number(q.dataset.answer)) {
    btn.classList.add('done');
    q.classList.add('solved');
  } else {
    wobble(btn);
    btn.classList.add('out');
  }
}

// Opinion buttons: one choice per row, and clicking it again clears.
function pickOne(btn) {
  if (!btn.classList.contains('chip')) return;
  const group = btn.parentElement;
  const was = btn.classList.contains('on');
  $$('.chip', group).forEach((c) => c.classList.remove('on'));
  if (!was) btn.classList.add('on');
}

// Build / break: the same four rows, read the right way up or upside down.
function lawsClick(act, btn) {
  if (!btn.dataset.side) return;
  $$('.laws-tog .chip', act).forEach((c) => c.classList.toggle('on', c === btn));
  act.classList.toggle('breaking', btn.dataset.side === 'break');
}

function taskClick(act, btn) {
  if (btn.classList.contains('prompt')) {
    const was = btn.classList.contains('on');
    $$('.prompt', act).forEach((p) => p.classList.remove('on'));
    if (!was) btn.classList.add('on');
    return;
  }
  if (btn.classList.contains('tick')) {
    btn.classList.toggle('on');
    $('.count .n', act).textContent = $$('.tick.on', act).length;
  }
}

// ---------------------------------------------------------------- speech

let voices = [];
let voice = null;

function loadVoices() {
  voices = speechSynthesis.getVoices().filter((v) => v.lang.startsWith('en'));
  if (!voices.length) return;

  const saved = store.get('voice', '');
  voice = voices.find((v) => v.name === saved)
       || voices.find((v) => v.lang === 'en-US' && /Samantha|Ava|Allison|Google US/i.test(v.name))
       || voices.find((v) => v.lang === 'en-US')
       || voices[0];

  const sel = $('#voicePick');
  sel.innerHTML = voices.map((v) =>
    `<option value="${text(v.name)}"${v === voice ? ' selected' : ''}>${text(v.name)} · ${text(v.lang)}</option>`
  ).join('');
}

loadVoices();
speechSynthesis.onvoiceschanged = loadVoices;

function speak(sentence) {
  if (!('speechSynthesis' in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(sentence);
  if (voice) { u.voice = voice; u.lang = voice.lang; } else { u.lang = 'en-US'; }
  u.rate = Number($('#rate').value);
  speechSynthesis.speak(u);
}

$('#voicePick').addEventListener('change', (e) => {
  voice = voices.find((v) => v.name === e.target.value) || voice;
  store.set('voice', e.target.value);
  speak('We don’t rise to the level of our goals. We fall to the level of our systems.');
});

$('#rate').addEventListener('change', () => {
  store.set('rate', $('#rate').value);
  speak('Make it obvious, attractive, easy and satisfying.');
});
$('#rate').value = store.get('rate', '0.95');

// ---------------------------------------------------------------- panels

const panel = $('#panel');
const panelBtn = $('#panelToggle');

function setPanel(open) {
  panel.hidden = !open;
  panelBtn.setAttribute('aria-expanded', String(open));
}

panelBtn.addEventListener('click', () => setPanel(panel.hidden));
$('#panelClose').addEventListener('click', () => setPanel(false));

$('#zhAll').addEventListener('change', (e) => setAllZh(e.target.checked));

$$('#modeSeg button').forEach((b) => b.addEventListener('click', () => setMode(b.dataset.mode, true)));
setMode(TEACHER ? store.get('mode', 'teach') : 'self', false);

// Unfold the whole lesson — for scanning it before a session, or for printing.
$('#openAll').addEventListener('click', () => {
  $$('.step').forEach((s) => setFold(s, true));
  setPanel(false);
});

/* Reveal every answer at once — for going over an exercise together, or for
   picking the lesson up in the middle. Steps are unfolded first, or the answers
   would be filled in behind a closed lid. */
$('#showAll').addEventListener('click', () => {
  $$('.step').forEach((s) => setFold(s, true));

  $$('.gap:not(.solved)').forEach((gap) => {
    const right = $$('.opts .chip', gap)[Number(gap.dataset.answer)];
    $('.slot', gap).textContent = right.textContent;
    right.classList.add('done');
    gap.classList.add('solved');
  });

  $$('.q:not(.solved)').forEach((q) => {
    $$('.qopt', q)[Number(q.dataset.answer)].classList.add('done');
    q.classList.add('solved');
  });

  $$('.match').forEach((act) => {
    $$('.chip', act).forEach((c) => { c.classList.remove('picked'); c.classList.add('done'); });
    $('.tally .done', act).textContent = $$('.col-a .chip', act).length;
    act.classList.add('all-done');
  });

  $$('.term').forEach((t) => setGloss(t, true));
  $$('.card').forEach((c) => { c.classList.add('open'); c.setAttribute('aria-expanded', 'true'); });
  $$('.starters').forEach((s) => { s.hidden = false; });
  $$('.reveal').forEach((r) => r.setAttribute('aria-expanded', 'true'));
  setPanel(false);
});

// A reload is the reset: nothing is stored except device settings and the mode.
$('#reset').addEventListener('click', () => location.reload());

// ---------------------------------------------------------------- chrome

const links = new Map($$('.toc a').map((a) => [a.dataset.target, a]));

/* A contents link opens its step before the browser jumps to it — otherwise the
   anchor lands on a folded heading and nothing appears to happen. The
   hashchange handler below would do it too, but only if the hash actually
   changes: clicking the link for the step already showing does not fire one. */
$('#nav').addEventListener('click', (e) => {
  const a = e.target.closest('a');
  if (!a) return;
  openStep(a.dataset.target);
  closeNav();
});

/* The bar marks the step being read by measuring rather than with an
   IntersectionObserver: an open step is several screens tall while the folded
   ones are a heading each, so at any moment several straddle a sensible trigger
   band and the observer reports whichever fired last. */
const marks = [$('#top'), ...$$('.step')];

function markHere() {
  const line = 90;
  let here = marks[0];
  marks.forEach((m) => { if (m.getBoundingClientRect().top <= line) here = m; });
  links.forEach((a) => a.classList.remove('here'));
  const a = links.get(here.id);
  if (a) { a.classList.add('here'); a.scrollIntoView({ block: 'nearest' }); }
}

markHere();
addEventListener('scroll', markHere, { passive: true });

const navToggle = $('#navToggle');
navToggle.addEventListener('click', () => {
  const open = document.body.classList.toggle('nav-open');
  navToggle.setAttribute('aria-expanded', String(open));
});

function closeNav() {
  document.body.classList.remove('nav-open');
  navToggle.setAttribute('aria-expanded', 'false');
}

$('.nav-scrim').addEventListener('click', closeNav);
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  closeNav();
  setPanel(false);
  speechSynthesis.cancel();
});

// Arriving on an anchor from outside, or editing the hash by hand.
addEventListener('hashchange', () => {
  const section = openStep(decodeURIComponent(location.hash.slice(1)));
  if (section) section.scrollIntoView();
});

/* Print is the handout, and a handout with folded steps is blank paper. */
addEventListener('beforeprint', () => $$('.step').forEach((s) => setFold(s, true)));

// ---------------------------------------------------------------- the 1% chart

function fmt(v) {
  if (v >= 100) return Math.round(v).toLocaleString('en-US');
  return v >= 1 ? v.toFixed(2) : v.toFixed(v < 0.01 ? 3 : 2);
}

$$('.compound').forEach((box) => {
  const svg = $('.cmp-svg', box);
  const range = $('input', box);

  function draw() {
    const W = svg.clientWidth, H = svg.clientHeight, n = Number(range.value);
    if (!W || !H) return;
    const narrow = W < 520;
    const L = narrow ? 30 : 40, R = narrow ? 14 : 56, T = 14, B = 28;
    const w = W - L - R, h = H - T - B;
    const up = (d) => 1.01 ** d, down = (d) => 0.99 ** d;
    const top = Math.max(2, up(n) * 1.1);
    const X = (d) => L + (d / 365) * w, Y = (v) => T + h - (v / top) * h;
    const line = (f) => {
      let p = '';
      const step = Math.max(1, Math.round(n / 120));
      for (let d = 0; d <= n; d += step) p += `${p ? 'L' : 'M'}${X(d).toFixed(1)},${Y(f(d)).toFixed(1)}`;
      return `${p}L${X(n).toFixed(1)},${Y(f(n)).toFixed(1)}`;
    };
    const tick = top > 20 ? 10 : top > 8 ? 2 : top > 4 ? 1 : 0.5;
    let g = '';
    for (let v = 0; v <= top; v += tick) {
      g += `<line x1="${L}" x2="${L + w}" y1="${Y(v)}" y2="${Y(v)}" class="grid"/>
        <text x="${L - 6}" y="${Y(v) + 5}" text-anchor="end" class="tk">${v}</text>`;
    }
    (narrow ? [0, 180, 365] : [0, 60, 120, 180, 240, 300, 365]).forEach((d) => {
      g += `<text x="${X(d)}" y="${H - 6}" text-anchor="middle" class="tk">${d === 0 ? 'Day 0' : d}</text>`;
    });
    const uy = Y(up(n)), dy = Y(down(n)), x = X(n);
    svg.innerHTML = `${g}
      <line x1="${L}" x2="${L + w}" y1="${Y(1)}" y2="${Y(1)}" class="base"/>
      <path d="${line(up)}L${x},${Y(0)}L${X(0)},${Y(0)}Z" class="area"/>
      <path d="${line(up)}" class="up"/><path d="${line(down)}" class="down"/>
      <circle cx="${x}" cy="${uy}" r="6" class="up-dot"/><circle cx="${x}" cy="${dy}" r="6" class="down-dot"/>
      ${narrow ? '' : `<text x="${x + 10}" y="${uy + 5}" class="lab-up">+1%</text>
      <text x="${x + 10}" y="${dy + 5}" class="lab-down">−1%</text>`}`;
    $('.cmp-n', box).textContent = n;
    $('.cmp-up', box).textContent = fmt(up(n));
    $('.cmp-down', box).textContent = fmt(down(n));
  }

  range.addEventListener('input', draw);
  const watch = new ResizeObserver(draw);
  watch.observe(svg);
});
