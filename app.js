var DESIGNS = {
  inv: [
    {n: 'كلاسيك', ly: 'center', f: 'amiri', bg: '#fdfaf0', ink: '#2a2119', ac: '#a8843c'},
    {n: 'ملكي', ly: 'band', f: 'amiri', bg: '#0d3a2f', ink: '#f6efdc', ac: '#c9a75e'},
    {n: 'كوفي', ly: 'open', f: 'kufi', bg: '#ffffff', ink: '#1d1d1b', ac: '#14213d'},
    {n: 'زخرفة', ly: 'corner', f: 'amiri', bg: '#fbf6ea', ink: '#2f2415', ac: '#9c6b2f'},
    {n: 'قوس', ly: 'arch', f: 'amiri', bg: '#fdfaf0', ink: '#2a2119', ac: '#8f6a33'},
    {n: 'شريط', ly: 'split', f: 'messiri', bg: '#7b1f2b', ink: '#fdf3e3', ac: '#d9b26a'},
    {n: 'ختم', ly: 'seal', f: 'amiri', bg: '#ffffff', ink: '#1b2a3a', ac: '#16324f'},
    {n: 'جانبي', ly: 'side', f: 'kufi', bg: '#f8f3e7', ink: '#2b2418', ac: '#2f5c43'},
    {n: 'شبكة', ly: 'grid', f: 'amiri', bg: '#fdfaf0', ink: '#2a2119', ac: '#a8843c'},
    {n: 'مائل', ly: 'diag', f: 'kufi', bg: '#f7f4ee', ink: '#1d1d1b', ac: '#a8422a'}
  ],
  cert: [
    {n: 'ذهبية', ly: 'center', f: 'amiri', bg: '#fffdf5', ink: '#241f18', ac: '#a8843c'},
    {n: 'كحلية', ly: 'band', f: 'amiri', bg: '#ffffff', ink: '#1b2a3a', ac: '#16324f'},
    {n: 'فاخرة', ly: 'open', f: 'messiri', bg: '#ffffff', ink: '#141414', ac: '#a8843c'},
    {n: 'ختم', ly: 'seal', f: 'amiri', bg: '#fffdf5', ink: '#241f18', ac: '#a8843c'},
    {n: 'قوس', ly: 'arch', f: 'amiri', bg: '#fdfaf0', ink: '#2a2119', ac: '#8f6a33'},
    {n: 'إطار', ly: 'grid', f: 'amiri', bg: '#fffdf5', ink: '#241f18', ac: '#a8843c'},
    {n: 'جانبية', ly: 'side', f: 'kufi', bg: '#ffffff', ink: '#16324f', ac: '#16324f'},
    {n: 'شريط', ly: 'split', f: 'amiri', bg: '#16324f', ink: '#f5f1e6', ac: '#c9a75e'},
    {n: 'زوايا', ly: 'corner', f: 'amiri', bg: '#fffdf5', ink: '#241f18', ac: '#b4914f'},
    {n: 'حديثة', ly: 'diag', f: 'kufi', bg: '#f7f7f5', ink: '#141414', ac: '#2f5c43'}
  ],
  cong: [
    {n: 'دافي', ly: 'center', f: 'amiri', bg: '#fdf4e6', ink: '#2b2117', ac: '#a8422a'},
    {n: 'كحلي', ly: 'band', f: 'amiri', bg: '#16233a', ink: '#f3ecdd', ac: '#c8a96a'},
    {n: 'بسيط', ly: 'open', f: 'kufi', bg: '#ffffff', ink: '#1d1d1b', ac: '#3d6b4a'},
    {n: 'ختم', ly: 'seal', f: 'amiri', bg: '#fdf4e6', ink: '#2b2117', ac: '#a8422a'},
    {n: 'قوس', ly: 'arch', f: 'amiri', bg: '#16233a', ink: '#f3ecdd', ac: '#c8a96a'},
    {n: 'شريط', ly: 'split', f: 'messiri', bg: '#3d6b4a', ink: '#f7f6ef', ac: '#e8d9a8'},
    {n: 'زوايا', ly: 'corner', f: 'amiri', bg: '#fdf4e6', ink: '#2b2117', ac: '#a8422a'},
    {n: 'شبكة', ly: 'grid', f: 'amiri', bg: '#eef2e8', ink: '#2b3d30', ac: '#3d6b4a'},
    {n: 'جانبي', ly: 'side', f: 'kufi', bg: '#16233a', ink: '#f3ecdd', ac: '#c8a96a'},
    {n: 'مائل', ly: 'diag', f: 'kufi', bg: '#f6f1e6', ink: '#2b2117', ac: '#a8422a'}
  ]
};

var CARDS = {
  inv: {
    kicker: 'دعوة',
    lead: '',
    labels: ['المناسبة', 'التفاصيل', 'التاريخ', 'من'],
    sample: ['فرح محمد وسارة', 'يتشرف محمد وسارة بدعوتكم لحضور حفل زفافهما، وحضوركم هو اللي يكمل الفرحة.', '', 'محمد وسارة']
  },
  cert: {
    kicker: 'شهادة تقدير',
    lead: 'تُمنح هذه الشهادة إلى',
    labels: ['اسم صاحب الشهادة', 'نص الشهادة', 'التاريخ', 'من'],
    sample: ['أحمد محمود عبد الله', 'تقديراً لجهده طوال الفصل الدراسي، وحسن تعاونه مع زملائه وانتظامه في العمل.', '', 'إدارة المدرسة']
  },
  cong: {
    kicker: 'مبروك',
    lead: '',
    labels: ['اسم صاحب المناسبة', 'نص التهنئة', 'التاريخ', 'من'],
    sample: ['محمود', 'النجاح ده مش صدفة، أنت تعبت في السنة كلها وعندك حق تفرح. عقبال كل اللي جاي.', '', 'يوسف']
  }
};

var today = '';
try {
  today = new Intl.DateTimeFormat('ar-EG', {weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'}).format(new Date());
} catch (e) {
  today = '';
}

var paper = document.getElementById('paper');
var stage = document.getElementById('stage');
var content = paper.querySelector('.content');
var state = {};
var current = 'inv';

Object.keys(CARDS).forEach(function (k) {
  var c = CARDS[k];
  state[k] = {title: c.sample[0], body: c.sample[1], date: today, from: c.sample[3], look: 0};
});

function save() {
  try {
    localStorage.setItem('krot', JSON.stringify({current: current, state: state}));
  } catch (e) {}
}

function load() {
  var d;
  try {
    d = JSON.parse(localStorage.getItem('krot'));
  } catch (e) {
    return;
  }
  if (!d || !d.state) return;
  Object.keys(CARDS).forEach(function (k) {
    var s = d.state[k];
    if (!s) return;
    state[k].title = String(s.title || '');
    state[k].body = String(s.body || '');
    state[k].date = String(s.date || '');
    state[k].from = String(s.from || '');
    var n = DESIGNS[k].length;
    state[k].look = typeof s.look === 'number' && s.look >= 0 && s.look < n ? s.look : 0;
  });
  if (CARDS[d.current]) current = d.current;
}

function designOf(k, i) {
  var list = DESIGNS[k];
  return list[i] || list[0];
}

function dress(el, k, d) {
  el.className = 'paper t-' + k + ' ly-' + d.ly + ' f-' + d.f;
  el.style.setProperty('--bg', d.bg);
  el.style.setProperty('--ink', d.ink);
  el.style.setProperty('--accent', d.ac);
}

function fitStage() {
  var box = stage.parentNode.clientWidth;
  var s = box / 794;
  if (window.matchMedia('(min-width:940px)').matches) {
    s = Math.min(s, (window.innerHeight - 210) / 1123);
  }
  s = Math.min(1, s);
  stage.style.width = Math.round(794 * s) + 'px';
  stage.style.height = Math.round(1123 * s) + 'px';
  paper.style.transform = 'scale(' + s + ')';
}

function fitText() {
  var k = 1;
  var n = 0;
  paper.style.setProperty('--k', 1);
  while (content.scrollHeight > content.clientHeight + 1 && k > 0.58 && n < 12) {
    k = Math.round((k - 0.04) * 100) / 100;
    paper.style.setProperty('--k', k);
    n++;
  }
}

function render() {
  var c = CARDS[current];
  var s = state[current];
  var d = designOf(current, s.look);
  document.getElementById('v-kicker').textContent = c.kicker;
  document.getElementById('v-lead').textContent = c.lead;
  document.getElementById('v-title').textContent = s.title;
  document.getElementById('v-body').textContent = s.body;
  document.getElementById('v-from').textContent = s.from;
  document.getElementById('v-date').textContent = s.date;
  dress(paper, current, d);
  fitText();
}

function scaleThumbs() {
  var box = document.querySelector('.thumb .mini');
  if (!box || !box.clientWidth) return;
  document.getElementById('looks').style.setProperty('--ts', box.clientWidth / 794);
}

function buildThumbs() {
  var box = document.getElementById('looks');
  var s = state[current];
  var c = CARDS[current];
  box.innerHTML = '';
  DESIGNS[current].forEach(function (d, i) {
    var b = document.createElement('div');
    b.className = 'thumb' + (s.look === i ? ' is-on' : '');
    b.setAttribute('role', 'button');
    b.tabIndex = 0;
    var mini = document.createElement('span');
    mini.className = 'mini';
    var clone = paper.cloneNode(true);
    clone.removeAttribute('id');
    Array.prototype.forEach.call(clone.querySelectorAll('[id]'), function (el) {
      el.removeAttribute('id');
    });
    dress(clone, current, d);
    clone.classList.add('tpaper');
    clone.querySelector('.kicker').textContent = c.kicker;
    clone.querySelector('.title').textContent = s.title;
    clone.querySelector('.body').textContent = s.body.slice(0, 70);
    clone.querySelector('.lead').textContent = c.lead;
    clone.querySelector('.who .val').textContent = s.from;
    clone.querySelector('.when .val').textContent = s.date;
    mini.appendChild(clone);
    var name = document.createElement('span');
    name.className = 'tname';
    name.textContent = d.n;
    b.appendChild(mini);
    b.appendChild(name);
    b.onclick = pick;
    b.onkeydown = function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); }
    };
    function pick() {
      state[current].look = i;
      Array.prototype.forEach.call(box.children, function (t, j) {
        t.className = 'thumb' + (j === i ? ' is-on' : '');
      });
      render();
      save();
    }
    box.appendChild(b);
  });
  scaleThumbs();
  requestAnimationFrame(scaleThumbs);
}

function setTemplate(k) {
  current = k;
  var c = CARDS[k];
  Array.prototype.forEach.call(document.querySelectorAll('.tab'), function (b) {
    b.classList.toggle('is-on', b.getAttribute('data-t') === k);
  });
  document.getElementById('lab-title').textContent = c.labels[0];
  document.getElementById('lab-body').textContent = c.labels[1];
  document.getElementById('lab-date').textContent = c.labels[2];
  document.getElementById('lab-from').textContent = c.labels[3];
  document.getElementById('in-title').value = state[k].title;
  document.getElementById('in-body').value = state[k].body;
  document.getElementById('in-date').value = state[k].date;
  document.getElementById('in-from').value = state[k].from;
  render();
  buildThumbs();
}

Array.prototype.forEach.call(document.querySelectorAll('.tab'), function (b) {
  b.onclick = function () {
    setTemplate(b.getAttribute('data-t'));
    save();
  };
});

['title', 'body', 'date', 'from'].forEach(function (f) {
  document.getElementById('in-' + f).addEventListener('input', function (e) {
    state[current][f] = e.target.value;
    render();
    save();
  });
});

document.getElementById('btn-print').onclick = function () {
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () {
      setTimeout(function () { window.print(); }, 80);
    });
  } else {
    window.print();
  }
};

window.addEventListener('resize', function () {
  fitStage();
  scaleThumbs();
});
window.addEventListener('load', scaleThumbs);
if (window.ResizeObserver) {
  new ResizeObserver(scaleThumbs).observe(document.getElementById('looks'));
}
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(scaleThumbs);
}

load();
setTemplate(current);
fitStage();
