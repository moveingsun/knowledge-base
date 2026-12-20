// React track progress, kept in this browser's localStorage.
(function () {
  var KEY = 'kb-react-progress';
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function save(p) { try { localStorage.setItem(KEY, JSON.stringify(p)); } catch (e) {} }
  var P = {
    all: load,
    isDone: function (slug) { return !!load()[slug]; },
    set: function (slug, done) { var p = load(); if (done) p[slug] = Date.now(); else delete p[slug]; save(p); },
    reset: function () { save({}); }
  };
  window.ReactProgress = P;

  function pct(el, d, t) { var i = el && el.querySelector('i'); if (i) i.style.width = (t ? Math.round(100 * d / t) : 0) + '%'; if (el) el.setAttribute('aria-valuenow', d), el.setAttribute('aria-valuemax', t); }

  // Lesson page: <section id="complete" data-slug data-level>
  function lessonPage() {
    var box = document.getElementById('complete'); if (!box) return;
    var slug = box.dataset.slug, btn = document.getElementById('donebtn'), msg = document.getElementById('donemsg'), nxt = document.querySelector('.pn a.next');
    var levelSlugs = (document.body.dataset.levelSlugs || '').split(',').filter(Boolean);
    function paint() {
      var d = P.isDone(slug);
      btn.textContent = d ? '\u2713 Completed (undo)' : 'Mark as complete';
      btn.classList.toggle('is-done', d);
      btn.setAttribute('aria-pressed', d ? 'true' : 'false');
      msg.textContent = d ? 'Nice. This lesson is marked complete in this browser.' : 'Finished reading and tried the exercise? Mark it done to track your progress.';
      if (nxt) nxt.classList.toggle('next-hi', d);
      var all = P.all(), n = levelSlugs.filter(function (s) { return all[s]; }).length;
      var lv = document.getElementById('lvprog'); if (lv) lv.textContent = n + ' of ' + levelSlugs.length + ' done in this level';
      pct(document.getElementById('lvbar'), n, levelSlugs.length);
    }
    btn.addEventListener('click', function () { P.set(slug, !P.isDone(slug)); paint(); });
    paint();
  }

  // Home page React tab: cards with data-slug, groups with data-level
  function homePage() {
    var root = document.getElementById('react'); if (!root) return;
    function paint() {
      var all = P.all(), cards = [].slice.call(root.querySelectorAll('.card[data-slug]')), done = 0, next = null;
      cards.forEach(function (c) { var d = !!all[c.dataset.slug]; c.classList.toggle('done', d); if (d) done++; else if (!next) next = c; });
      document.getElementById('rx-count').textContent = done + ' of ' + cards.length + ' lessons complete';
      pct(document.getElementById('rx-bar'), done, cards.length);
      [].forEach.call(root.querySelectorAll('[data-level]'), function (g) {
        var cs = [].slice.call(g.querySelectorAll('.card[data-slug]')), d = cs.filter(function (c) { return all[c.dataset.slug]; }).length;
        var t = g.querySelector('.lvc'); if (t) t.textContent = d + ' of ' + cs.length + ' done';
        pct(g.querySelector('.pbar'), d, cs.length);
      });
      var go = document.getElementById('rx-next');
      if (next) { go.href = next.getAttribute('href'); go.textContent = (done ? 'Continue: ' : 'Start: ') + next.querySelector('b').textContent; go.hidden = false; }
      else { go.hidden = true; }
    }
    var rs = document.getElementById('rx-reset');
    if (rs) rs.addEventListener('click', function () { if (confirm('Clear all React lesson progress in this browser?')) { P.reset(); paint(); } });
    window.addEventListener('storage', paint);
    window.addEventListener('pageshow', paint);
    paint();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { lessonPage(); homePage(); });
  else { lessonPage(); homePage(); }
})();
