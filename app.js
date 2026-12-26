var cards = {
  inv: {
    kicker: 'دعوة',
    lead: '',
    looks: ['كلاسيك', 'حديث', 'أخضر'],
    labels: ['المناسبة', 'التفاصيل', 'التاريخ', 'من'],
    sample: ['فرح محمد وسارة', 'يتشرف محمد وسارة بدعوتكم لحضور حفل زفافهما، وحضوركم هو اللي يكمل الفرحة.', '', 'محمد وسارة']
  },
  cert: {
    kicker: 'شهادة تقدير',
    lead: 'تُمنح هذه الشهادة إلى',
    looks: ['ذهبي', 'أزرق', 'أبيض'],
    labels: ['اسم صاحب الشهادة', 'نص الشهادة', 'التاريخ', 'من'],
    sample: ['أحمد محمود عبد الله', 'تقديراً لجهده طوال الفصل الدراسي، وحسن تعاونه مع زملائه وانتظامه في العمل.', '', 'إدارة المدرسة']
  },
  cong: {
    kicker: 'مبروك',
    lead: '',
    looks: ['دافي', 'بسيط', 'كحلي'],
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

Object.keys(cards).forEach(function (k) {
  var c = cards[k];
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
  Object.keys(cards).forEach(function (k) {
    var s = d.state[k];
    if (!s) return;
    state[k].title = String(s.title || '');
    state[k].body = String(s.body || '');
    state[k].date = String(s.date || '');
    state[k].from = String(s.from || '');
    state[k].look = typeof s.look === 'number' && s.look >= 0 && s.look < 3 ? s.look : 0;
  });
  if (cards[d.current]) current = d.current;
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
  while (content.scrollHeight > content.clientHeight + 1 && k > 0.6 && n < 12) {
    k = Math.round((k - 0.04) * 100) / 100;
    paper.style.setProperty('--k', k);
    n++;
  }
}

function render() {
  var c = cards[current];
  var s = state[current];
  document.getElementById('v-kicker').textContent = c.kicker;
  document.getElementById('v-lead').textContent = c.lead;
  document.getElementById('v-title').textContent = s.title;
  document.getElementById('v-body').textContent = s.body;
  document.getElementById('v-from').textContent = s.from;
  document.getElementById('v-date').textContent = s.date;
  paper.className = 'paper t-' + current + ' l' + (s.look + 1);
  fitText();
}

function setTemplate(k) {
  current = k;
  var c = cards[k];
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
  var box = document.getElementById('looks');
  box.innerHTML = '';
  c.looks.forEach(function (name, i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'look' + (state[k].look === i ? ' is-on' : '');
    b.textContent = name;
    b.onclick = function () {
      state[k].look = i;
      setTemplate(k);
      save();
    };
    box.appendChild(b);
  });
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
  window.print();
};

window.addEventListener('resize', fitStage);

load();
setTemplate(current);
fitStage();
