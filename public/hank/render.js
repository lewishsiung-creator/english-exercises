/* Renders NOTEBOOK (content.js) and wires up the activities.

   The notebook machinery is /ken/'s, copied whole: sessions fold, the newest is
   open, any block can carry an anchor, and a reload is a clean start. What this
   copy adds is the TWO-MODE shape of the 國中 pages (/grammar-notes/,
   /body-words/), because Hank is a senior high school student who uses the page
   both in the lesson and alone between lessons:

   1. 自學 is the student alone and is what the plain URL opens. The Chinese is
      ON, because a student alone needs it; the 中文 switch in the bar turns it
      off, which is the self-test. Phrase cards carry a 記住了 mark, kept on his
      own device under `hank.known`.
   2. 教學 is the ordinary notebook: English leads, the Chinese waits behind the
      中 chips, and nothing is recorded — no 記住了, no tally.
   3. A student never sees the switch. Opening the page once with `#teach`
      makes THIS device the teacher's and is remembered; the hash is stripped
      from the address bar straight away so it cannot be copied to a student by
      accident. Settings → "Hide here" undoes it.

   Sessions:

   - Sessions fold. The newest is open and the earlier ones are closed. A
     session opens by tapping its heading, by following a contents link, or by
     arriving on its anchor (/hank/#s1). Settings opens the lot.
   - Which sessions are open is NOT remembered between loads, and neither is a
     quiz answer, in either mode: a reload is a fresh run at the exercises.
   - Sessions are DATED. `dateEn`/`dateZh` remain optional in this renderer,
     inherited from /anna/ by way of /ken/; give every session here both.

   Everything kept in localStorage is under `hank.`: whether this is a teacher
   device, the mode it was last in, the chosen voice and speed, and — 自學 only
   — which phrase cards are marked 記住了.
*/

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

function text(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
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

/* Lists that hold sentence starters, sentence frames or tick-list phrases take
   `{ en, zh }`. Accept a bare string too, so a session written in a hurry still
   renders. */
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

// ---------------------------------------------------------------- drawings

/* Every DRAWING on this page is made here, as inline SVG, and none of it is a
   brand's artwork: court lines, a target, a play diagram and a handful of
   pictograms. (The page also carries a few photographs — the `photos` block —
   and those are files in img/, handled separately.) Inline rather than <img> so the strokes take their
   colour from the stylesheet (and so nothing is downloaded).

   The half court is drawn once, in a 400 x 300 box with the basket at the top,
   and reused three times: faint behind the cover title, behind session 1's
   scoreboard, and as the floor of the pick-and-roll diagram. */
const COURT = `
  <g class="court-lines" fill="none">
    <path d="M20 20H380V290H20Z"/>
    <path d="M152 20V150H248V20"/>
    <path d="M164 150A36 36 0 0 0 236 150"/>
    <path d="M164 150A36 36 0 0 1 236 150" stroke-dasharray="5 6"/>
    <path d="M44 20V70A158.9 158.9 0 0 0 356 70V20"/>
    <path d="M160 290A40 40 0 0 1 240 290"/>
    <path d="M184 34H216"/>
    <circle class="hoop" cx="200" cy="44" r="8"/>
  </g>`;

const ART = {
  court: `<svg viewBox="0 0 400 300" aria-hidden="true" focusable="false">${COURT}</svg>`,

  /* A stopwatch, for the three-minute drill. The orange arc runs 86% of the
     way round: forty-three baskets out of fifty, the team's best so far. */
  clock: `
    <svg viewBox="0 0 300 300" aria-hidden="true" focusable="false">
      <g class="court-lines" fill="none">
        <circle cx="150" cy="160" r="122"/>
        <circle cx="150" cy="160" r="96"/>
        <path d="M150 38V18M130 16H170"/>
        <path d="M150 64v12M246 160h-12M150 256v-12M54 160h12"/>
      </g>
      <circle class="arc" cx="150" cy="160" r="122" fill="none" pathLength="100"
              stroke-dasharray="86 100" transform="rotate(-90 150 160)"/>
      <g class="arrow" fill="none"><path d="M150 160L98 104"/></g>
      <circle class="bull" cx="150" cy="160" r="9"/>
    </svg>`,

  /* A bridge, for the bridge sentences: two banks, topic A and topic B, and
     the orange span that carries a listener from one to the other. */
  bridge: `
    <svg viewBox="0 0 300 300" aria-hidden="true" focusable="false">
      <g class="court-lines" fill="none">
        <path d="M0 214H300M0 234H300"/>
        <path d="M90 214V110M150 214V94M210 214V110"/>
        <path d="M66 214A84 84 0 0 1 234 214"/>
      </g>
      <path class="arc" d="M30 214A120 120 0 0 1 270 214" fill="none"/>
      <circle class="bull" cx="30" cy="214" r="12"/>
      <circle class="bull" cx="270" cy="214" r="12"/>
    </svg>`,

  target: `
    <svg viewBox="0 0 300 300" aria-hidden="true" focusable="false">
      <g class="court-lines" fill="none">
        <circle cx="150" cy="150" r="132"/>
        <circle cx="150" cy="150" r="100"/>
        <circle cx="150" cy="150" r="68"/>
        <circle cx="150" cy="150" r="36"/>
      </g>
      <circle class="bull" cx="150" cy="150" r="13"/>
      <g class="arrow" fill="none">
        <path d="M278 22L158 142"/>
        <path d="M278 22l-24 3M278 22l-3 24M262 38l-24 3M262 38l-3 24"/>
      </g>
    </svg>`,
};

/* The play Hank says he wants to learn, drawn the way a coach would draw it,
   with one number on each move. The numbers are the legend's numbers, and the
   legend's four lines are four of his own collocations — so the diagram is a
   way of remembering phrases, not a lesson in basketball. Orange is him, white
   is the teammate; a solid line is a player moving and the dashed one is the
   ball.

   It is also an animation (see "the play, animated" below), so it is built
   from named pieces rather than as one flat picture:

     .ln-1 … .ln-4   the four drawn lines, in the order they happen
     .ln-bar         the short bar that means "a screen is set here"
     .tr-*           invisible tracks the players' CENTRES travel along. They
                     are separate from the drawn lines because a drawn line
                     starts at the edge of a player and stops at an arrowhead,
                     and a player has to arrive somewhere slightly different
     .pl-mate, .pl-you, .pl-ball   the things that move, each a <g> placed by
                     its `transform`
     .pn             the four number badges

   Left alone it is exactly the still diagram it was: every line drawn, both
   players at their starting spots. That is also what prints. */
const PICKROLL = `
  <svg class="play" viewBox="0 0 400 300" role="img"
       aria-label="A diagram of a pick and roll. A teammate sets a screen beside your defender, you drive past it, the teammate rolls toward the basket, and you pass to him.">
    <defs>
      <marker id="ah-w" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M0 0L10 5L0 10z" fill="#ffffff"/></marker>
      <marker id="ah-o" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M0 0L10 5L0 10z" fill="#fa5400"/></marker>
    </defs>
    ${COURT}
    <g fill="none" stroke-linecap="round" stroke-width="2.5">
      <path class="ln ln-1" stroke="#ffffff" d="M240 110L186 210"/>
      <path class="ln-bar" stroke="#ffffff" stroke-width="3.5" d="M177.5 205.4L194.5 214.6"/>
      <path class="ln ln-3" stroke="#ffffff" d="M176 198C172 160 183 108 197 68" data-marker="url(#ah-w)" marker-end="url(#ah-w)"/>
      <path class="ln ln-2" stroke="#fa5400" d="M187 252C148 250 116 214 136 160" data-marker="url(#ah-o)" marker-end="url(#ah-o)"/>
      <path class="ln ln-4" stroke="#fa5400" stroke-dasharray="2 7" d="M144 147L185 89" data-marker="url(#ah-o)" marker-end="url(#ah-o)"/>
    </g>
    <g class="tracks" fill="none" stroke="none">
      <path class="tr-mate1" d="M245 100L190 203"/>
      <path class="tr-mate3" d="M190 203C181 160 187 110 199 78"/>
      <path class="tr-you" d="M200 258C158 258 122 220 133 152"/>
    </g>
    <text class="play-x" x="200" y="234" text-anchor="middle">×</text>
    <g class="pl-mate" transform="translate(245 100)"><circle r="11" fill="#ffffff"/></g>
    <g class="pl-you" transform="translate(200 258)">
      <circle r="14" fill="#fa5400"/>
      <text class="play-you" y="3.5" text-anchor="middle">YOU</text>
    </g>
    <g class="pl-ball" transform="translate(211 247)"><circle r="5" fill="#fa5400" stroke="#ffffff" stroke-width="2"/></g>
    <g class="play-n">
      <g class="pn"><circle cx="229" cy="166" r="10" fill="#ffffff"/><text x="229" y="170" text-anchor="middle" fill="#111111">1</text></g>
      <g class="pn"><circle cx="150" cy="271" r="10" fill="#fa5400"/><text x="150" y="275" text-anchor="middle" fill="#111111">2</text></g>
      <g class="pn"><circle cx="197" cy="140" r="10" fill="#ffffff"/><text x="197" y="144" text-anchor="middle" fill="#111111">3</text></g>
      <g class="pn"><circle cx="146" cy="104" r="10" fill="#fa5400"/><text x="146" y="108" text-anchor="middle" fill="#111111">4</text></g>
    </g>
  </svg>`;

const FIGURES = { pickroll: PICKROLL };

/* Which drawings can be played. A figure whose `art` is listed here gets a
   Play button under the picture, and its legend numbers become buttons that
   play one move each. */
const ANIMATED = { pickroll: true };

/* Pictograms for a timeline: one weight, one grid, no fills. */
const icon = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none"
  stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const ICONS = {
  bus: icon('<rect x="3" y="4.5" width="18" height="12.5" rx="3"/><path d="M3 11h18"/><circle cx="7.5" cy="19" r="1.6"/><circle cx="16.5" cy="19" r="1.6"/>'),
  talk: icon('<path d="M4 5h16v10.5H11l-4.5 4v-4H4z"/><path d="M8 9h8M8 12h5"/>'),
  bamboo: icon('<rect x="8.5" y="3" width="6" height="18" rx="1.5"/><path d="M8.5 9h6M8.5 15h6"/><path d="M14.5 7c2.6-2.2 5-1.6 6-.4-1.8 2-4 2.2-6 .4z"/>'),
  target: icon('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5.2"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/>'),
  flame: icon('<path d="M12 3c.8 3.2 4.5 4.8 4.5 9a4.5 4.5 0 0 1-9 0c0-2 .9-3.4 2-4.4.2 1.6.9 2.4 1.7 2.6C11 8 11.2 5.4 12 3z"/><path d="M4 21h16"/>'),
  trap: icon('<circle cx="6.8" cy="9.5" r="1.7"/><circle cx="12" cy="6.6" r="1.7"/><circle cx="17.2" cy="9.5" r="1.7"/><path d="M12 12c-2.9 0-4.9 2.400-4.9 4.800 0 1.700 1.300 2.600 2.800 2.600.9 0 1.400-.4 2.100-.4s1.200.4 2.100.4c1.500 0 2.800-.9 2.800-2.600 0-2.400-2-4.800-4.9-4.800z"/>'),
  star: icon('<path d="M12 3.2l2.7 5.5 6.1.9-4.4 4.3 1 6.1L12 17.1 6.6 20l1-6.1-4.4-4.3 6.1-.9z"/>'),
  film: icon('<rect x="3.5" y="5" width="17" height="14" rx="2"/><path d="M8 5v14M16 5v14M3.5 9.7H8M3.5 14.3H8M16 9.7h4.5M16 14.3h4.5"/>'),
  ball: icon('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3v18M5.6 5.6c3 3 3 9.8 0 12.8M18.4 5.6c-3 3-3 9.8 0 12.8"/>'),
  bag: icon('<path d="M5.5 8h13l1 12h-15z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>'),
  flag: icon('<path d="M5.5 21V4"/><path d="M5.5 5h12.5l-3 4 3 4H5.5"/>'),
  book: icon('<path d="M12 6.5C9.5 5 6.5 5 4 6v12.5c2.5-1 5.5-1 8 .5 2.5-1.5 5.5-1.5 8-.5V6c-2.5-1-5.5-1-8 .5z"/><path d="M12 6.5V19"/>'),
  pot: icon('<path d="M4 11.5h16v1.5a8 6.5 0 0 1-16 0z"/><path d="M2 11.5h2M20 11.5h2"/><path d="M9.5 8c-1-1.3 1-2.2 0-3.5M14.5 8c-1-1.3 1-2.2 0-3.5"/>'),
  timer: icon('<circle cx="12" cy="13.5" r="7.5"/><path d="M12 13.5V9.5M10 3h4M12 3v3"/>'),
  plus: icon('<rect x="4" y="4" width="16" height="16" rx="4.5"/><path d="M12 8.5v7M8.5 12h7"/>'),
};

// ---------------------------------------------------------------- blocks

let uid = 0;

/* The heading every activity block shares: English, a 中 chip, the Chinese. */
function label(b) {
  return `
    <h4 class="label"><span class="en">${text(b.en)}</span>
      <button class="zh-chip" title="顯示中文">中</button>
      <span class="zh">${text(b.zh)}</span></h4>`;
}

function hint(b) {
  if (!b.hintEn) return '';
  return `<p class="hint">${text(b.hintEn)}<span class="hint-zh">${text(b.hintZh || '')}</span></p>`;
}

const BLOCKS = {
  /* A divider INSIDE one session. Hank's first session runs A–E — the revised
     essay, what changed, the collocations, the writing pattern, the discussion
     — and a session with that many turns in it needs a heading one level below
     the session's own, so Part B does not read as a new lesson. A short session
     built from a conversation alone should not use it. Signage: both languages
     show at once and there is no 中 chip to tap. */
  part: (b) => `
    <div class="part-head">
      <p class="part-n" aria-hidden="true">${text(b.n || '')}</p>
      <h3><span class="en">${text(b.en)}</span><span class="zh">${text(b.zh)}</span></h3>
    </div>`,

  lead: (b) => `<div class="lead">${pair(b.en, b.zh)}</div>`,

  /* A drawing with a numbered legend. The legend is real text — spoken, glossed
     and readable by a screen reader — and the picture is what makes the four
     lines stick. `art` names a drawing in FIGURES. */
  figure: (b) => {
    const moves = ANIMATED[b.art];
    return `
    <figure class="figure"${moves ? ` data-anim="${text(b.art)}"` : ''}>
      ${label(b)}
      ${hint(b)}
      <div class="figure-art">
        ${FIGURES[b.art] || ''}
        ${moves ? `
          <div class="play-bar">
            <button class="play-btn"><span class="play-ico" aria-hidden="true">▶</span>
              <span class="play-lbl">Play <em>播放</em></span></button>
            <p class="play-now" aria-live="polite"></p>
          </div>` : ''}
      </div>
      <ol class="legend">
        ${b.items.map((i, n) => `
          <li class="legend-row${i.you ? ' you' : ''}">
            ${moves
              ? `<button class="legend-n" data-step="${n}" title="Play this move 播放這一步"
                   aria-label="Play move ${n + 1}">${n + 1}</button>`
              : `<span class="legend-n" aria-hidden="true">${n + 1}</span>`}
            <div class="pair" data-zh>
              <p class="en"><strong>${text(i.en)}</strong>${speakBtn(i.en)}
                <button class="zh-chip" title="顯示中文">中</button></p>
              <p class="zh">${text(i.zh)}</p>
            </div>
          </li>`).join('')}
      </ol>
      ${b.keyEn ? `<figcaption class="figure-key">${text(b.keyEn)}<span>${text(b.keyZh || '')}</span></figcaption>` : ''}
    </figure>`;
  },

  /* Photographs, in a grid. Each is a button that opens it larger, and each
     caption is an ordinary line: spoken, glossed, hidden behind the chip in
     教學. `quote` is optional and puts a black tile at the head of the grid —
     the words that came WITH the photographs, which are usually the reason
     they are on the page at all.

     `w` and `h` are the file's real pixels, so the browser keeps the box
     before the file arrives and nothing below it jumps. */
  photos: (b) => `
    <div class="photos">
      ${label(b)}
      ${hint(b)}
      <ul class="shots">
        ${b.quote ? `
          <li class="shot-say">
            <blockquote class="pair" data-zh>
              <p class="en">${text(b.quote.en)}${speakBtn(b.quote.en, 'say say-quiet')}
                <button class="zh-chip" title="顯示中文">中</button></p>
              <p class="zh">${text(b.quote.zh)}</p>
            </blockquote>
            <p class="shot-by">— ${text(b.quote.by)}</p>
          </li>` : ''}
        ${b.items.map((i) => `
          <li class="shot">
            <figure>
              <button class="shot-open" aria-label="Enlarge the photo 放大照片">
                <img src="${text(i.src)}" alt="${text(i.alt)}" width="${i.w || 750}" height="${i.h || 1000}"
                     loading="lazy" decoding="async">
              </button>
              <figcaption class="pair" data-zh>
                <p class="en">${text(i.en)}${speakBtn(i.en)}
                  <button class="zh-chip" title="顯示中文">中</button></p>
                <p class="zh">${text(i.zh)}</p>
              </figcaption>
            </figure>
          </li>`).join('')}
      </ul>
    </div>`,

  /* A pattern drawn as a row of numbered steps with arrows between them — the
     shape of the idea is the point, so it should not be four paragraphs. The
     step names are signage and show in both languages; the example sentence
     under each is ordinary text, with its Chinese behind the chip in 教學. */
  steps: (b) => `
    <div class="steps">
      ${label(b)}
      ${hint(b)}
      <ol class="steps-row" style="--steps:${b.items.length}">
        ${b.items.map((i, n) => `
          <li class="step">
            <p class="step-n" aria-hidden="true">${n + 1}</p>
            <h5 class="step-t"><span class="en">${text(i.titleEn)}</span><span class="zh">${text(i.titleZh)}</span></h5>
            <div class="pair" data-zh>
              <p class="en">${text(i.en)}${speakBtn(i.en)}
                <button class="zh-chip" title="顯示中文">中</button></p>
              <p class="zh">${text(i.zh)}</p>
            </div>
          </li>`).join('')}
      </ol>
    </div>`,

  /* The order of a day, as stops on a line. Each stop is a pictogram, the
     sequence word that introduces it in the essay, and a short caption in both
     languages. Signage, like the focus chips: nothing here hides. */
  timeline: (b) => `
    <div class="timeline">
      ${label(b)}
      ${hint(b)}
      <ol class="stops" style="--stops:${b.items.length === 5 ? 5 : 4}">
        ${b.items.map((i, n) => `
          <li class="stop">
            <span class="stop-icon">${ICONS[i.icon] || ''}</span>
            <span class="stop-n" aria-hidden="true">${n + 1}</span>
            <span class="stop-t">
              ${i.word ? `<span class="stop-word">${text(i.word)}</span>` : ''}
              <span class="en">${text(i.en)}</span>
              <span class="zh">${text(i.zh)}</span>
            </span>
          </li>`).join('')}
      </ol>
    </div>`,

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

  quote: (b) => `
    <figure class="quote">
      <blockquote>
        <p class="en">${text(b.en)}${speakBtn(b.en, 'say say-quiet')}
          <button class="zh-chip" title="顯示中文">中</button></p>
        <p class="zh">${text(b.zh)}</p>
      </blockquote>
      <figcaption>— ${text(b.by)}</figcaption>
    </figure>`,

  /* A teaching paragraph, spoken aloud on request.

     `titleEn`/`titleZh` are optional and exist because several sources arrive
     already cut into NUMBERED, TITLED sections — the nine lessons of session 4,
     the twelve sections of session 2's clip. Flattening those into a run of
     untitled paragraphs loses the thing that makes a long reading scannable
     weeks later, when he is looking for one idea rather than reading the lot.
     The heading is not `label()`: that one is uppercase with wide tracking,
     which is right for a four-word activity name and shouting for a sentence
     like "Good leadership requires responsibility, not just confidence".
     Optional `n` puts the source's own number in front of it. */
  summary: (b) => `
    ${b.titleEn ? `
      <h4 class="summary-head">
        ${b.n ? `<span class="n" aria-hidden="true">${text(b.n)}</span>` : ''}
        <span class="en">${text(b.titleEn)}</span>
        <button class="zh-chip" title="顯示中文">中</button>
        <span class="zh">${text(b.titleZh || '')}</span>
      </h4>` : ''}
    <div class="summary pair" data-zh>
      <p class="en">${text(b.en)}${speakBtn(b.en, 'say say-quiet')}
        <button class="zh-chip" title="顯示中文">中</button></p>
      <p class="zh">${text(b.zh)}</p>
    </div>`,

  /* The body needs its own 中 chip, not just the heading's. Tapping the
     paragraph has always opened it — `.pair[data-zh]` handles that — but with
     no chip on the passage there was nothing to say a translation existed, and
     an invisible affordance is the same as an absent one. */
  note: (b) => `
    <aside class="note">
      <h4><span class="en">${text(b.en)}</span>
        <button class="zh-chip" title="顯示中文">中</button>
        <span class="zh">${text(b.zh)}</span></h4>
      <div class="pair" data-zh>
        <p class="en">${text(b.bodyEn)}<button class="zh-chip" title="顯示中文">中</button></p>
        <p class="zh">${text(b.bodyZh)}</p>
      </div>
    </aside>`,

  /* The same message said two ways — how it landed, and how it could have
     landed. Both halves are good English and both are spoken aloud: unlike
     `fix`, neither side is a mistake, and hearing the blunt version is half the
     point. The two sit side by side rather than stacked, because the whole
     teaching move is the comparison.

     The two column tags default to "As it landed" / "As it could land", which
     is right for a message. Set `coldEn`/`coldZh` and `warmEn`/`warmZh` when the
     pair is something else — an instinct against a reframe, a habit against its
     replacement — so the block can carry any two-column comparison. */
  contrast: (b) => `
    <div class="contrast">
      ${label(b)}
      ${hint(b)}
      ${b.items.map((i) => `
        <div class="cx">
          <p class="cx-case pair" data-zh>
            <span class="en">${text(i.caseEn)}<button class="zh-chip" title="顯示中文">中</button></span>
            <span class="zh">${text(i.caseZh)}</span>
          </p>
          <div class="cx-grid">
            <div class="cx-side cx-cold">
              <p class="cx-tag">${text(b.coldEn || 'As it landed')}
                <em>${text(b.coldZh || '當下造成的效果')}</em></p>
              <div class="pair" data-zh>
                <p class="en">${text(i.cold.en)}${speakBtn(i.cold.en, 'say say-quiet')}
                  <button class="zh-chip" title="顯示中文">中</button></p>
                <p class="zh">${text(i.cold.zh)}</p>
              </div>
            </div>
            <div class="cx-side cx-warm">
              <p class="cx-tag">${text(b.warmEn || 'As it could land')}
                <em>${text(b.warmZh || '可以有的效果')}</em></p>
              <div class="pair" data-zh>
                <p class="en">${text(i.warm.en)}${speakBtn(i.warm.en, 'say say-quiet')}
                  <button class="zh-chip" title="顯示中文">中</button></p>
                <p class="zh">${text(i.warm.zh)}</p>
              </div>
            </div>
          </div>
          <div class="cx-why pair" data-zh>
            <p class="en">${text(i.whyEn)}<button class="zh-chip" title="顯示中文">中</button></p>
            <p class="zh">${text(i.whyZh)}</p>
          </div>
        </div>`).join('')}
    </div>`,

  /* Phrase cards. English is face up; the Chinese and an example sentence are
     behind a tap, so the meaning can be tried first. There is no `hint` here,
     deliberately: a set of cards needs no instructions. Anything that has to be
     said before a card set goes in a `lead` or a `note` above it, not in a
     `hintEn` that this template would silently drop. */
  /* 自學 adds two things, and 教學 shows neither: a 記住了 button on every
     card, and a count of them under the heading. The mark is stored against the
     card's English, so the same phrase appearing in a later session is already
     marked — and renaming a phrase silently drops its mark.

     `say` is optional: what the speaker reads when the card's English is a
     pattern rather than a phrase ("be good at + V-ing" is read "be good at"). */
  phrases: (b) => `
    <div class="phrases">
      ${label(b)}
      <p class="known-tally">記住了 <span class="n">0</span> / ${b.items.length}</p>
      <ul class="cards">
        ${b.items.map((i) => `
          <li class="card" tabindex="0" role="button" aria-expanded="false" data-k="${text(i.en)}">
            <p class="card-en">${text(i.en)}${speakBtn(i.say || i.en)}</p>
            <div class="card-back">
              <p class="card-zh">${text(i.zh)}</p>
              <p class="card-eg">${text(i.eg)}${speakBtn(i.eg, 'say say-quiet')}</p>
              ${i.egZh ? `<p class="card-eg-zh">${text(i.egZh)}</p>` : ''}
            </div>
            <button class="know" aria-pressed="false">記住了</button>
          </li>`).join('')}
      </ul>
    </div>`,

  match: (b) => {
    const id = `m${uid++}`;
    const rights = shuffled(b.pairs.map((p, i) => ({ ...p, i })));
    return `
      <div class="activity match" data-act="match" id="${id}">
        ${label(b)}
        ${hint(b)}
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
      ${label(b)}
      ${hint(b)}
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
            <p class="why"><span class="en">${text(it.why.en)}</span>
              <span class="zh">${text(it.why.zh)}</span></p>
          </div>`;
      }).join('')}
      <p class="tally"><span class="done">0</span> / ${b.items.length}</p>
    </div>`,

  /* A quiz question about the reading. Unlike `gap` there is no blank to fill,
     so the options are never hidden once the answer is found: the right one
     locks green and the tried ones fade, which leaves the row readable as a
     record of what was guessed before it was known.

     `why` is optional and is the reason this differs from the version it was
     copied from. Where a question only asks what the article said, the article
     itself is the explanation and `why` should be left off. Where it asks him
     to judge something — is this claim honest, is this a reason to walk away —
     the explanation is the teaching, and it appears once the row is solved. */
  mcq: (b) => `
    <div class="activity mcqs" data-act="mcq">
      ${label(b)}
      ${hint(b)}
      ${b.items.map((it, n) => `
        <div class="mcq" data-answer="${it.answer}">
          <div class="mcq-line pair" ${it.qZh ? 'data-zh' : ''}>
            <p class="en mcq-q"><span class="mcq-n">${n + 1}</span>
              <span class="mcq-t">${text(it.q)}</span>${speakBtn(it.q, 'say say-quiet')}${
                it.qZh ? '<button class="zh-chip" title="顯示中文">中</button>' : ''}</p>
            ${it.qZh ? `<p class="zh">${text(it.qZh)}</p>` : ''}
          </div>
          <ul class="opts">
            ${it.options.map((o, i) => `
              <li><button class="chip" data-i="${i}">${text(o)}</button></li>`).join('')}
          </ul>
          ${it.why ? `<p class="why"><span class="en">${text(it.why.en)}</span>
            <span class="zh">${text(it.why.zh)}</span></p>` : ''}
        </div>`).join('')}
      <p class="tally"><span class="done">0</span> / ${b.items.length}</p>
    </div>`,

  /* Hank's own sentences, corrected. The mistake is shown as it was said and
     the upgrade waits behind a tap, so there is a moment to spot it first — and
     so the page is worth re-reading weeks later, when the correction is the
     part that has been forgotten. The wrong sentence is never spoken aloud: 🔊
     sits on the corrected version only, because the wrong one should not be the
     model going into anyone's ear. */
  fix: (b) => `
    <div class="fixes">
      ${label(b)}
      ${hint(b)}
      <ul class="fix-list">
        ${b.items.map((i) => `
          <li class="fix" tabindex="0" role="button" aria-expanded="false">
            <p class="fix-wrong"><span class="fix-mark" aria-hidden="true">✕</span>
              <span class="fix-t">${text(i.wrong)}</span></p>
            <div class="fix-back">
              <p class="fix-right"><span class="fix-mark" aria-hidden="true">✓</span>
                <span class="fix-t">${text(i.right)}</span>${speakBtn(i.right, 'say say-quiet')}</p>
              <div class="pair fix-why" data-zh>
                <p class="en">${text(i.whyEn)}<button class="zh-chip" title="顯示中文">中</button></p>
                <p class="zh">${text(i.whyZh)}</p>
              </div>
            </div>
          </li>`).join('')}
      </ul>
    </div>`,

  poll: (b) => `
    <div class="activity poll" data-act="poll">
      ${label(b)}
      ${hint(b)}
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

  /* Have-it / need-it cards, for auditing something against a list.

     The two button labels are overridable and that is not decoration. This
     block arrived from a notebook where the list was PEOPLE — a mentor, an
     honest friend — so the built-in Chinese reads 我有這樣的人 / 我需要一位,
     "I have such a person" / "I need one". Point the same block at a list of
     habits and that Chinese is simply wrong. Set all four whenever the items
     are not people; the defaults stay for the case the block was written for. */
  cards: (b) => `
    <div class="activity audit" data-act="audit">
      ${label(b)}
      ${hint(b)}
      <ul class="roles">
        ${b.items.map((i) => `
          <li class="role">
            <p class="role-icon" aria-hidden="true">${i.icon}</p>
            <div class="pair" data-zh>
              <p class="en"><strong>${text(i.en)}</strong>
                <button class="zh-chip" title="顯示中文">中</button></p>
              <p class="zh">${text(i.zh)}</p>
            </div>
            <div class="pair role-desc" data-zh>
              <p class="en">${text(i.descEn)}</p>
              <p class="zh">${text(i.descZh)}</p>
            </div>
            <div class="role-btns" role="group">
              <button class="chip" data-v="have">${text(b.haveEn || 'I have this')}<em>${text(b.haveZh || '我有這樣的人')}</em></button>
              <button class="chip" data-v="need">${text(b.needEn || 'I need this')}<em>${text(b.needZh || '我需要一位')}</em></button>
            </div>
          </li>`).join('')}
      </ul>
    </div>`,

  discuss: (b) => `
    <div class="discuss">
      ${label(b)}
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
      ${label(b)}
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
};

// ---------------------------------------------------------------- build

const sessions = NOTEBOOK.sessions;

/* While the content is a placeholder, say so across the top — on screen and in
   print, so a demo cannot be handed over by accident. */
function buildBanner() {
  const s = NOTEBOOK.sample;
  if (!s) return '';
  const msg = typeof s === 'string' ? s
    : 'Sample session — the words here are a placeholder, not Hank’s own work. 範例課程：此處內容為範本，並非 Hank 的實際上課紀錄。';
  return `<p class="sample-banner">${text(msg)}</p>`;
}

/* The cover is a poster: the kicker, the title, one paragraph, and the court
   drawn faintly behind them. The how-to list used to sit inside it and pushed
   the first lesson a screen and a half down on a phone, on every visit; it is
   now its own fold below (buildHow), open until the reader closes it once. */
function buildCover() {
  const i = NOTEBOOK.intro;
  return `
    <header class="cover" id="top">
      <div class="cover-art">${ART.court}</div>
      <p class="kicker">${text(NOTEBOOK.kicker)}</p>
      <h1><span class="en">${text(NOTEBOOK.title)}</span>
        <button class="zh-chip" title="顯示中文">中</button>
        <span class="zh">${text(NOTEBOOK.titleZh)}</span></h1>
      ${pair(i.en, i.zh, 'cover-intro')}
    </header>`;
}

function buildHow() {
  const i = NOTEBOOK.intro;
  return `
    <section class="how" id="how">
      <h2 class="how-head">
        <button class="how-btn" aria-expanded="true" aria-controls="how-body">
          <span class="how-t"><span class="en">${text(i.goalsEn)}</span><span class="zh">${text(i.goalsZh)}</span></span>
          <span class="fold" aria-hidden="true"></span>
        </button>
      </h2>
      <ul class="how-body" id="how-body">
        ${i.goals.map((g) => `
          <li class="pair${g.only ? ` only-${g.only}` : ''}" data-zh>
            <p class="en">${text(g.en)}</p>
            <p class="zh">${text(g.zh)}</p>
          </li>`).join('')}
      </ul>
    </section>`;
}

/* What a session holds, counted from its own blocks so it can never disagree
   with them. It is a contents line, not a score: nothing here goes up because
   an answer was right. The one live number is how many phrase cards he has
   marked 記住了, and that shows in 自學 only. */
function stats(s) {
  const count = (t) => s.blocks.filter((b) => b.t === t).reduce((n, b) => n + b.items.length, 0);
  const out = [];
  const add = (n, en, zh, known) => { if (n) out.push({ n, en, zh, known }); };
  add(count('fix'), 'Fixes', '修正');
  add(count('contrast'), 'Upgrades', '改寫');
  add(count('phrases'), 'Phrases', '片語', true);
  add(count('mcq') + count('gap'), 'Questions', '練習題');
  add(count('discuss'), 'Talking points', '討論題');
  return out;
}

function buildPoster(s) {
  return `
    <div class="poster${ART[s.art] ? ` poster-${s.art}` : ''}">
      ${ART[s.art] ? `<div class="poster-art">${ART[s.art]}</div>` : ''}
      <p class="poster-k">In this lesson <em>這堂課的內容</em></p>
      <ul class="score">
        ${stats(s).map((x) => `
          <li>
            <span class="score-n">${x.n}</span>
            <span class="score-l">${text(x.en)}<em>${text(x.zh)}</em></span>
            ${x.known ? '<span class="score-known">記住了 <b>0</b></span>' : ''}
          </li>`).join('')}
      </ul>
    </div>`;
}

/* A session. The heading is a button, so the fold works from the keyboard and
   announces itself; the body carries `.session-body` and is hidden by the
   `folded` class rather than the `hidden` attribute, so print can override it
   and unfold everything. */
/* Give a block an anchor without wrapping it.

   Any block may carry an `id`, which is what the focus chips jump to. The id
   has to land ON the block's own root element rather than on a wrapper: the
   stylesheet uses adjacent-sibling rules between blocks, and an extra element
   slipped in between them would break spacing in places nobody would think to
   check. So the attribute is spliced into the first tag of the rendered string,
   which every block builder returns as a single root element. */
function withId(html, id) {
  if (!id) return html;
  return html.replace(/<(\w+)/, `<$1 id="${text(id)}"`);
}

function buildSession(s, open) {
  const blocks = s.blocks.map((b) => {
    const fn = BLOCKS[b.t];
    if (!fn) throw new Error(`Unknown block type "${b.t}" in session ${s.id}`);
    return withId(fn(b), b.id);
  }).join('');

  /* The focus chips say what the session covered, which makes them closer to
     the contents list than to the lesson: both languages show at once, with no
     中 chip to tap. A chip that grew when touched would also be a strange
     thing in a row of pills.

     A chip with `to` becomes a link to a block's `id` further down the same
     session — the chips are the only contents list a session has, and on a page
     this long, reading one and then hunting for the part it names is work the
     page should be doing. Chips without `to` stay plain text, so a session that
     has not been given block ids still renders. The document click handler
     already runs `openSession` on every in-page href and ignores an id that is
     not a session, so nothing else has to know about this. */
  const chip = (f) => `<span class="en">${text(f.en)}</span><span class="zh">${text(f.zh)}</span>`;
  const focus = s.focus && s.focus.length ? `
    <ul class="focus">
      ${s.focus.map((f) => `
        <li${f.to ? ' class="to"' : ''}>${f.to
          ? `<a href="#${text(f.to)}">${chip(f)}</a>`
          : chip(f)}</li>`).join('')}
    </ul>` : '';

  return `
    <section class="session ${open ? '' : 'folded'}" id="${s.id}">
      <h2 class="session-head">
        <button class="session-btn" aria-expanded="${open}" aria-controls="body-${s.id}">
          <span class="n">${s.n}</span>
          <span class="titles">
            ${s.dateEn ? `<span class="date">${text(s.dateEn)}<em>${text(s.dateZh || '')}</em></span>` : ''}
            <span class="en">${text(s.en)}</span>
            <span class="zh">${text(s.zh)}</span>
          </span>
          <span class="fold" aria-hidden="true"></span>
        </button>
      </h2>
      <div class="session-body" id="body-${s.id}">
        ${buildPoster(s)}
        ${focus}
        ${blocks}
      </div>
    </section>`;
}

/* The contents list names the sessions and, under whichever of them is open,
   its parts. A session is ten screens long, and "Session 2" was never where
   anyone wanted to go — "the collocations in session 2" is. */
function buildNav() {
  const parts = (s) => {
    const list = s.blocks.filter((b) => b.t === 'part' && b.id);
    if (!list.length) return '';
    return `
      <ul class="toc-parts">
        ${list.map((b) => `
          <li><a href="#${text(b.id)}" data-target="${text(b.id)}"><span class="n">${text(b.n || '')}</span>
            <span class="t"><span class="en">${text(b.en)}</span></span></a></li>`).join('')}
      </ul>`;
  };
  return `
    <nav class="toc" aria-label="Sessions">
      <p class="toc-head">Sessions 課程</p>
      <ul>
        <li><a href="#top" data-target="top"><span class="n">·</span>
          <span class="t"><span class="en">Start</span><span class="zh">開始</span></span></a></li>
        ${sessions.map((s) => `
          <li data-s="${s.id}"><a href="#${s.id}" data-target="${s.id}"><span class="n">${s.n}</span>
            <span class="t"><span class="en">${text(s.en)}</span>
            ${s.dateEn ? `<span class="zh">${text(s.dateEn)}</span>` : ''}</span></a>
            ${parts(s)}</li>`).join('')}
      </ul>
    </nav>`;
}

document.title = `${NOTEBOOK.title} · ${NOTEBOOK.titleZh}`;

$('#nav').appendChild(el(buildNav()));

const doc = $('#doc');
if (NOTEBOOK.sample) doc.appendChild(el(buildBanner()));
doc.appendChild(el(buildCover()));
doc.appendChild(el(buildHow()));

/* Which session a block id lives in. The focus chips link to blocks, so a hash
   arriving from outside — a bookmark, a message, the browser's back button —
   may name a block rather than a session, and the block's own session has to be
   the one that opens. Without this the target sits inside a `display: none`
   session and the browser has nothing to scroll to. */
const homeOf = new Map();
sessions.forEach((s) => s.blocks.forEach((b) => { if (b.id) homeOf.set(b.id, s.id); }));

/* `#teach` is not an anchor. It turns this device into the teacher's, once, and
   is stripped from the address bar before anything below reads the hash — so it
   is never looked up as a session, and never copied on to a student. */
let TEACHER = false;
try { TEACHER = localStorage.getItem('hank.teacher') === '1'; } catch { /* private mode */ }

function claimTeacher() {
  if (location.hash !== '#teach') return false;
  TEACHER = true;
  try {
    localStorage.setItem('hank.teacher', '1');
    localStorage.setItem('hank.mode', 'teach');
  } catch { /* private mode */ }
  history.replaceState(null, '', location.pathname + location.search);
  return true;
}
claimTeacher();

/* Open the session named in the URL — or the one holding the block named in it,
   or the newest. A hash that matches nothing falls back to the newest, so an old
   link cannot land on a page with everything shut. */
const wanted = decodeURIComponent(location.hash.slice(1));
const openId = (sessions.some((s) => s.id === wanted) ? wanted : homeOf.get(wanted))
  || (sessions.length ? sessions[sessions.length - 1].id : '');

sessions.forEach((s) => doc.appendChild(el(buildSession(s, s.id === openId))));

/* The browser already tried to reach the hash before any of this existed, and
   failed if it named a block. Now that the right session is open, finish the
   jump it started. */
if (wanted && homeOf.has(wanted)) {
  const target = document.getElementById(wanted);
  if (target) target.scrollIntoView();
}

// ---------------------------------------------------------------- folding

function setFold(section, open) {
  section.classList.toggle('folded', !open);
  $('.session-btn', section).setAttribute('aria-expanded', String(open));
  // The contents list shows the parts of whichever sessions are open.
  const entry = $(`.toc li[data-s="${section.id}"]`);
  if (entry) entry.classList.toggle('open', open);
  /* Folding changes the page's height, so the position bar has to be redrawn —
     otherwise it reads as 70% of a page that is now half as long. Hooked here
     rather than on the click, so the panel's "open everything", the contents
     links and the print hook are all covered by this one line. Deferred a
     frame, which also keeps it clear of the consts declared further down. */
  requestAnimationFrame(markHere);
}

sessions.forEach((s) => {
  const section = document.getElementById(s.id);
  setFold(section, !section.classList.contains('folded'));
});

/* Two ways to open a session, and they mean different things.

   `openSession` is "take me to this one" — the contents list and the URL hash.
   It folds the others, so following a link lands on one session rather than on
   that session plus whatever happened to be open already.

   Tapping a heading is the other way, and it is deliberately additive: nothing
   else closes, so two sessions can sit open side by side when a phrase from
   October is worth putting next to one from August. */
/* A hash may name a session or a BLOCK inside one — the focus chips link to
   blocks. Either way the block's session has to be open before the jump, so
   this resolves one to the other and returns whatever should be scrolled to. */
function openFor(id) {
  const direct = openSession(id);
  if (direct) return direct;
  const target = document.getElementById(id);
  const section = target && target.closest('.session');
  if (section) openSession(section.id);
  return target;
}

function openSession(id, sole = true) {
  const section = document.getElementById(id);
  // "#top" is the cover, and an unknown id is an old link — neither is a
  // session, and neither should fold the page down on its way past.
  if (!section || !section.classList.contains('session')) return null;
  if (sole) $$('.session').forEach((s) => { if (s !== section) setFold(s, false); });
  setFold(section, true);
  return section;
}

// ---------------------------------------------------------------- Chinese

const store = {
  get(k, fallback) {
    try { const v = localStorage.getItem(`hank.${k}`); return v === null ? fallback : v; }
    catch { return fallback; }
  },
  set(k, v) { try { localStorage.setItem(`hank.${k}`, v); } catch { /* private mode */ } },
};

const zhToggle = $('#zhToggle');

/* Not stored. The mode decides where the Chinese starts — on in 自學, away in
   教學 — and the switch is a choice for this visit only, so a student who hid
   the Chinese to test himself on Tuesday does not open the page on Thursday to
   find it missing. */
function setAllZh(on) {
  document.body.classList.toggle('zh-all', on);
  zhToggle.setAttribute('aria-pressed', String(on));
  $('#zhAll').checked = on;
}

zhToggle.addEventListener('click', () => setAllZh(!document.body.classList.contains('zh-all')));

// ---------------------------------------------------------------- 記住了

/* 自學 only. A set of the English of every card marked as known, kept on this
   device. 教學 neither shows nor changes it: the stylesheet hides the button
   and the tally there, and what the student marked at home is still on his own
   device when the lesson is over. */
let known = new Set();
try { known = new Set(JSON.parse(store.get('known', '[]'))); } catch { known = new Set(); }

function paintKnown() {
  $$('.card').forEach((c) => {
    const on = known.has(c.dataset.k);
    c.classList.toggle('known', on);
    const btn = $('.know', c);
    btn.setAttribute('aria-pressed', String(on));
    btn.textContent = on ? '✓ 記住了' : '記住了';
  });
  $$('.phrases').forEach((p) => {
    $('.known-tally .n', p).textContent = $$('.card.known', p).length;
  });
  $$('.session').forEach((sec) => {
    const b = $('.score-known b', sec);
    if (b) b.textContent = new Set($$('.card.known', sec).map((c) => c.dataset.k)).size;
  });
  const total = new Set($$('.card').map((c) => c.dataset.k)).size;
  const have = new Set($$('.card.known').map((c) => c.dataset.k)).size;
  $('#markinfo').textContent = have
    ? `${have} of ${total} phrases are marked 記住了 on this device. 這台裝置上已標記 ${have}／${total} 個片語。`
    : 'Nothing is marked yet. Marks are kept on this device only. 還沒有標記。記號只會存在這台裝置。';
}

function toggleKnown(card) {
  const k = card.dataset.k;
  if (known.has(k)) known.delete(k); else known.add(k);
  store.set('known', JSON.stringify([...known]));
  paintKnown();
}

// ---------------------------------------------------------------- modes

let mode = 'self';

function setMode(m, remember) {
  mode = TEACHER ? m : 'self';
  document.body.classList.toggle('mode-teach', mode === 'teach');
  document.body.classList.toggle('mode-self', mode === 'self');
  document.body.classList.toggle('is-teacher', TEACHER);
  if (remember) store.set('mode', mode);

  $$('#modeseg button').forEach((btn) =>
    btn.setAttribute('aria-pressed', String(btn.dataset.mode === mode)));

  // 自學 shows the Chinese outright; 教學 starts with it away.
  setAllZh(mode === 'self');

  $('#modeseg').hidden = !TEACHER;
  $('#teacherflag').hidden = !TEACHER;
  $('#teachtools').hidden = mode !== 'teach';
  $('#selftools').hidden = mode !== 'self';
}

paintKnown();
setMode(TEACHER ? store.get('mode', 'teach') : 'self', false);

/* The how-to list is open until it has been closed once, and that is
   remembered: a returning reader should land on the lesson, not on the
   instructions. */
const how = $('#how');
function setHow(open, remember) {
  how.classList.toggle('closed', !open);
  $('.how-btn', how).setAttribute('aria-expanded', String(open));
  if (remember) store.set('how', open ? 'open' : 'closed');
}
setHow(store.get('how', 'open') === 'open', false);

$$('#modeseg button').forEach((btn) =>
  btn.addEventListener('click', () => setMode(btn.dataset.mode, true)));

/* One click handler for the whole document. Every interactive part is a button
   or a card inside it, so this stays in one place rather than being scattered
   across the block builders. */
doc.addEventListener('click', (e) => {
  const t = e.target;

  // ---- speak
  const say = t.closest('.say');
  if (say) { e.stopPropagation(); speak(say.dataset.say, say); return; }

  // ---- a photograph, larger
  const shot = t.closest('.shot-open');
  if (shot) { openShot(shot); return; }

  // ---- the play: the whole thing, or one move
  const playBtn = t.closest('.play-btn');
  if (playBtn) { playFor(playBtn).all(); return; }
  const move = t.closest('.legend-n[data-step]');
  if (move) { playFor(move).one(Number(move.dataset.step)); return; }

  // ---- the how-to fold
  if (t.closest('.how-btn')) { setHow(how.classList.contains('closed'), true); return; }

  // ---- a link keeps its ordinary behaviour; one pointing at a session on this
  //      page opens it first, or the jump lands on a folded heading
  const a = t.closest('a');
  if (a) {
    const to = a.getAttribute('href') || '';
    if (to.startsWith('#')) openFor(decodeURIComponent(to.slice(1)));
    return;
  }

  // ---- fold / unfold a session
  const head = t.closest('.session-btn');
  if (head) {
    const section = head.closest('.session');
    setFold(section, section.classList.contains('folded'));
    return;
  }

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

  // ---- 記住了, which sits on a card and must not also flip it
  const know = t.closest('.know');
  if (know) { e.stopPropagation(); toggleKnown(know.closest('.card')); return; }

  // ---- phrase card
  const card = t.closest('.card');
  if (card) {
    const open = card.classList.toggle('open');
    card.setAttribute('aria-expanded', String(open));
    return;
  }

  // ---- a corrected sentence
  const fix = t.closest('.fix');
  if (fix) {
    const open = fix.classList.toggle('open');
    fix.setAttribute('aria-expanded', String(open));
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
  else if (kind === 'mcq') mcqClick(btn);
  else if (kind === 'poll' || kind === 'audit') pickOne(btn);
  else if (kind === 'task') taskClick(act, btn);
});

// Cards and corrections are focusable, so keep them operable from the keyboard.
doc.addEventListener('keydown', (e) => {
  if (e.target.closest('button')) return;   // 🔊 and 記住了 answer for themselves
  const item = e.target.closest('.card, .fix');
  if (item && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); item.click(); }
});

// ---------------------------------------------------------------- photographs

/* One <dialog> for every photograph on the page. A native dialog brings the
   backdrop, the focus trap and Escape with it, so all this has to do is fill
   it in. Where `showModal` does not exist the tap simply does nothing: the
   photograph is already on the page at a readable size. */
const lightbox = $('#lightbox');

function openShot(btn) {
  if (!lightbox || !lightbox.showModal) return;
  const img = $('img', btn);
  const cap = $('figcaption .en', btn.closest('figure'));
  const big = $('img', lightbox);
  big.src = img.currentSrc || img.src;
  big.alt = img.alt;
  // The caption's own text, without the 🔊 and 中 that sit inside the line.
  $('.lightbox-cap', lightbox).textContent = cap ? cap.firstChild.textContent.trim() : '';
  lightbox.showModal();
}

if (lightbox) {
  // A click on the backdrop lands on the dialog itself; one on the picture or
  // the caption lands on a child. Either way out is fine except the picture.
  lightbox.addEventListener('click', (e) => { if (e.target.tagName !== 'IMG') lightbox.close(); });
}

// ---------------------------------------------------------------- the play, animated

/* The pick and roll, played rather than only drawn. Four moves, each a tween:

     0  the teammate walks up and sets the screen      (line 1 draws behind him)
     1  you drive past it, ball in hand                (line 2)
     2  the teammate rolls to the basket               (line 3)
     3  the ball goes from you to him                  (line 4)

   Three ways it runs, and they are deliberate:

   - Play runs all four with a breath between them, and the legend row for the
     move in progress lights up — the picture and the phrase arrive together,
     which is the whole reason for drawing it.
   - A legend NUMBER plays that one move from where it starts, so a teacher can
     stop on "sets a screen" for as long as the sentence needs.
   - In 自學 it plays itself once, the first time it scrolls into view. Not in
     教學, where the teacher decides when things move, and not for a reader who
     has asked the system for less motion — for them it stays the still
     diagram until they press Play themselves.

   Everything is positioned by `transform` on a <g> and by a dash offset on a
   line, so a frame costs a handful of attribute writes. Lengths are measured
   on first play rather than on load: the figure may be inside a folded session
   then, and a path that is not being rendered has no length to report. */
const PLAY = { gap: 380, dur: [1150, 1250, 1050, 650] };
const players = new WeakMap();

function playFor(node) {
  const fig = node.closest('.figure');
  if (!players.has(fig)) players.set(fig, makePlay(fig));
  return players.get(fig);
}

function makePlay(fig) {
  const svg = $('svg.play', fig);
  const q = (sel) => $(sel, svg);
  const mate = q('.pl-mate');
  const you = q('.pl-you');
  const ball = q('.pl-ball');
  const bar = q('.ln-bar');
  const lines = [q('.ln-1'), q('.ln-2'), q('.ln-3'), q('.ln-4')];
  const tracks = [q('.tr-mate1'), q('.tr-you'), q('.tr-mate3')];
  const badges = $$('.pn', svg);
  const rows = $$('.legend-row', fig);
  const btn = $('.play-btn', fig);
  const now = $('.play-now', fig);

  const HELD = { x: 11, y: -11 };    // where the ball sits on whoever has it
  let len = null;
  let run = 0;

  const at = (track, t) => track.getPointAtLength(t * len.track.get(track));
  const put = (node, pt, off = { x: 0, y: 0 }) =>
    node.setAttribute('transform', `translate(${(pt.x + off.x).toFixed(1)} ${(pt.y + off.y).toFixed(1)})`);
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  function measure() {
    if (len) return;
    len = { track: new Map(), line: new Map() };
    tracks.forEach((tr) => len.track.set(tr, tr.getTotalLength()));
    lines.forEach((ln) => len.line.set(ln, ln.getTotalLength()));
  }

  /* How much of a line is drawn, 0 to 1. A solid line is drawn with a dash as
     long as itself, slid along; the pass is already dashed, so it fades in
     instead. An arrowhead is a marker, and a marker ignores dashes — it would
     sit at the far end of a line that had not been drawn yet — so it is taken
     off until the line arrives. */
  function draw(i, t) {
    const ln = lines[i];
    const whole = len.line.get(ln);
    ln.style.visibility = t > 0 ? 'visible' : 'hidden';
    if (i === 3) ln.style.opacity = String(t);
    else { ln.style.strokeDasharray = `${whole} ${whole}`; ln.style.strokeDashoffset = String(whole * (1 - t)); }
    if (ln.dataset.marker) ln.setAttribute('marker-end', t >= 1 ? ln.dataset.marker : 'none');
  }

  /* The still picture as it stands BEFORE move `k` (4 = after the last one). */
  function pose(k) {
    measure();
    put(mate, at(tracks[k >= 3 ? 2 : 0], k >= 3 ? 1 : (k >= 1 ? 1 : 0)));
    const youAt = at(tracks[1], k >= 2 ? 1 : 0);
    put(you, youAt);
    put(ball, k >= 4 ? at(tracks[2], 1) : youAt, HELD);
    lines.forEach((ln, i) => draw(i, i < k ? 1 : 0));
    bar.style.visibility = k >= 1 ? 'visible' : 'hidden';
    badges.forEach((b, i) => { b.style.opacity = i < k ? '1' : '0'; });
    rows.forEach((r, i) => { r.classList.remove('now'); r.classList.toggle('later', i >= k && k < 4); });
  }

  function frame(i, t) {
    const e = ease(t);
    if (i === 0) { put(mate, at(tracks[0], e)); if (t >= 1) bar.style.visibility = 'visible'; }
    if (i === 1) { const pt = at(tracks[1], e); put(you, pt); put(ball, pt, HELD); }
    if (i === 2) put(mate, at(tracks[2], e));
    if (i === 3) {
      const a = at(tracks[1], 1);
      const b = at(tracks[2], 1);
      put(ball, { x: a.x + (b.x - a.x) * e, y: a.y + (b.y - a.y) * e }, HELD);
    }
    draw(i, e);
  }

  function say(i) {
    rows.forEach((r, n) => { r.classList.toggle('now', n === i); if (n <= i) r.classList.remove('later'); });
    badges[i].style.opacity = '1';
    now.textContent = `${i + 1} / 4  ${$('strong', rows[i]).textContent}`;
  }

  function tween(i, mine) {
    return new Promise((done) => {
      say(i);
      const t0 = performance.now();
      const step = (ts) => {
        // Superseded by a newer play, or the session was folded underneath it:
        // a path that is not being rendered has no points to give.
        if (mine !== run || !svg.getClientRects().length) return done(false);
        const t = Math.min(1, (ts - t0) / PLAY.dur[i]);
        frame(i, t);
        if (t < 1) requestAnimationFrame(step); else done(true);
      };
      requestAnimationFrame(step);
    });
  }

  const wait = (ms, mine) => new Promise((done) => setTimeout(() => done(mine === run), ms));

  function label(icon, en, zh) {
    $('.play-ico', btn).textContent = icon;
    $('.play-lbl', btn).innerHTML = `${en} <em>${zh}</em>`;
  }

  function finish() {
    rows.forEach((r) => r.classList.remove('now', 'later'));
    fig.classList.remove('playing');
    now.textContent = '';
    label('▶', 'Play again', '再播一次');
  }

  // Nothing to play in a folded session: there is no picture, and measuring a
  // path that is not rendered would cache a length of zero for good.
  const shown = () => svg.getClientRects().length > 0;

  async function all() {
    if (!shown()) return;
    const mine = ++run;
    pose(0);
    fig.classList.add('playing', 'played');
    label('▶', 'Start over', '重新開始');
    for (let i = 0; i < 4; i++) {
      if (!(await tween(i, mine))) return;
      if (!(await wait(PLAY.gap, mine))) return;
    }
    finish();
  }

  /* One move, and then it holds: the row stays lit, the moves after it stay
     dim and undrawn, and the caption stays up, because the point of playing
     one move is to stop and talk about it. */
  async function one(i) {
    if (!shown()) return;
    const mine = ++run;
    pose(i);
    fig.classList.add('playing', 'played');
    label('▶', 'Play all', '全部播放');
    if (!(await tween(i, mine))) return;
    fig.classList.remove('playing');
  }

  return { all, one };
}

/* 自學 only, once, and only for a reader who has not asked for less motion. */
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const seen = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      seen.unobserve(en.target);
      const fig = en.target.closest('.figure');
      if (document.body.classList.contains('mode-self') && !fig.classList.contains('played')) {
        playFor(fig).all();
      }
    });
  }, { threshold: 0.75 });
  $$('.figure[data-anim] svg.play').forEach((svg) => seen.observe(svg));
}

// ---------------------------------------------------------------- activities

function wobble(node) {
  node.classList.remove('no');
  void node.offsetWidth;   // restart the animation if it is already running
  node.classList.add('no');
  setTimeout(() => node.classList.remove('no'), 500);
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
    tallyUp(gap.closest('.activity'), '.gap');
  } else {
    wobble(btn);
    btn.classList.add('out');
  }
}

/* A quiz question. There is no blank to fill, so a right answer simply locks
   the row and ticks the option that was chosen; a wrong one wobbles, fades and
   leaves the question open, the same no-failure rule as everywhere else here. */
function mcqClick(btn) {
  const q = btn.closest('.mcq');
  if (!q || q.classList.contains('solved')) return;

  if (Number(btn.dataset.i) === Number(q.dataset.answer)) {
    q.classList.add('solved');
    btn.classList.add('done');
    tallyUp(q.closest('.activity'), '.mcq');
  } else {
    wobble(btn);
    btn.classList.add('out');
  }
}

/* How far through a set of questions he is. A count of what has been done, not
   a mark: it only ever goes up, and a wrong try does not move it. */
function tallyUp(act, sel) {
  const done = $$(`${sel}.solved`, act).length;
  $('.tally .done', act).textContent = done;
  if (done === $$(sel, act).length) act.classList.add('all-done');
}

// Opinion and audit buttons: one choice per row, and clicking it again clears.
function pickOne(btn) {
  if (!btn.classList.contains('chip')) return;
  const group = btn.parentElement;
  const was = btn.classList.contains('on');
  $$('.chip', group).forEach((c) => c.classList.remove('on'));
  if (!was) btn.classList.add('on');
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

/* The button that was pressed stays lit while its sentence is being read, so
   on a page with two hundred identical buttons it is clear which one is
   talking — and that the tap was heard at all, on a phone with the sound off. */
function quiet() { $$('.say.playing').forEach((b) => b.classList.remove('playing')); }

function speak(sentence, btn) {
  if (!('speechSynthesis' in window)) return;
  speechSynthesis.cancel();
  quiet();
  const u = new SpeechSynthesisUtterance(sentence);
  if (voice) { u.voice = voice; u.lang = voice.lang; } else { u.lang = 'en-US'; }
  u.rate = Number($('#rate').value);
  if (btn) {
    btn.classList.add('playing');
    const stop = () => btn.classList.remove('playing');
    u.onend = stop;
    u.onerror = stop;
  }
  speechSynthesis.speak(u);
}

$('#voicePick').addEventListener('change', (e) => {
  voice = voices.find((v) => v.name === e.target.value) || voice;
  store.set('voice', e.target.value);
  speak('Let’s pick that up where we left off last week.');
});

$('#rate').addEventListener('change', () => {
  store.set('rate', $('#rate').value);
  speak('Say that again, a little more slowly.');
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

// Unfold the whole notebook — for looking back over a term, or for printing.
$('#openAll').addEventListener('click', () => {
  $$('.session').forEach((s) => setFold(s, true));
  setPanel(false);
});

/* Reveal every answer at once — for going over an exercise together, or for
   picking a session up in the middle. Sessions are unfolded first, or the
   answers would be filled in behind a closed lid. */
$('#showAll').addEventListener('click', () => {
  $$('.session').forEach((s) => setFold(s, true));

  $$('.gap:not(.solved)').forEach((gap) => {
    const right = $$('.opts .chip', gap)[Number(gap.dataset.answer)];
    $('.slot', gap).textContent = right.textContent;
    right.classList.add('done');
    gap.classList.add('solved');
  });

  $$('.mcq:not(.solved)').forEach((q) => {
    $$('.opts .chip', q)[Number(q.dataset.answer)].classList.add('done');
    q.classList.add('solved');
  });

  $$('.gaps').forEach((act) => tallyUp(act, '.gap'));
  $$('.mcqs').forEach((act) => tallyUp(act, '.mcq'));

  $$('.match').forEach((act) => {
    $$('.chip', act).forEach((c) => { c.classList.remove('picked'); c.classList.add('done'); });
    $('.tally .done', act).textContent = $$('.col-a .chip', act).length;
    act.classList.add('all-done');
  });

  $$('.card').forEach((c) => { c.classList.add('open'); c.setAttribute('aria-expanded', 'true'); });
  $$('.fix').forEach((f) => { f.classList.add('open'); f.setAttribute('aria-expanded', 'true'); });
  $$('.starters').forEach((s) => { s.hidden = false; });
  $$('.reveal').forEach((r) => r.setAttribute('aria-expanded', 'true'));
  setPanel(false);
});

// A reload is the reset: no answer is stored in either mode.
$('#reset').addEventListener('click', () => location.reload());

$('#clearMarks').addEventListener('click', () => {
  known = new Set();
  store.set('known', '[]');
  paintKnown();
});

$('#unteach').addEventListener('click', () => {
  TEACHER = false;
  store.set('teacher', '0');
  setMode('self', true);
  setPanel(false);
});

// ---------------------------------------------------------------- chrome

const links = new Map($$('.toc a').map((a) => [a.dataset.target, a]));

/* A contents link opens its session before the browser jumps to it — otherwise
   the anchor lands on a folded heading and nothing appears to happen. The
   hashchange handler below would do it too, but only if the hash actually
   changes: clicking the link for the session already showing does not fire
   one. */
$('#nav').addEventListener('click', (e) => {
  const a = e.target.closest('a');
  if (!a) return;
  openFor(a.dataset.target);
  closeNav();
});

/* The bar marks the session being read by measuring rather than with an
   IntersectionObserver: an open session is several screens tall while the
   folded ones are a heading each, so at any moment several straddle a sensible
   trigger band and the observer reports whichever fired last. */
const marks = [$('#top'), ...$$('.session')];
const navToggleLabel = $('#navToggleLabel');
const progress = $('#progress');

/* Keep the marked link inside the contents list WITHOUT ever scrolling the
   page. The obvious `a.scrollIntoView({ block: 'nearest' })` is the bug that
   made the older notebooks drift on their own:

   - `markHere` runs on every scroll event, so it fired dozens of times a
     second while the reader was scrolling;
   - `scrollIntoView` scrolls the nearest scrollable ANCESTOR, and when the
     contents list is not itself scrolling — a short list, or a narrow screen
     where it is a closed panel — that ancestor is the document; and
   - it inherited `scroll-behavior: smooth`, so each call started an animation
     that outlived the gesture and fought the next one.

   Scrolling the container by hand fixes all three at once: it moves only
   `.toc`, only when the link is actually outside its box, and instantly. */
function keepLinkVisible(a) {
  const box = a.closest('.toc');
  if (!box || box.scrollHeight <= box.clientHeight) return;
  /* Rect deltas rather than offsetTop: the link's offsetParent is whichever
     ancestor happens to be positioned, which is not reliably the scroll box,
     and subtracting the wrong origin silently pins scrollTop at 0. */
  const link = a.getBoundingClientRect();
  const view = box.getBoundingClientRect();
  if (link.top < view.top) box.scrollTop -= view.top - link.top;
  else if (link.bottom > view.bottom) box.scrollTop += link.bottom - view.bottom;
}

/* One pass per scroll event marks three things: the session being read, the
   part of it being read, and how far down the page the reader is. */
function markHere() {
  const line = 110;
  let here = marks[0];
  marks.forEach((m) => { if (m.getBoundingClientRect().top <= line) here = m; });

  let part = null;
  if (here.classList.contains('session') && !here.classList.contains('folded')) {
    $$('.part-head[id]', here).forEach((p) => { if (p.getBoundingClientRect().top <= line) part = p; });
  }

  links.forEach((a) => a.classList.remove('here', 'here-part'));
  const a = links.get(here.id);
  if (a) { a.classList.add('here'); keepLinkVisible(a); }
  const pa = part && links.get(part.id);
  if (pa) { pa.classList.add('here-part'); keepLinkVisible(pa); }

  const max = document.documentElement.scrollHeight - innerHeight;
  if (progress) progress.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
  document.body.classList.toggle('scrolled', scrollY > 700);

  /* The toggle is mobile-only, so it can carry the session number for
     free: where you are, right next to the way to move. */
  const n = here.classList.contains('session') ? $('.session-btn .n', here) : null;
  navToggleLabel.textContent = n ? n.textContent.trim() : 'Sessions 課程';
}

markHere();
addEventListener('scroll', markHere, { passive: true });
addEventListener('resize', markHere, { passive: true });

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
  quiet();
});

// Arriving on an anchor from outside, or editing the hash by hand.
addEventListener('hashchange', () => {
  // Typing #teach onto a page that is already open changes the hash without a
  // reload, so the claim has to be checked here as well.
  if (claimTeacher()) { setMode('teach', true); return; }
  const id = decodeURIComponent(location.hash.slice(1));
  const target = openFor(id);
  if (target) target.scrollIntoView();
});

/* Print is the handout, and a handout with folded sessions is blank paper. */
addEventListener('beforeprint', () => $$('.session').forEach((s) => setFold(s, true)));
