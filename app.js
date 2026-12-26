var PALS = ['black', 'charcoal', 'cream', 'emerald', 'marble'];
var LAYS = {
  inv: ['i1', 'i2', 'i3', 'i4', 'i5'],
  cert: ['c1', 'c2', 'c3', 'c4', 'c5'],
  cong: ['g1', 'g2', 'g3', 'g4', 'g5']
};
var MSET = {
  i1: ['#spray', '#arch', '#shamsa', '#palm'],
  i2: ['#palm', '#fan', '#shamsa', '#seal'],
  i3: ['#arch', '#arch', '#arch', '#arch'],
  i4: ['#shamsa', '#seal', '#fan', '#spray'],
  i5: ['#seal', '#shamsa', '#fan', '#palm'],
  c1: ['#seal', '#shamsa', '#fan', '#palm'],
  c2: ['#seal', '#shamsa', '#arch', '#spray'],
  c3: ['#palm', '#fan', '#seal', '#shamsa'],
  c4: ['#shamsa', '#seal', '#fan', '#spray'],
  c5: ['#spray', '#arch', '#palm', '#shamsa'],
  g1: ['#shamsa', '#seal', '#fan', '#palm'],
  g2: ['#palm', '#fan', '#seal', '#shamsa'],
  g3: ['#shamsa', '#seal', '#fan', '#spray'],
  g4: ['#seal', '#shamsa', '#arch', '#palm'],
  g5: ['#spray', '#arch', '#palm', '#shamsa']
};
var LIM = {i1: .86, i2: .86, i3: .72, i4: .86, i5: .86, c1: .84, c2: .84, c3: .84, c4: .84, c5: .84, g1: .84, g2: .84, g3: .84, g4: .84, g5: .84};

var DES = {};
Object.keys(LAYS).forEach(function (sec) {
  DES[sec] = [];
  for (var i = 0; i < 20; i++) {
    var lay = LAYS[sec][i % 5];
    var block = Math.floor(i / 5);
    DES[sec].push({
      lay: lay,
      pal: PALS[(i + block) % 5],
      m: MSET[lay][block]
    });
  }
});

var CARDS = {
  inv: {
    kicker: 'دعوة',
    lead: '',
    labels: ['المناسبة', 'التفاصيل', 'التاريخ', 'من'],
    sample: ['محمود وسارة', 'يتشرف محمود وسارة بدعوتكم لحضور حفل زفافهما، وحضوركم معنا هو اللي يكمل الفرحة.', '', 'عائلة العريس']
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
var grid = document.getElementById('grid');
var content = paper.querySelector('.content');
var state = {};
var current = 'inv';

Object.keys(CARDS).forEach(function (k) {
  var c = CARDS[k];
  state[k] = {title: c.sample[0], body: c.sample[1], date: today, from: c.sample[3], pick: 0};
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
    state[k].pick = Math.min(19, Math.max(0, parseInt(s.pick, 10) || 0));
  });
  if (CARDS[d.current]) current = d.current;
}

function dims(sec) {
  return sec === 'cert' ? [1123, 794] : [794, 1123];
}

function applyDesign(el, d, sec) {
  el.setAttribute('data-sec', sec);
  el.setAttribute('data-lay', d.lay);
  el.setAttribute('data-pal', d.pal);
  el.querySelector('.motif use').setAttribute('href', d.m);
}

function fill(el, c, s) {
  el.querySelector('.kicker').textContent = c.kicker;
  el.querySelector('.lead').textContent = c.lead;
  el.querySelector('.title').textContent = s.title;
  el.querySelector('.body').textContent = s.body;
  el.querySelector('.who .val').textContent = s.from;
  el.querySelector('.when .val').textContent = s.date;
}

function fitStage() {
  var dm = dims(current);
  var box = stage.parentNode.clientWidth;
  var s = box / dm[0];
  if (window.matchMedia('(min-width:940px)').matches) {
    s = Math.min(s, (window.innerHeight - 210) / dm[1]);
  }
  s = Math.min(1, s);
  stage.style.width = Math.round(dm[0] * s) + 'px';
  stage.style.height = Math.round(dm[1] * s) + 'px';
  paper.style.transform = 'scale(' + s + ')';
}

function fitText() {
  var d = DES[current][state[current].pick];
  var card = paper.querySelector('.card');
  var lim = card.offsetHeight * (LIM[d.lay] || .84);
  var els = [paper.querySelector('.kicker'), paper.querySelector('.lead'), paper.querySelector('.title'), paper.querySelector('.body')];
  var title = paper.querySelector('.title');
  var rule = paper.querySelector('.rule');
  var k = 1;
  paper.style.setProperty('--k', 1);
  for (var n = 0; n < 16; n++) {
    var ok = true;
    var maxb = 0;
    els.forEach(function (e) {
      if (e && getComputedStyle(e).display !== 'none') {
        var b = e.offsetTop + e.offsetHeight;
        if (b > maxb) maxb = b;
      }
    });
    if (maxb > lim) ok = false;
    if (d.lay === 'i3' && title.offsetTop + title.offsetHeight > rule.offsetTop - 8) ok = false;
    if (ok) break;
    k = Math.round((k - 0.04) * 100) / 100;
    if (k < 0.6) break;
    paper.style.setProperty('--k', k);
  }
}

function render() {
  var c = CARDS[current];
  var s = state[current];
  applyDesign(paper, DES[current][s.pick], current);
  fill(paper, c, s);
  fitText();
}

function buildThumbs() {
  var dm = dims(current);
  grid.innerHTML = '';
  DES[current].forEach(function (d, i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'th' + (i === state[current].pick ? ' is-on' : '');
    var box = document.createElement('div');
    box.className = 'th-box';
    var p = paper.cloneNode(true);
    p.removeAttribute('id');
    Array.prototype.forEach.call(p.querySelectorAll('[id]'), function (e) { e.removeAttribute('id'); });
    p.style.transform = 'none';
    applyDesign(p, d, current);
    fill(p, CARDS[current], state[current]);
    box.appendChild(p);
    b.appendChild(box);
    var n = document.createElement('span');
    n.className = 'th-n';
    n.textContent = String(i + 1);
    b.appendChild(n);
    b.onclick = function () {
      state[current].pick = i;
      render();
      save();
      Array.prototype.forEach.call(grid.querySelectorAll('.th'), function (x, j) {
        x.classList.toggle('is-on', j === i);
      });
      var top = stage.getBoundingClientRect().top + window.pageYOffset - 12;
      if (window.pageYOffset > top) window.scrollTo(0, top);
    };
    grid.appendChild(b);
  });
  document.getElementById('pick-n').textContent = DES[current].length + ' شكل';
  sizeThumbs();
}

var CRECT = {inv: [117, 164, 560, 794], cert: [61, 57, 1000, 680], cong: [47, 211, 700, 700]};

function sizeThumbs() {
  var r = CRECT[current];
  var box = grid.querySelector('.th-box');
  if (!box) return;
  var w = box.clientWidth || 140;
  var s = w / r[2];
  Array.prototype.forEach.call(grid.querySelectorAll('.th-box'), function (b) {
    var p = b.querySelector('.paper');
    if (p) {
      p.style.transform = 'scale(' + s + ')';
      p.style.left = (-r[0] * s) + 'px';
      p.style.top = (-r[1] * s) + 'px';
      b.style.height = Math.round(r[3] * s) + 'px';
    }
  });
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
  fitStage();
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

var rt;
window.addEventListener('resize', function () {
  fitStage();
  clearTimeout(rt);
  rt = setTimeout(sizeThumbs, 120);
});

load();
setTemplate(current);

if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(function () {
    render();
    fitStage();
    sizeThumbs();
  });
}
