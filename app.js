var DES = {
  inv: {d: 'd1', m: '#arch'},
  cert: {d: 'd2', m: '#seal'},
  cong: {d: 'd3', m: '#shamsa'}
};

var CARDS = {
  inv: {
    kicker: 'دعوة',
    lead: '',
    labels: ['المناسبة', 'التفاصيل', 'التاريخ', 'من'],
    sample: ['فرح محمود وسارة', 'يتشرف محمود وسارة بدعوتكم لحضور حفل زفافهما، وحضوركم معنا هو اللي يكمل الفرحة.', '', 'محمود وسارة']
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
  state[k] = {title: c.sample[0], body: c.sample[1], date: today, from: c.sample[3]};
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
  });
  if (CARDS[d.current]) current = d.current;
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
  while (content.scrollHeight > content.clientHeight + 1 && k > 0.6 && n < 14) {
    k = Math.round((k - 0.04) * 100) / 100;
    paper.style.setProperty('--k', k);
    n++;
  }
}

function render() {
  var c = CARDS[current];
  var s = state[current];
  var d = DES[current];
  paper.className = 'paper ' + d.d;
  paper.querySelector('.motif use').setAttribute('href', d.m);
  paper.querySelector('.kicker').textContent = c.kicker;
  paper.querySelector('.lead').textContent = c.lead;
  paper.querySelector('.title').textContent = s.title;
  paper.querySelector('.body').textContent = s.body;
  paper.querySelector('.who .val').textContent = s.from;
  paper.querySelector('.when .val').textContent = s.date;
  fitText();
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

window.addEventListener('resize', fitStage);

load();
setTemplate(current);
fitStage();

if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(function () {
    render();
    fitStage();
  });
}
