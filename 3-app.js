/* Document Number Generator
   Format: PROJECT-ORIGINATOR-DISCIPLINE-TYPE-SEQUENCE-REVISION
   Example: PH1-UECC-CIV-DWG-0001-R02
   Runs entirely in the browser. Nothing is uploaded or stored on a server. */

(function () {
  'use strict';

  var I18N = {
    en: {
      docTitle: 'Document Number Generator',
      appTitle: 'Document Number Generator',
      appSubtitle: 'Project · Originator · Discipline · Type · Sequence · Revision',
      formTitle: 'Build the number',
      labelProject: 'Project code',
      hintProject: '2–8 letters or digits. For example PH1.',
      labelOriginator: 'Originator',
      hintOriginator: 'The company or team that issues the document. For example UECC.',
      labelDiscipline: 'Discipline',
      labelType: 'Document type',
      labelSequence: 'Sequence',
      hintSequence: '1 to 9999. Shown as four digits.',
      labelRevision: 'Revision',
      hintRevision: '0 to 99. Shown as R00, R01, R02…',
      autoIncrement: 'Raise the sequence by one after each number',
      generate: 'Generate number',
      outputTitle: 'Generated document number',
      copy: 'Copy',
      copied: 'Copied',
      outputHint: 'Press Generate to build the number and see each segment explained.',
      historyTitle: 'Numbers from this session',
      clear: 'Clear',
      historyEmpty: 'Nothing yet. Each number you generate is listed here.',
      footer: 'Everything runs in your browser. No server, no account, no data leaves the page.',
      errProject: 'Use 2 to 8 letters or digits.',
      errOriginator: 'Use 2 to 8 letters or digits.',
      errSequence: 'Enter a whole number from 1 to 9999.',
      errRevision: 'Enter a whole number from 0 to 99.',
      segProject: 'Project',
      segOriginator: 'Originator',
      segDiscipline: 'Discipline',
      segType: 'Type',
      segSequence: 'Sequence',
      segRevision: 'Revision',
      copyItem: 'Copy',
      removeItem: 'Remove',
      cleared: 'List cleared'
    },
    ar: {
      docTitle: 'مولّد أرقام المستندات',
      appTitle: 'مولّد أرقام المستندات',
      appSubtitle: 'المشروع · الجهة · التخصص · النوع · المسلسل · المراجعة',
      formTitle: 'كوّن الرقم',
      labelProject: 'كود المشروع',
      hintProject: 'من 2 إلى 8 حروف أو أرقام، مثل PH1.',
      labelOriginator: 'الجهة المُصدرة',
      hintOriginator: 'الشركة أو الفريق الذي يُصدر المستند، مثل UECC.',
      labelDiscipline: 'التخصص',
      labelType: 'نوع المستند',
      labelSequence: 'المسلسل',
      hintSequence: 'من 1 إلى 9999، ويظهر بأربعة أرقام مثل 0001.',
      labelRevision: 'المراجعة',
      hintRevision: 'من 0 إلى 99، وتظهر بالصيغة R02 مثلًا.',
      autoIncrement: 'زيادة المسلسل واحدًا بعد كل رقم',
      generate: 'أنشئ الرقم',
      outputTitle: 'رقم المستند',
      copy: 'نسخ',
      copied: 'تم النسخ',
      outputHint: 'اضغط «أنشئ الرقم» ليظهر الرقم مع شرح كل جزء.',
      historyTitle: 'أرقام هذه الجلسة',
      clear: 'تفريغ',
      historyEmpty: 'لا يوجد شيء بعد. كل رقم تنشئه يظهر هنا.',
      footer: 'كل شيء يعمل داخل المتصفح. لا سيرفر ولا حساب، ولا تخرج أي بيانات من الصفحة.',
      errProject: 'استخدم من 2 إلى 8 حروف أو أرقام.',
      errOriginator: 'استخدم من 2 إلى 8 حروف أو أرقام.',
      errSequence: 'أدخل رقمًا صحيحًا من 1 إلى 9999.',
      errRevision: 'أدخل رقمًا صحيحًا من 0 إلى 99.',
      segProject: 'المشروع',
      segOriginator: 'الجهة',
      segDiscipline: 'التخصص',
      segType: 'النوع',
      segSequence: 'المسلسل',
      segRevision: 'المراجعة',
      copyItem: 'نسخ',
      removeItem: 'حذف',
      cleared: 'تم تفريغ القائمة'
    }
  };

  var DISCIPLINES = [
    ['CIV', 'Civil', 'مدني'],
    ['STR', 'Structural', 'إنشائي'],
    ['ARC', 'Architectural', 'معماري'],
    ['MEC', 'Mechanical', 'ميكانيكا'],
    ['ELE', 'Electrical', 'كهرباء'],
    ['PLA', 'Plumbing', 'صحي'],
    ['FIR', 'Fire Fighting', 'مكافحة حريق'],
    ['HVA', 'HVAC', 'تكييف'],
    ['COM', 'Communications / ICT', 'اتصالات'],
    ['GAS', 'Gas', 'غاز'],
    ['QAC', 'QA / QC', 'جودة'],
    ['HSE', 'HSE', 'سلامة وصحة مهنية'],
    ['PMT', 'Project Management', 'إدارة المشروع'],
    ['GEN', 'General', 'عام']
  ];

  var TYPES = [
    ['DWG', 'Drawing', 'لوحة'],
    ['SHD', 'Shop Drawing', 'رسم تنفيذي'],
    ['CAL', 'Calculation', 'حسابات'],
    ['SPC', 'Specification', 'مواصفات'],
    ['RPT', 'Report', 'تقرير'],
    ['SCH', 'Schedule', 'جدول زمني'],
    ['BOQ', 'Bill of Quantities', 'حصر كميات'],
    ['ITP', 'Inspection & Test Plan', 'خطة فحص واختبار'],
    ['MIR', 'Material Inspection Request', 'طلب فحص مواد'],
    ['RFI', 'Request for Information', 'استفسار فني'],
    ['SUB', 'Submittal', 'مستند مُقدَّم'],
    ['TRN', 'Transmittal', 'إرسالية'],
    ['LTR', 'Letter', 'خطاب'],
    ['MOM', 'Minutes of Meeting', 'محضر اجتماع'],
    ['NCR', 'Non-Conformance Report', 'تقرير عدم مطابقة'],
    ['ASB', 'As-Built', 'كما نُفِّذ'],
    ['TST', 'Test Report', 'تقرير اختبار']
  ];

  var state = { lang: 'en', history: [] };

  var el = {};
  ['project', 'originator', 'discipline', 'type', 'sequence', 'revision',
   'auto-increment', 'generate', 'output', 'segments', 'output-hint',
   'history', 'history-empty', 'clear-history', 'copy-output',
   'lang-en', 'lang-ar', 'error-project', 'error-originator',
   'error-sequence', 'error-revision'].forEach(function (id) {
    el[id] = document.getElementById(id);
  });

  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
  }

  function fillSelect(select, items) {
    select.innerHTML = '';
    items.forEach(function (item) {
      var option = document.createElement('option');
      option.value = item[0];
      option.dataset.en = item[1];
      option.dataset.ar = item[2];
      select.appendChild(option);
    });
  }

  function relabelSelect(select) {
    Array.prototype.forEach.call(select.options, function (option) {
      var name = state.lang === 'ar' ? option.dataset.ar : option.dataset.en;
      option.textContent = option.value + ' — ' + name;
    });
  }

  function applyLang(lang) {
    state.lang = lang === 'ar' ? 'ar' : 'en';
    var dict = I18N[state.lang];

    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
    document.title = dict.docTitle;

    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n]'), function (node) {
      var key = node.getAttribute('data-i18n');
      if (dict[key]) node.textContent = dict[key];
    });

    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n-placeholder]'), function (node) {
      var key = node.getAttribute('data-i18n-placeholder');
      if (dict[key]) node.placeholder = dict[key];
    });

    relabelSelect(el.discipline);
    relabelSelect(el.type);

    el['lang-en'].classList.toggle('is-active', state.lang === 'en');
    el['lang-ar'].classList.toggle('is-active', state.lang === 'ar');
    el['lang-en'].setAttribute('aria-pressed', String(state.lang === 'en'));
    el['lang-ar'].setAttribute('aria-pressed', String(state.lang === 'ar'));

    renderHistory();
    renderErrors({});
    if (el.output.dataset.parts) {
      renderSegments(JSON.parse(el.output.dataset.parts));
    }

    try { localStorage.setItem('dng.lang', state.lang); } catch (e) { /* storage may be blocked */ }
  }

  function cleanCode(value) {
    return String(value || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8);
  }

  function pad(number, width) {
    var text = String(number);
    while (text.length < width) text = '0' + text;
    return text;
  }

  function readForm() {
    var seqRaw = String(el.sequence.value).trim();
    var revRaw = String(el.revision.value).trim();
    return {
      project: cleanCode(el.project.value),
      originator: cleanCode(el.originator.value),
      discipline: el.discipline.value,
      type: el.type.value,
      sequenceRaw: seqRaw,
      revisionRaw: revRaw
    };
  }

  function validate(values) {
    var errors = {};
    if (!/^[A-Z0-9]{2,8}$/.test(values.project)) errors.project = t('errProject');
    if (!/^[A-Z0-9]{2,8}$/.test(values.originator)) errors.originator = t('errOriginator');

    var seq = Number(values.sequenceRaw);
    if (!values.sequenceRaw || !isFinite(seq) || Math.floor(seq) !== seq || seq < 1 || seq > 9999) {
      errors.sequence = t('errSequence');
    }

    var rev = Number(values.revisionRaw);
    if (values.revisionRaw === '' || !isFinite(rev) || Math.floor(rev) !== rev || rev < 0 || rev > 99) {
      errors.revision = t('errRevision');
    }
    return errors;
  }

  function renderErrors(errors) {
    [['project', 'error-project'], ['originator', 'error-originator'],
     ['sequence', 'error-sequence'], ['revision', 'error-revision']].forEach(function (pair) {
      var input = el[pair[0]];
      var box = el[pair[1]];
      var message = errors[pair[0]];
      input.classList.toggle('is-invalid', Boolean(message));
      input.setAttribute('aria-invalid', message ? 'true' : 'false');
      box.hidden = !message;
      box.textContent = message || '';
    });
  }

  function buildNumber(values) {
    var sequence = pad(Number(values.sequenceRaw), 4);
    var revision = 'R' + pad(Number(values.revisionRaw), 2);
    var parts = [values.project, values.originator, values.discipline, values.type, sequence, revision];
    return { number: parts.join('-'), parts: parts };
  }

  function renderSegments(parts) {
    var labels = [t('segProject'), t('segOriginator'), t('segDiscipline'), t('segType'), t('segSequence'), t('segRevision')];
    el.segments.innerHTML = '';
    parts.forEach(function (value, index) {
      var li = document.createElement('li');
      var label = document.createElement('span');
      label.className = 'seg-label';
      label.textContent = labels[index] || '';
      var val = document.createElement('span');
      val.className = 'seg-value';
      val.textContent = value;
      li.appendChild(label);
      li.appendChild(val);
      el.segments.appendChild(li);
    });
  }

  function timeLabel(date) {
    try {
      return date.toLocaleTimeString(state.lang === 'ar' ? 'ar-EG' : 'en-GB', { hour: '2-digit', minute: '2-digit' });
    } catch (e) {
      return '';
    }
  }

  function renderHistory() {
    el.history.innerHTML = '';
    el['history-empty'].hidden = state.history.length > 0;
    el['clear-history'].disabled = state.history.length === 0;
    el['clear-history'].style.opacity = state.history.length === 0 ? '.5' : '1';

    state.history.forEach(function (item, index) {
      var li = document.createElement('li');

      var number = document.createElement('span');
      number.className = 'h-num';
      number.textContent = item.number;

      var time = document.createElement('span');
      time.className = 'h-time';
      time.textContent = item.time;

      var copy = document.createElement('button');
      copy.type = 'button';
      copy.className = 'icon-btn';
      copy.textContent = t('copyItem');
      copy.addEventListener('click', function () { copyText(item.number, copy); });

      var remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'icon-btn';
      remove.textContent = '×';
      remove.setAttribute('aria-label', t('removeItem') + ' ' + item.number);
      remove.addEventListener('click', function () {
        state.history.splice(index, 1);
        renderHistory();
      });

      li.appendChild(number);
      li.appendChild(time);
      li.appendChild(copy);
      li.appendChild(remove);
      el.history.appendChild(li);
    });
  }

  function copyText(text, button) {
    function done() {
      if (!button) return;
      var original = button.textContent;
      button.classList.add('copied');
      button.textContent = t('copied');
      setTimeout(function () {
        button.classList.remove('copied');
        button.textContent = original;
      }, 1400);
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text, done); });
    } else {
      fallbackCopy(text, done);
    }
  }

  function fallbackCopy(text, done) {
    var area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', 'readonly');
    area.style.position = 'fixed';
    area.style.top = '-1000px';
    document.body.appendChild(area);
    area.select();
    try { document.execCommand('copy'); done(); } catch (e) { /* copy blocked */ }
    document.body.removeChild(area);
  }

  function generate() {
    var values = readForm();
    var errors = validate(values);
    renderErrors(errors);
    if (Object.keys(errors).length > 0) {
      var firstKey = Object.keys(errors)[0];
      if (el[firstKey]) el[firstKey].focus();
      return;
    }

    var built = buildNumber(values);

    el.output.textContent = built.number;
    el.output.dataset.parts = JSON.stringify(built.parts);
    el['output-hint'].textContent = '';
    renderSegments(built.parts);

    var exists = state.history.some(function (item) { return item.number === built.number; });
    if (!exists) {
      state.history.unshift({ number: built.number, time: timeLabel(new Date()) });
      renderHistory();
    }

    if (el['auto-increment'].checked) {
      var next = Number(values.sequenceRaw) + 1;
      el.sequence.value = String(next > 9999 ? 1 : next);
    }
  }

  fillSelect(el.discipline, DISCIPLINES);
  fillSelect(el.type, TYPES);

  el.generate.addEventListener('click', generate);
  el['copy-output'].addEventListener('click', function () {
    if (!el.output.dataset.parts) return;
    copyText(el.output.textContent, el['copy-output']);
  });
  el['clear-history'].addEventListener('click', function () {
    state.history = [];
    renderHistory();
  });
  el['lang-en'].addEventListener('click', function () { applyLang('en'); });
  el['lang-ar'].addEventListener('click', function () { applyLang('ar'); });

  ['project', 'originator'].forEach(function (key) {
    el[key].addEventListener('input', function () {
      var caretAtEnd = el[key].selectionStart === el[key].value.length;
      var cleaned = cleanCode(el[key].value);
      if (cleaned !== el[key].value) {
        el[key].value = cleaned;
        if (caretAtEnd) {
          try { el[key].setSelectionRange(cleaned.length, cleaned.length); } catch (e) { /* not supported */ }
        }
      }
    });
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Enter' && event.target.tagName !== 'BUTTON') {
      event.preventDefault();
      generate();
    }
  });

  var params = new URLSearchParams(window.location.search);
  var storedLang = null;
  try { storedLang = localStorage.getItem('dng.lang'); } catch (e) { storedLang = null; }
  var langParam = params.get('lang');
  applyLang(langParam === 'ar' || langParam === 'en' ? langParam : (storedLang || 'en'));
})();
