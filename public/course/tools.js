/* Shared by the /course/ tool pages (2026-12-02 UX pass).

   courseUndo(text, undo): after a clear or a delete, a dark bar at the
   bottom says what happened, with 復原, for six seconds — instead of an
   「確定嗎？」 box before it. The page snapshots its own state and hands
   back a function that puts it back.

   The header's links scroll sideways on a phone; the page you are on is
   brought into view. */
window.courseUndo = (function () {
  var box = null, timer = null;
  function close() { if (box) { box.remove(); box = null; } clearTimeout(timer); }
  return function (text, undo) {
    close();
    box = document.createElement('div');
    box.className = 'undo'; box.setAttribute('role', 'status');
    var t = document.createElement('span'); t.textContent = text;
    var b = document.createElement('button'); b.type = 'button'; b.textContent = '復原';
    b.onclick = function () { close(); undo(); };
    box.appendChild(t); box.appendChild(b);
    document.body.appendChild(box);
    timer = setTimeout(close, 6000);
  };
})();
(function () {
  var nav = document.querySelector('.tnav'), here = nav && nav.querySelector('[aria-current]');
  if (here && nav.scrollWidth > nav.clientWidth) nav.scrollLeft = Math.max(0, here.offsetLeft - nav.offsetLeft - 24);
  // the edge that hides more links fades (2026-12-10), so a phone shows
  // there is more to the right (時段選項, 直播時間表 were out of sight)
  if (!nav) return;
  function edges() {
    var room = nav.scrollWidth - nav.clientWidth;
    nav.classList.toggle('more-l', room > 2 && nav.scrollLeft > 2);
    nav.classList.toggle('more-r', room > 2 && nav.scrollLeft < room - 2);
  }
  nav.addEventListener('scroll', edges, { passive: true });
  window.addEventListener('resize', edges);
  edges();
})();

/* coursePass(title, note, done): the short-link passcode, asked inside the
   page and typed as dots (2026-12-10; was prompt(), which shows it). done
   gets what was typed ('' for 取消) inside the tap itself, so a copy to
   the clipboard can follow on iPhone. */
window.coursePass = function (title, note, done) {
  var bg = document.createElement('div'); bg.className = 'pass-bg';
  var f = document.createElement('form'); f.className = 'pass-card'; f.setAttribute('role', 'dialog'); f.setAttribute('aria-modal', 'true');
  var h = document.createElement('h2'); h.textContent = title; h.id = 'pass-h'; f.setAttribute('aria-labelledby', 'pass-h');
  f.appendChild(h);
  if (note) { var p = document.createElement('p'); p.textContent = note; f.appendChild(p); }
  var row = document.createElement('div'); row.className = 'pass-row';
  var inp = document.createElement('input'); inp.type = 'password'; inp.autocomplete = 'off'; inp.setAttribute('aria-label', '密碼');
  inp.autocapitalize = 'off'; inp.spellcheck = false; inp.setAttribute('enterkeyhint', 'done');
  var eye = document.createElement('button'); eye.type = 'button'; eye.textContent = '顯示';
  eye.onclick = function () { var show = inp.type === 'password'; inp.type = show ? 'text' : 'password'; eye.textContent = show ? '隱藏' : '顯示'; inp.focus(); };
  row.appendChild(inp); row.appendChild(eye); f.appendChild(row);
  var btns = document.createElement('div'); btns.className = 'pass-btns';
  var no = document.createElement('button'); no.type = 'button'; no.textContent = '取消';
  var ok = document.createElement('button'); ok.type = 'submit'; ok.className = 'ok'; ok.textContent = '確定';
  btns.appendChild(no); btns.appendChild(ok); f.appendChild(btns);
  bg.appendChild(f); document.body.appendChild(bg);
  var over = false;
  function end(v) { if (over) return; over = true; bg.remove(); document.removeEventListener('keydown', esc); done(v); }
  function esc(e) { if (e.key === 'Escape') end(''); }
  f.onsubmit = function (e) { e.preventDefault(); end(inp.value.trim()); };
  no.onclick = function () { end(''); };
  bg.addEventListener('click', function (e) { if (e.target === bg) end(''); });
  document.addEventListener('keydown', esc);
  inp.focus();
};
