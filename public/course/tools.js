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
})();
