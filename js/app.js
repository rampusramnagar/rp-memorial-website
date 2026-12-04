/*!
 * R.P. Memorial Public School · Janardan Sewa Samiti — site engine
 * One renderer, two places it runs:
 *   1. At deploy time (scripts/build.js, Node) — writes finished HTML into every page,
 *      so visitors and Google get complete pages instantly (no loading flash).
 *   2. In the browser — adds interactivity, and renders custom pages / live previews
 *      straight from content/*.json.
 * Content is edited in /admin (Sveltia CMS). You should not need to edit this file.
 */
(function (root) {
  'use strict';

  var IS_NODE = typeof module !== 'undefined' && module.exports;
  var ICONS = IS_NODE ? require('./icons.js') : (root.RP_ICONS || {});

  /* ================================================================ helpers */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function list(a) { return Array.isArray(a) ? a : []; }
  function obj(o) { return o && typeof o === 'object' ? o : {}; }
  function url(u) {
    u = String(u == null ? '' : u).trim();
    if (!u || /^(javascript|data|vbscript):/i.test(u)) return '';
    return u;
  }
  function isExt(u) { return /^https?:\/\//i.test(u || ''); }
  function href(u) {
    var v = url(u);
    if (!v) return 'href="#"';
    return 'href="' + esc(v) + '"' + (isExt(v) ? ' target="_blank" rel="noopener"' : '');
  }
  function digits(s) { return String(s || '').replace(/\D/g, ''); }
  function slugify(s) { return String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function initials(name) {
    var clean = String(name || '').replace(/\[[^\]]*\]|\b(Late|Shri|Smt|Dr|Sri|Kumari|Mr|Mrs|Ms)\.?\b/gi, ' ');
    var parts = clean.split(/[\s.]+/).filter(function (w) { return /^[A-Za-z]/.test(w); }); // Latin initials only; Hindi names show an icon
    return parts.slice(0, 2).map(function (w) { return w[0]; }).join('').toUpperCase();
  }
  function icon(name, cls) {
    var body = ICONS[name] || ICONS['sparkles'] || '';
    return '<svg class="ico ' + (cls || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + body + '</svg>';
  }
  /* ================================================================ language */
  var LANG = 'en';
  var DICT = { hi: {"10-digit mobile number": "10 अंकों का मोबाइल नंबर", "Academic calendar": "शैक्षणिक कैलेंडर", "Academics": "शिक्षा", "Academics, Fees & Results": "शिक्षा, शुल्क और परिणाम", "Admissions": "प्रवेश", "Admissions 2026–27": "प्रवेश 2026–27", "Admissions, Blog & Inquiries": "प्रवेश, समाचार और पूछताछ", "All": "सभी", "All Faculty": "सभी शिक्षक", "All notices": "सभी सूचनाएँ", "Apply Now": "प्रवेश लें", "Apply for Admission": "प्रवेश के लिए आवेदन करें", "Ask AI": "AI से पूछें", "At school office": "विद्यालय कार्यालय में उपलब्ध", "Back to stories": "सभी लेखों पर वापस", "Back to top": "ऊपर जाएँ", "CSR · Education (Schedule VII)": "CSR · शिक्षा (अनुसूची VII)", "Class applying for / Organisation": "किस कक्षा के लिए / संस्था का नाम", "Close": "बंद करें", "Come and see the school for yourself.": "एक बार विद्यालय आकर स्वयं देखिए।", "Contact": "संपर्क", "Curriculum": "पाठ्यक्रम", "Delhi-NCR to Ramnagar, every weekend": "हर सप्ताहांत, दिल्ली-एनसीआर से रामनगर तक", "Digital Lab": "डिजिटल लैब", "Digital Lab & AI Academy": "डिजिटल लैब और AI अकादमी", "Documents to bring": "साथ लाने वाले दस्तावेज़", "Donate": "सहयोग करें", "Email the school": "विद्यालय को ईमेल करें", "Exam results portal": "परीक्षा परिणाम पोर्टल", "Faculty Directory": "शिक्षक परिचय", "Five steps from first visit to first day": "पहली मुलाक़ात से पहले दिन तक — पाँच आसान कदम", "Founders": "संस्थापक", "Free quizzes & certificates": "निःशुल्क क्विज़ और प्रमाण-पत्र", "From the first rhyme in Nursery to the last board paper in Class 10.": "नर्सरी की पहली कविता से कक्षा 10 के अंतिम बोर्ड पेपर तक।", "Full name": "पूरा नाम", "Get Directions": "रास्ता देखें", "Get directions": "रास्ता देखें", "Global grants": "अंतरराष्ट्रीय अनुदान", "Go to the home page": "मुखपृष्ठ पर जाएँ", "Governing body": "प्रबंध समिति", "Govt. schemes": "सरकारी योजनाएँ", "Hide announcement": "सूचना छिपाएँ", "Home": "मुखपृष्ठ", "How can we help?": "हम आपकी कैसे मदद करें?", "How to apply": "आवेदन कैसे करें", "In loving memory": "स्नेहिल स्मृति में", "Inquiry sent successfully": "आपकी पूछताछ भेज दी गई है", "Inquiry type": "पूछताछ का प्रकार", "It may have been moved or renamed. Try the menu above, or go back to the home page.": "हो सकता है यह पेज हटा दिया गया हो या उसका नाम बदल गया हो। ऊपर दिए मेनू का उपयोग करें या मुखपृष्ठ पर लौटें।", "Janardan Sewa Samiti & CSR Partnerships": "जनार्दन सेवा समिति और CSR साझेदारी", "Key dates this session": "इस सत्र की मुख्य तिथियाँ", "Leadership today": "वर्तमान नेतृत्व", "Leave this empty": "इसे खाली छोड़ें", "Legacy, leadership & faculty": "विरासत, नेतृत्व और शिक्षक", "Live notice board": "सूचना पट्ट", "Marksheets by class": "कक्षावार अंकपत्र", "Meet our 15 teachers": "हमारे 15 शिक्षकों से मिलिए", "Meet the Principal, walk through the classrooms and ask us anything. Monday to Saturday, 8 AM to 2 PM.": "प्रधानाचार्या से मिलिए, कक्षाएँ देखिए और जो भी पूछना हो, पूछिए। सोमवार से शनिवार, सुबह 8 से दोपहर 2 बजे तक।", "Message": "संदेश", "More": "और", "NRI & diaspora giving": "प्रवासी भारतीय सहयोग", "News": "समाचार", "No notices right now.": "अभी कोई सूचना नहीं है।", "Not found": "नहीं मिला", "Notice": "सूचना", "Notices &amp; circulars": "सूचनाएँ और परिपत्र", "Open": "खोलें", "Open in Google Maps": "Google Maps पर खोलें", "Opening this term": "इसी सत्र में शुरू", "Our Legacy": "हमारी विरासत", "Our Legacy, Leadership & Faculty": "हमारी विरासत, नेतृत्व और शिक्षक", "Our journey": "हमारी यात्रा", "Our work": "हमारा कार्य", "Page": "पेज", "Page not found": "पेज नहीं मिला", "Parent or representative": "अभिभावक या प्रतिनिधि का नाम", "Phone / WhatsApp": "फ़ोन / व्हाट्सऐप", "Please share the Janardan Sewa Samiti NGO dossier, registration details and current CSR projects.": "कृपया जनार्दन सेवा समिति की NGO फ़ाइल, पंजीकरण विवरण और वर्तमान CSR परियोजनाओं की जानकारी भेजें।", "Practise, then prove it": "अभ्यास करें, फिर परखें", "Preview mode: the form sends once the site is live on Netlify.": "पूर्वावलोकन: वेबसाइट Netlify पर चालू होने के बाद फ़ॉर्म भेजा जा सकेगा।", "Principal\\'s message": "प्रधानाचार्या का संदेश", "Programmes": "कार्यक्रम", "Read our full story": "हमारी पूरी कहानी पढ़ें", "Read the story": "पूरा पढ़ें", "Results": "परिणाम", "Results & circulars": "परिणाम और परिपत्र", "Results &amp; marksheets": "परिणाम और अंकपत्र", "Results portal": "परिणाम पोर्टल", "Send an Inquiry": "पूछताछ भेजें", "Send on WhatsApp": "व्हाट्सऐप पर भेजें", "Sewa Samiti": "सेवा समिति", "Share on WhatsApp": "व्हाट्सऐप पर साझा करें", "Smart classroom, frugal style": "कम ख़र्च में स्मार्ट क्लासरूम", "Sorry, the form could not be sent. Please try again, or use the WhatsApp button.": "क्षमा करें, फ़ॉर्म नहीं भेजा जा सका। कृपया दोबारा प्रयास करें या व्हाट्सऐप बटन का उपयोग करें।", "Step": "चरण", "Submit Official Inquiry": "पूछताछ जमा करें", "Subscribe on YouTube": "YouTube पर सब्सक्राइब करें", "The people who founded this school, the people who lead it today, and the fifteen teachers who make it work every day.": "वे लोग जिन्होंने यह विद्यालय बनाया, वे जो आज इसका नेतृत्व करते हैं, और वे पंद्रह शिक्षक जो हर दिन इसे चलाते हैं।", "The people who run the school": "विद्यालय का संचालन करने वाले", "The school WhatsApp number has not been added yet. Please submit the form instead.": "विद्यालय का व्हाट्सऐप नंबर अभी जोड़ा नहीं गया है। कृपया फ़ॉर्म जमा करें।", "The virtual bridge": "वर्चुअल सेतु", "Three programmes, one community": "तीन कार्यक्रम, एक समुदाय", "Three wings, one journey": "तीन विभाग, एक यात्रा", "Transparent fees": "पारदर्शी शुल्क", "Trustees & management committee": "न्यासी और प्रबंध समिति", "Two men whose belief in village children is the reason this school exists.": "वे दो व्यक्ति, जिनका गाँव के बच्चों पर भरोसा ही इस विद्यालय की नींव है।", "Video coming soon": "वीडियो जल्द आ रहा है", "View": "देखें", "Village / City": "गाँव / शहर", "Visit &amp; contact": "पता और संपर्क", "Visit the Digital Lab": "डिजिटल लैब देखें", "Volunteer as a mentor": "मेंटर के रूप में जुड़ें", "We could not find that page": "यह पेज नहीं मिला", "Weekend live schedule": "सप्ताहांत लाइव समय-सारणी", "What children learn": "बच्चे क्या सीखते हैं", "WhatsApp": "व्हाट्सऐप", "WhatsApp the Office": "कार्यालय को व्हाट्सऐप करें", "When to tune in": "कब जुड़ें", "Write to us": "हमें लिखें", "YouTube Live": "YouTube लाइव", "dedicated teachers": "समर्पित शिक्षक", "e.g. Class 6, or company name": "जैसे कक्षा 6, या कंपनी का नाम", "e.g. Ramnagar, Lar": "जैसे रामनगर, लार", "overview": "परिचय", "Track": "ट्रैक", "PGT Wing": "पीजीटी विभाग", "TGT Wing": "टीजीटी विभाग", "Primary & Skill Trainers": "प्राथमिक और कौशल प्रशिक्षक", "Skill Trainer": "कौशल प्रशिक्षक", "School Life": "विद्यालय जीवन", "AI & Tech": "AI और तकनीक", "NGO Impact": "समिति का कार्य", "Notices": "सूचनाएँ", "Events": "आयोजन", "Achievements": "उपलब्धियाँ", "Admissions ": "प्रवेश", "Circular": "परिपत्र", "Exams": "परीक्षा", "Holiday": "अवकाश", "Digital Academy": "डिजिटल अकादमी", "Event": "आयोजन", "Scholarship": "छात्रवृत्ति", "Language": "भाषा", "Skip to content": "मुख्य सामग्री पर जाएँ", "All rights reserved.": "सर्वाधिकार सुरक्षित।", "Results ": "परिणाम", "Open menu": "मेनू खोलें"} };
  function T(k) { return (LANG !== 'en' && DICT[LANG] && DICT[LANG][k]) || k; }
  var MONTHS_HI = ['जन', 'फ़र', 'मार्च', 'अप्रै', 'मई', 'जून', 'जुला', 'अग', 'सित', 'अक्टू', 'नव', 'दिस'];
  var MONTHS_LONG_HI = ['जनवरी', 'फ़रवरी', 'मार्च', 'अप्रैल', 'मई', 'जून', 'जुलाई', 'अगस्त', 'सितंबर', 'अक्टूबर', 'नवंबर', 'दिसंबर'];
  // Hindi falls back to English field-by-field: anything not yet translated shows in English.
  function merge(a, b) {
    if (b === undefined || b === null) return a;
    if (typeof b === 'string' && !b.trim()) return a;
    if (Array.isArray(a)) {
      if (!Array.isArray(b)) return a;
      return a.map(function (x, i) { return i < b.length ? merge(x, b[i]) : x; });
    }
    if (a && typeof a === 'object') {
      if (!b || typeof b !== 'object' || Array.isArray(b)) return a;
      var o = {};
      Object.keys(a).forEach(function (k) { o[k] = merge(a[k], b[k]); });
      Object.keys(b).forEach(function (k) { if (!(k in a)) o[k] = b[k]; });
      return o;
    }
    return (a === undefined || a === null || a === '') ? b : (typeof b === typeof a ? b : a);
  }
  // Content files are { "en": {...}, "hi": {...} } (Sveltia single-file i18n) or plain (theme, integrations).
  function localize(raw, lang) {
    var D = {};
    Object.keys(raw || {}).forEach(function (k) {
      var f = raw[k];
      if (f && typeof f === 'object' && (f.en || f.hi)) D[k] = lang === 'hi' ? merge(f.en || {}, f.hi || {}) : (f.en || {});
      else D[k] = f || {};
    });
    return D;
  }
  function parseDate(d) {
    var m = String(d || '').match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (!m) return null;
    return { y: +m[1], m: +m[2], d: +m[3] };
  }
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var MONTHS_LONG = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  function fmtDate(d, long) {
    var p = parseDate(d);
    if (!p) return esc(d || '');
    var m = LANG === 'hi' ? (long ? MONTHS_LONG_HI : MONTHS_HI) : (long ? MONTHS_LONG : MONTHS);
    return p.d + ' ' + m[p.m - 1] + ' ' + p.y;
  }
  function byDateDesc(a, b) { return String(b.date || '').localeCompare(String(a.date || '')); }

  function ytId(v) {
    v = String(v || '').trim();
    if (/^[\w-]{11}$/.test(v)) return v;
    var m = v.match(/(?:v=|youtu\.be\/|embed\/|shorts\/|live\/)([\w-]{11})/);
    return m ? m[1] : '';
  }
  function ytChannel(v) {
    var m = String(v || '').match(/(UC[\w-]{22})/);
    return m ? m[1] : '';
  }

  /* Mini markdown: headings, paragraphs, lists, bold, italic, links, quotes */
  function inline(s) {
    return esc(s)
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/(^|[^*])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>')
      .replace(/(^|\W)_([^_]+)_(?=\W|$)/g, '$1<em>$2</em>')
      .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function (_, t, u) {
        var v = url(u.replace(/&amp;/g, '&'));
        return v ? '<a href="' + esc(v) + '"' + (isExt(v) ? ' target="_blank" rel="noopener"' : '') + '>' + t + '</a>' : t;
      });
  }
  function md(src) {
    var lines = String(src || '').replace(/\r/g, '').split('\n');
    var out = [], para = [], listType = null, items = [];
    function flushPara() { if (para.length) { out.push('<p>' + inline(para.join(' ')) + '</p>'); para = []; } }
    function flushList() { if (listType) { out.push('<' + listType + '>' + items.map(function (i) { return '<li>' + inline(i) + '</li>'; }).join('') + '</' + listType + '>'); listType = null; items = []; } }
    lines.forEach(function (raw) {
      var line = raw.trim(), m;
      if (!line) { flushPara(); flushList(); return; }
      if ((m = line.match(/^(#{2,4})\s+(.*)$/))) { flushPara(); flushList(); var lv = Math.min(m[1].length + 1, 4); out.push('<h' + lv + '>' + inline(m[2]) + '</h' + lv + '>'); return; }
      if ((m = line.match(/^>\s?(.*)$/))) { flushPara(); flushList(); out.push('<blockquote>' + inline(m[1]) + '</blockquote>'); return; }
      if ((m = line.match(/^[-*]\s+(.*)$/))) { flushPara(); if (listType !== 'ul') { flushList(); listType = 'ul'; } items.push(m[1]); return; }
      if ((m = line.match(/^\d+[.)]\s+(.*)$/))) { flushPara(); if (listType !== 'ol') { flushList(); listType = 'ol'; } items.push(m[1]); return; }
      flushList(); para.push(line);
    });
    flushPara(); flushList();
    return out.join('\n');
  }

  /* Images: always inside a fixed-ratio frame so any uploaded JPEG fits cleanly */
  function img(src, alt, ratio, opts) {
    opts = opts || {};
    var s = url(src);
    var frame = 'frame ' + (ratio || 'r-4-3') + (opts.cls ? ' ' + opts.cls : '');
    if (!s) {
      return '<div class="' + frame + ' ph ' + (opts.portrait ? 'ph-portrait' : '') + '" role="img" aria-label="' + esc(alt) + '">' +
        (opts.portrait
          ? ((opts.mono || initials(alt)) ? '<span class="ph-mono">' + esc(opts.mono || initials(alt)) + '</span>' : '<span class="ph-mono">' + icon('user') + '</span>')
          : '<span class="ph-ico">' + icon(opts.icon || 'image') + '</span>') +
        (opts.caption ? '<span class="ph-cap">' + esc(opts.caption) + '</span>' : '') + '</div>';
    }
    return '<div class="' + frame + '"><img src="' + esc(s) + '" alt="' + esc(alt) + '" loading="' + (opts.eager ? 'eager' : 'lazy') + '" decoding="async" onerror="window.RPPH&&RPPH(this)"></div>';
  }

  function eyebrow(t) { return t ? '<p class="eyebrow">' + esc(t) + '</p>' : ''; }
  function head2(e, t, intro, center) {
    return '<div class="sec-head' + (center ? ' center' : '') + ' reveal">' + eyebrow(e) + (t ? '<h2>' + esc(t) + '</h2>' : '') + (intro ? '<p class="lead">' + esc(intro) + '</p>' : '') + '</div>';
  }
  function btn(label, link, kind, ic) {
    if (!label) return '';
    return '<a class="btn ' + (kind || 'btn-action') + '" ' + href(link) + '>' + (ic ? icon(ic) : '') + '<span>' + esc(label) + '</span></a>';
  }
  function hidden(pageData, key) { return list(obj(pageData).hidden_sections).indexOf(key) !== -1; }

  /* ================================================================ YouTube */
  function youtube(v, title, caption) {
    var id = ytId(v), ch = ytChannel(v);
    var inner;
    if (ch && !id) {
      inner = '<iframe src="https://www.youtube.com/embed/live_stream?channel=' + esc(ch) + '" title="' + esc(title) + '" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe>';
    } else if (id) {
      inner = '<button type="button" class="yt-facade" data-yt="' + esc(id) + '" aria-label="Play video: ' + esc(title) + '">' +
        '<img src="https://i.ytimg.com/vi/' + esc(id) + '/hqdefault.jpg" alt="" loading="lazy">' +
        '<span class="yt-play">' + icon('play') + '</span></button>';
    } else {
      inner = '<div class="yt-empty">' + icon('youtube', 'ico-xl') + '<p>' + T('Video coming soon') + '</p></div>';
    }
    return '<figure class="video"><div class="frame r-16-9 yt">' + inner + '</div>' + (caption ? '<figcaption>' + esc(caption) + '</figcaption>' : '') + '</figure>';
  }

  /* ================================================================ theme / head */
  var FONT_PRESETS = {
    classic: { display: '"Playfair Display", Georgia, serif', body: '"Plus Jakarta Sans", system-ui, sans-serif', css: 'family=Playfair+Display:ital,wght@0,600;0,700;0,800;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800' },
    heritage: { display: '"Noto Serif", Georgia, serif', body: '"Mukta", system-ui, sans-serif', css: 'family=Noto+Serif:ital,wght@0,600;0,700;1,600&family=Mukta:wght@400;500;600;700' },
    modern: { display: '"DM Serif Display", Georgia, serif', body: '"DM Sans", system-ui, sans-serif', css: 'family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@400;500;600;700' },
    clean: { display: '"Plus Jakarta Sans", system-ui, sans-serif', body: '"Plus Jakarta Sans", system-ui, sans-serif', css: 'family=Plus+Jakarta+Sans:wght@400;500;600;700;800' }
  };
  var RADII = { sharp: '4px', soft: '14px', rounded: '24px' };
  function hex(c, d) { return /^#[0-9a-f]{3,8}$/i.test(String(c || '').trim()) ? String(c).trim() : d; }
  function themeCSS(t) {
    t = obj(t);
    var f = FONT_PRESETS[t.font_preset] || FONT_PRESETS.classic;
    var dev = ', "Noto Serif Devanagari", serif', devb = ', "Mukta", "Noto Sans Devanagari", sans-serif';
    return ':root{--primary:' + hex(t.primary, '#0B1F3A') + ';--accent:' + hex(t.accent, '#D97706') + ';--action:' + hex(t.action, '#059669') +
      ';--bg:' + hex(t.background, '#F8FAFC') + ';--font-display:' + f.display.replace(/, (serif|system-ui, sans-serif)$/, '') + dev + ';--font-body:' + f.body.replace(/, (serif|system-ui, sans-serif)$/, '') + devb + ';--radius:' + (RADII[t.corner_style] || RADII.soft) + '}';
  }

  var PAGE_META = {
    home: { file: 'index.html', title: null },
    legacy: { file: 'legacy.html', title: 'Our Legacy, Leadership & Faculty' },
    academics: { file: 'academics.html', title: 'Academics, Fees & Results' },
    'digital-lab': { file: 'digital-lab.html', title: 'Digital Lab & AI Academy' },
    ngo: { file: 'ngo.html', title: 'Janardan Sewa Samiti & CSR Partnerships' },
    admissions: { file: 'admissions.html', title: 'Admissions, Blog & Inquiries' }
  };

  function findCustomPage(D, slug) {
    return list(obj(D.pages).pages).filter(function (p) { return slugify(p.slug || p.title) === slug; })[0];
  }
  function pageInfo(page, D) {
    var S = obj(D.site), B = obj(S.brand);
    var school = B.school_name || 'R.P. Memorial Public School';
    var desc = (obj(obj(S.home).hero).subheadline || '');
    var image = obj(obj(S.home).hero).image;
    var title;
    if (page === 'home') title = school + ', ' + (B.place || 'Ramnagar') + ' | ' + (B.society_name || 'Janardan Sewa Samiti');
    else if (page === 'page') {
      var cp = findCustomPage(D, D.slug);
      title = (cp ? cp.title : T('Page')) + ' | ' + school;
      if (cp && cp.description) desc = cp.description;
      if (cp && cp.hero_image) image = cp.hero_image;
    } else {
      var pd = obj(D[page]);
      title = T(PAGE_META[page].title) + ' | ' + school;
      if (obj(pd.hero).intro) desc = pd.hero.intro;
      if (obj(pd.hero).image) image = pd.hero.image;
    }
    return { title: title, desc: desc, image: image };
  }

  function renderHead(page, D) {
    var I = obj(D.integrations), info = pageInfo(page, D);
    var f = FONT_PRESETS[obj(D.theme).font_preset] || FONT_PRESETS.classic;
    var ga = String(I.google_analytics_id || '').trim();
    var out = [
      '<title>' + esc(info.title) + '</title>',
      '<meta name="description" content="' + esc(info.desc) + '">',
      '<meta property="og:type" content="website">',
      '<meta property="og:title" content="' + esc(info.title) + '">',
      '<meta property="og:description" content="' + esc(info.desc) + '">',
      info.image ? '<meta property="og:image" content="' + esc(url(info.image)) + '">' : '',
      '<meta name="theme-color" content="' + esc(hex(obj(D.theme).primary, '#0B1F3A')) + '">',
      I.search_console_verification ? '<meta name="google-site-verification" content="' + esc(I.search_console_verification) + '">' : '',
      '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>',
      '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?' + f.css + '&family=Mukta:wght@400;500;600;700&family=Noto+Serif+Devanagari:wght@600;700&display=swap" id="rp-fonts">',
      '<style id="rp-theme">' + themeCSS(D.theme) + '</style>'
    ];
    if (/^(G|UA)-[A-Z0-9-]+$/i.test(ga)) {
      out.push('<script async src="https://www.googletagmanager.com/gtag/js?id=' + esc(ga) + '"></script>' +
        '<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","' + esc(ga) + '");</script>');
    }
    return out.filter(Boolean).join('\n');
  }

  /* ================================================================ header */
  function navItems(D) {
    var S = obj(D.site);
    var items = list(S.navigation).map(function (n) { return { label: n.label, url: n.url, children: list(n.children) }; });
    var extra = list(obj(D.pages).pages).filter(function (p) { return p.show_in_nav; }).map(function (p) {
      return { label: p.title, url: '/p/' + slugify(p.slug || p.title) + '.html', description: p.description };
    });
    if (extra.length === 1) items.push({ label: extra[0].label, url: extra[0].url, children: [] });
    else if (extra.length > 1) items.push({ label: T('More'), url: extra[0].url, children: extra });
    return items;
  }
  function isActive(item, page, D) {
    var u = String(item.url || '');
    if (page === 'home') return u === '/' || u === '/index.html';
    if (page === 'page') return u === '/p/' + D.slug + '.html' || list(item.children).some(function (c) { return String(c.url) === '/p/' + D.slug + '.html'; });
    return u.indexOf(PAGE_META[page].file) !== -1;
  }

  function renderHeader(page, D) {
    var S = obj(D.site), B = obj(S.brand), C = obj(S.contact), A = obj(S.announcement), I = obj(D.integrations);
    var items = navItems(D);
    var phone = digits(C.phone);
    var social = [['youtube', C.youtube_url], ['facebook', C.facebook_url], ['instagram', C.instagram_url]].filter(function (s) { return url(s[1]); });

    var logo = url(B.logo)
      ? '<img class="logo-img" src="' + esc(B.logo) + '" alt="' + esc(B.school_name) + ' logo" onerror="this.hidden=true;this.nextElementSibling.hidden=false"><span class="crest" hidden>' + esc(B.monogram || initials(B.school_name).slice(0, 2)) + '</span>'
      : '<span class="crest">' + esc(B.monogram || initials(B.school_name).slice(0, 2)) + '</span>';

    var sw = '<div class="lang-switch" role="group" aria-label="Language / भाषा">' +
      '<button type="button" data-lang="en" aria-pressed="' + (LANG === 'en') + '" lang="en">English</button>' +
      '<button type="button" data-lang="hi" aria-pressed="' + (LANG === 'hi') + '" lang="hi">हिंदी</button></div>';
    var util = '<div class="utility"><div class="wrap utility-in">' +
      '<div class="u-left"><a href="mailto:' + esc(C.email) + '">' + icon('mail') + '<span>' + esc(C.email) + '</span></a>' +
      (phone.length >= 10 ? '<a href="tel:' + phone + '">' + icon('phone') + '<span>' + esc(C.phone) + '</span></a>' : '') +
      (C.office_hours ? '<span class="u-hours">' + icon('clock') + esc(C.office_hours) + '</span>' : '') + '</div>' +
      '<div class="u-right"><a href="/academics.html#results">' + T('Results') + '</a><a href="/admissions.html#blog">' + T('News') + '</a><a href="/admissions.html#inquiry">' + T('Contact') + '</a>' +
      social.map(function (s) { return '<a class="u-soc" ' + href(s[1]) + ' aria-label="' + s[0] + '">' + icon(s[0]) + '</a>'; }).join('') + sw + '</div></div></div>';

    var ann = '';
    if (A.enabled !== false && list(A.items).length) {
      var t = list(A.items).map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('<i aria-hidden="true">✦</i>');
      ann = '<div class="announce"><div class="wrap announce-in">' +
        '<span class="announce-tag">' + icon('megaphone') + T('Notice') + '</span>' +
        '<div class="ticker" aria-label="Announcements"><div class="ticker-track">' + t + '<i aria-hidden="true">✦</i><span aria-hidden="true">' + t.replace(/<span>/g, '<span aria-hidden="true">') + '</span><i aria-hidden="true">✦</i></div></div>' +
        (A.link_label ? '<a class="announce-link" ' + href(A.link_url) + '>' + esc(A.link_label) + icon('arrow-right') + '</a>' : '') +
        '<button class="announce-x" type="button" data-dismiss-announce aria-label="' + T('Hide announcement') + '">' + icon('x') + '</button></div></div>';
    }

    var nav = items.map(function (n, i) {
      var active = isActive(n, page, D) ? ' active' : '';
      if (!n.children.length) return '<li class="nav-item' + active + '"><a class="nav-link" ' + href(n.url) + '>' + esc(n.label) + '</a></li>';
      return '<li class="nav-item has-mega' + active + '"><a class="nav-link" ' + href(n.url) + ' aria-haspopup="true" aria-expanded="false">' + esc(n.label) + icon('chevron-down', 'caret') + '</a>' +
        '<div class="mega"><div class="mega-in"><div class="mega-intro"><p class="eyebrow">' + esc(n.label) + '</p><a class="mega-all" ' + href(n.url) + '>' + T('Open') + ' ' + esc(n.label) + icon('arrow-right') + '</a></div><ul class="mega-grid">' +
        n.children.map(function (c) { return '<li><a ' + href(c.url) + '><strong>' + esc(c.label) + '</strong>' + (c.description ? '<span>' + esc(c.description) + '</span>' : '') + '</a></li>'; }).join('') +
        '</ul></div></div></li>';
    }).join('');

    var drawer = items.map(function (n) {
      if (!n.children.length) return '<li><a ' + href(n.url) + '>' + esc(n.label) + '</a></li>';
      return '<li><details><summary>' + esc(n.label) + icon('chevron-down') + '</summary><ul><li><a ' + href(n.url) + '>' + esc(n.label) + ' · ' + T('overview') + '</a></li>' +
        n.children.map(function (c) { return '<li><a ' + href(c.url) + '>' + esc(c.label) + '</a></li>'; }).join('') + '</ul></details></li>';
    }).join('');

    return util + ann +
      '<header class="site-header"><div class="wrap header-in">' +
      '<a class="brand" href="/index.html" aria-label="' + esc(B.school_name) + ' home">' + logo +
      '<span class="brand-text"><strong>' + esc(B.school_name) + '</strong><span>' + esc(B.established) + ' · ' + esc(B.society_name) + '</span></span></a>' +
      '<nav class="main-nav" aria-label="Main"><ul>' + nav + '</ul></nav>' +
      '<div class="header-cta">' + btn(T('Apply Now'), '/admissions.html#inquiry', 'btn-action btn-sm', 'graduation-cap') +
      '<button class="menu-btn" type="button" aria-expanded="false" aria-label="' + T('Open menu') + '">' + icon('menu') + '</button></div></div>' +
      '<div class="drawer" hidden><ul>' + drawer + '</ul>' +
      '<div class="drawer-cta">' + btn(T('Apply for Admission'), '/admissions.html#inquiry', 'btn-action', 'graduation-cap') +
      (C.email ? '<a class="btn btn-ghost" href="mailto:' + esc(C.email) + '">' + icon('mail') + '<span>' + T('Email the school') + '</span></a>' : '') + '</div></div></header>';
  }

  /* ================================================================ footer + floating bar */
  function renderFooter(page, D) {
    var S = obj(D.site), B = obj(S.brand), C = obj(S.contact), I = obj(D.integrations);
    var phone = digits(C.phone);
    var cols = list(S.navigation).filter(function (n) { return list(n.children).length; }).slice(0, 3).map(function (n) {
      return '<div class="f-col"><p class="f-title">' + esc(n.label) + '</p><ul>' + list(n.children).map(function (c) { return '<li><a ' + href(c.url) + '>' + esc(c.label) + '</a></li>'; }).join('') + '</ul></div>';
    }).join('');
    var custom = list(obj(D.pages).pages).filter(function (p) { return p.show_in_footer; });
    var social = [['youtube', C.youtube_url], ['facebook', C.facebook_url], ['instagram', C.instagram_url], ['whatsapp', waHub(D)]].filter(function (s) { return url(s[1]); });

    var footer = '<footer class="site-footer"><div class="wrap">' +
      '<div class="f-top"><div class="f-brand"><a class="brand brand-light" href="/index.html">' + (url(B.logo) ? '<img class="logo-img logo-foot" src="' + esc(B.logo) + '" alt="" loading="lazy">' : '<span class="crest">' + esc(B.monogram || initials(B.school_name).slice(0, 2)) + '</span>') + '<span class="brand-text"><strong>' + esc(B.school_name) + '</strong><span>' + esc(B.place) + ' · ' + esc(B.established) + '</span></span></a>' +
      '<p>' + esc(B.footer_about) + '</p>' +
      (social.length ? '<div class="f-social">' + social.map(function (s) { return '<a ' + href(s[1]) + ' aria-label="' + s[0] + '">' + icon(s[0]) + '</a>'; }).join('') + '</div>' : '') + '</div>' +
      cols +
      '<div class="f-col f-contact"><p class="f-title">' + T('Visit &amp; contact') + '</p><address>' +
      '<p>' + icon('map-pin') + '<span>' + esc(C.address) + '</span></p>' +
      '<p>' + icon('mail') + '<a href="mailto:' + esc(C.email) + '">' + esc(C.email) + '</a></p>' +
      (phone.length >= 10 ? '<p>' + icon('phone') + '<a href="tel:' + phone + '">' + esc(C.phone) + '</a></p>' : '') +
      (C.office_hours ? '<p>' + icon('clock') + '<span>' + esc(C.office_hours) + '</span></p>' : '') +
      '</address>' + (url(C.maps_url) ? '<a class="btn btn-outline-light btn-sm" ' + href(C.maps_url) + '>' + icon('navigation') + '<span>' + T('Get directions') + '</span></a>' : '') + '</div></div>' +
      '<div class="f-bottom"><p>© ' + new Date().getFullYear() + ' ' + esc(B.school_name) + ' &amp; ' + esc(B.society_name) + '. ' + T('All rights reserved.') + '</p><p class="f-version">v2.0 • Bilingual Multi-Page Edition</p>' +
      (custom.length ? '<p class="f-pages">' + custom.map(function (p) { return '<a href="/p/' + esc(slugify(p.slug || p.title)) + '.html">' + esc(p.title) + '</a>'; }).join('') + '</p>' : '') +
      '</div></div></footer>';

    // Floating action bar — each button appears only when its setting is filled in /admin
    var fab = [];
    if (waNumber(D) || waHub(D)) fab.push('<a class="fab fab-wa" ' + href(waNumber(D) ? waChat(D) : waHub(D)) + ' aria-label="Chat on WhatsApp">' + icon('whatsapp') + '<span>' + T('WhatsApp') + '</span></a>');
    if (url(I.donation_url)) fab.push('<a class="fab fab-give" ' + href(I.donation_url) + '>' + icon('heart') + '<span>' + esc(I.donation_label || T('Donate')) + '</span></a>');
    if (url(I.ai_assistant_url)) fab.push('<a class="fab fab-ai" ' + href(I.ai_assistant_url) + '>' + icon('bot') + '<span>' + esc(I.ai_assistant_label || T('Ask AI')) + '</span></a>');
    fab.push('<button class="fab fab-top" type="button" data-top aria-label="' + T('Back to top') + '">' + icon('arrow-up') + '</button>');

    return footer + '<div class="fab-bar">' + fab.join('') + '</div>';
  }
  // Shared once per page (outside the two language copies)
  function renderGlobal(D) {
    var I = obj(D.integrations);
    return '<div class="modal" id="modal" hidden><div class="modal-bg" data-close></div><div class="modal-box" role="dialog" aria-modal="true" aria-label="Reader"><button class="modal-x" type="button" data-close aria-label="Close / बंद करें">' + icon('x') + '</button><div id="modal-body"></div></div></div>' +
      '<div class="toast" id="toast" role="status" aria-live="polite" hidden></div>' +
      (String(I.ai_assistant_embed || '').trim() ? '<div id="rp-ai-embed">' + I.ai_assistant_embed + '</div>' : '');
  }
  function waNumber(D) { var n = digits(obj(D.integrations).whatsapp_number); return n.length >= 10 && n.length <= 15 ? n : ''; }
  function waChat(D, text) { return 'https://wa.me/' + waNumber(D) + '?text=' + encodeURIComponent(text || obj(D.integrations).whatsapp_message || 'Namaste!'); }
  function waHub(D) { return url(obj(D.integrations).whatsapp_channel_url); }

  /* ================================================================ shared sections */
  function pageHero(h, crumb) {
    h = obj(h);
    var bg = url(h.image);
    return '<section class="page-hero' + (bg ? ' has-img' : '') + '">' +
      (bg ? '<img class="page-hero-bg" src="' + esc(bg) + '" alt="" fetchpriority="high" onerror="this.remove()">' : '') +
      '<div class="wrap page-hero-in reveal"><nav class="crumbs" aria-label="Breadcrumb"><a href="/index.html">' + T('Home') + '</a>' + icon('chevron-right') + '<span>' + esc(crumb) + '</span></nav>' +
      eyebrow(h.eyebrow) + '<h1>' + esc(h.title) + '</h1>' + (h.intro ? '<p class="lead">' + esc(h.intro) + '</p>' : '') + '</div></section>';
  }

  function personCard(p, opts) {
    p = obj(p); opts = opts || {};
    var memorial = /late|memory/i.test((p.name || '') + ' ' + (p.title || ''));
    return '<article class="person' + (memorial ? ' memorial' : '') + (opts.compact ? ' compact' : '') + ' reveal">' +
      '<div class="person-photo">' + img(p.photo, p.name, 'r-4-5', { portrait: true, mono: initials(p.name) }) +
      (memorial ? '<span class="person-flag">' + icon('flower-2') + T('In loving memory') + '</span>' : '') + '</div>' +
      '<div class="person-body">' + (p.title ? '<p class="person-title">' + esc(p.title) + '</p>' : '') +
      '<h3>' + esc(p.name) + '</h3>' +
      (p.role || p.qualification ? '<p class="person-role">' + esc([p.role, p.qualification].filter(Boolean).join(' · ')) + '</p>' : '') +
      (p.bio && !opts.noBio ? '<p class="person-bio">' + esc(p.bio) + '</p>' : '') + '</div></article>';
  }

  function noticesList(notices, limit) {
    var n = list(notices).slice().sort(byDateDesc).slice(0, limit || 99);
    if (!n.length) return '<p class="muted">' + T('No notices right now.') + '</p>';
    return '<ul class="notices">' + n.map(function (x) {
      var p = parseDate(x.date);
      var link = url(x.file) || url(x.link);
      return '<li class="notice"><span class="n-date">' + (p ? '<b>' + p.d + '</b>' + MONTHS[p.m - 1] + ' ' + String(p.y).slice(2) : '•') + '</span>' +
        '<span class="n-body"><span class="tag">' + esc(T(x.category)) + '</span><span class="n-title">' + esc(x.title) + '</span></span>' +
        (link ? '<a class="n-link" ' + href(link) + ' aria-label="Open notice: ' + esc(x.title) + '">' + icon(isExt(link) || /\.pdf$/i.test(link) ? 'download' : 'arrow-right') + '</a>' : '') + '</li>';
    }).join('') + '</ul>';
  }

  function resultsList(results, compact) {
    var r = list(results);
    return '<div class="results' + (compact ? ' compact' : '') + '">' + r.map(function (x) {
      var link = url(x.file) || url(x.link);
      return '<' + (link ? 'a ' + href(link) : 'div') + ' class="result' + (link ? '' : ' pending') + '">' +
        '<span class="r-ico">' + icon(link ? 'file-text' : 'folder-open') + '</span><span class="r-body"><strong>' + esc(x.class_name) + '</strong><span>' + esc(x.exam) + '</span></span>' +
        '<span class="r-state">' + (link ? T('View') + icon('arrow-right') : T('At school office')) + '</span></' + (link ? 'a' : 'div') + '>';
    }).join('') + '</div>';
  }

  /* ================================================================ page-builder blocks */
  function renderBlocks(blocks, placement) {
    return list(blocks).filter(function (b) { return (b.placement || 'bottom') === placement; }).map(renderBlock).join('');
  }
  function renderBlock(b) {
    b = obj(b);
    var id = b.anchor ? ' id="' + esc(slugify(b.anchor)) + '"' : '';
    switch (b.type) {
      case 'hero':
        return '<section class="blk blk-hero"' + id + '>' + (url(b.image) ? '<img class="blk-hero-bg" src="' + esc(b.image) + '" alt="" loading="lazy" onerror="this.remove()">' : '') +
          '<div class="wrap blk-hero-in reveal"><h2>' + esc(b.heading) + '</h2>' + (b.subtext ? '<p class="lead">' + esc(b.subtext) + '</p>' : '') +
          '<div class="btn-row">' + btn(b.button1_label, b.button1_url, 'btn-accent') + btn(b.button2_label, b.button2_url, 'btn-outline-light') + '</div></div></section>';
      case 'text_image':
        return '<section class="blk sec bg-' + esc(b.background || 'light') + '"' + id + '><div class="wrap split' + (b.layout === 'left' ? ' img-left' : '') + '">' +
          '<div class="split-text reveal">' + eyebrow(b.eyebrow) + '<h2>' + esc(b.heading) + '</h2><div class="prose">' + md(b.body) + '</div>' +
          (b.button_label ? '<div class="btn-row">' + btn(b.button_label, b.button_url, 'btn-action', 'arrow-right') + '</div>' : '') + '</div>' +
          '<div class="split-media reveal">' + img(b.image, b.heading, 'r-4-3', { cls: 'shadow' }) + '</div></div></section>';
      case 'video':
        return '<section class="blk sec bg-dark"' + id + '><div class="wrap narrow">' + head2('', b.heading, b.text, true) + '<div class="reveal">' + youtube(b.youtube, b.heading, b.caption) + '</div></div></section>';
      case 'gallery':
        return '<section class="blk sec"' + id + '><div class="wrap">' + head2('', b.heading, b.text) +
          '<div class="gallery">' + list(b.photos).map(function (p, i) {
            return '<button type="button" class="g-item reveal" data-lightbox="' + esc(url(p.image)) + '" data-caption="' + esc(p.caption) + '">' + img(p.image, p.caption || b.heading, 'r-4-3') + (p.caption ? '<span class="g-cap">' + esc(p.caption) + '</span>' : '') + '</button>';
          }).join('') + '</div></div></section>';
      case 'table':
        return '<section class="blk sec"' + id + '><div class="wrap">' + head2('', b.heading, b.text) + dataTable(b.columns, b.rows) + '</div></section>';
      case 'embed':
        var html = String(b.html || '').trim().replace(/<script\b/gi, '<script type="text/plain" data-rp-script');
        if (!html) return '';
        return '<section class="blk sec"' + id + '><div class="wrap">' + head2('', b.heading, b.text) +
          '<div class="embed reveal"' + (b.height ? ' style="min-height:' + esc(parseInt(b.height, 10) || 0) + 'px"' : '') + ' data-embed>' + html + '</div></div></section>';
      default: return '';
    }
  }
  function dataTable(columns, rows) {
    var cols = list(columns).map(function (c) { return typeof c === 'string' ? c : obj(c).label || ''; });
    return '<div class="table-wrap reveal"><table class="data-table"><thead><tr>' + cols.map(function (c) { return '<th scope="col">' + esc(c) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      list(rows).map(function (r) {
        var cells = Array.isArray(obj(r).cells) ? r.cells : String(obj(r).cells || '').split('|');
        return '<tr>' + cells.map(function (c, i) { return (i ? '<td data-label="' + esc(cols[i] || '') + '">' : '<th scope="row">') + esc(String(c).trim()) + (i ? '</td>' : '</th>'); }).join('') + '</tr>';
      }).join('') + '</tbody></table></div>';
  }

  function ctaBand(D) {
    return '<section class="cta-band"><div class="wrap cta-in reveal"><div><p class="eyebrow">' + T('Admissions 2026–27') + '</p><h2>' + T('Come and see the school for yourself.') + '</h2><p>' + T('Meet the Principal, walk through the classrooms and ask us anything. Monday to Saturday, 8 AM to 2 PM.') + '</p></div>' +
      '<div class="btn-row">' + btn(T('Send an Inquiry'), '/admissions.html#inquiry', 'btn-accent', 'arrow-right') +
      (waNumber(D) ? btn(T('WhatsApp the Office'), waChat(D), 'btn-outline-light', 'whatsapp') : btn(T('Get Directions'), obj(obj(D.site).contact).maps_url, 'btn-outline-light', 'navigation')) + '</div></div></section>';
  }

  /* ================================================================ HOME */
  function renderHome(D) {
    var S = obj(D.site), H = obj(S.home), hero = obj(H.hero), L = obj(S.leadership);
    var out = [];
    out.push('<section class="hero">' + (url(hero.image) ? '<img class="hero-bg" src="' + esc(hero.image) + '" alt="" fetchpriority="high" onerror="this.remove()">' : '') +
      '<div class="wrap hero-in"><div class="hero-copy reveal">' + eyebrow(hero.eyebrow) +
      '<h1>' + esc(hero.headline) + (hero.headline_accent ? ' <span>' + esc(hero.headline_accent) + '</span>' : '') + '</h1>' +
      '<p class="lead">' + esc(hero.subheadline) + '</p><div class="btn-row">' +
      btn(hero.primary_label, hero.primary_url, 'btn-accent btn-lg', 'graduation-cap') + btn(hero.secondary_label, hero.secondary_url, 'btn-glass btn-lg', 'play') +
      '</div></div></div></section>');
    out.push('<div class="wrap"><div class="metrics">' + list(H.metrics).map(function (m) {
      return '<div class="metric reveal"><span class="m-ico">' + icon(m.icon) + '</span><span><strong>' + esc(m.value) + '</strong><span>' + esc(m.label) + '</span></span></div>';
    }).join('') + '</div></div>');
    out.push(renderBlocks(H.blocks, 'top'));

    if (!hidden(H, 'purpose')) {
      var P = obj(H.purpose);
      out.push('<section class="sec"><div class="wrap">' + head2(P.eyebrow, P.title, P.intro, true) + '<div class="cards-4">' +
        list(P.cards).map(function (c, i) { return '<article class="icard reveal"><span class="icard-num">0' + (i + 1) + '</span><span class="icard-ico">' + icon(c.icon) + '</span><h3>' + esc(c.title) + '</h3><p>' + esc(c.text) + '</p></article>'; }).join('') +
        '</div></div></section>');
    }
    if (!hidden(H, 'spotlight')) {
      var SP = obj(H.spotlight);
      out.push('<section class="sec bg-tint"><div class="wrap">' + head2(SP.eyebrow, SP.title, SP.intro, true) + '<div class="people-4">' +
        [L.inspiration, L.founder, L.secretary, L.principal].map(function (p) { return personCard(p, { noBio: false, compact: true }); }).join('') +
        '</div><div class="center-row reveal">' + btn(T('Read our full story'), '/legacy.html', 'btn-primary', 'arrow-right') + btn(T('Meet our 15 teachers'), '/legacy.html#faculty', 'btn-ghost', 'users') + '</div></div></section>');
    }
    if (!hidden(H, 'notices')) {
      out.push('<section class="sec"><div class="wrap two-col">' +
        '<div class="panel reveal"><div class="panel-head"><h2 class="h3">' + icon('bell') + T('Live notice board') + '</h2><a class="link" href="/academics.html#results">' + T('All notices') + icon('arrow-right') + '</a></div>' + noticesList(S.notices, 4) + '</div>' +
        '<div class="panel panel-dark reveal"><div class="panel-head"><h2 class="h3">' + icon('award') + T('Results &amp; marksheets') + '</h2><a class="link" href="/academics.html#results">' + T('Results portal') + icon('arrow-right') + '</a></div>' + resultsList(list(S.results).slice(0, 4), true) + '</div>' +
        '</div></section>');
    }
    if (!hidden(H, 'life')) {
      var LF = obj(H.life);
      out.push('<section class="sec bg-tint"><div class="wrap">' + head2(LF.eyebrow, LF.title, LF.intro) + '<div class="cards-3">' +
        list(LF.cards).map(function (c) {
          var tag = url(c.link) ? 'a ' + href(c.link) : 'div';
          return '<' + tag + ' class="photo-card reveal">' + img(c.image, c.title, 'r-4-3') + '<div class="photo-card-body"><h3>' + esc(c.title) + '</h3><p>' + esc(c.text) + '</p></div></' + tag.split(' ')[0] + '>';
        }).join('') + '</div></div></section>');
    }
    if (!hidden(H, 'video')) {
      var V = obj(H.video);
      out.push('<section class="sec bg-dark"><div class="wrap split">' + '<div class="split-text reveal">' + eyebrow(V.eyebrow) + '<h2>' + esc(V.title) + '</h2><p class="lead">' + esc(V.text) + '</p><div class="btn-row">' + btn(T('Visit the Digital Lab'), '/digital-lab.html', 'btn-accent', 'arrow-right') + '</div></div>' +
        '<div class="split-media reveal">' + youtube(V.youtube, V.title, V.caption) + '</div></div></section>');
    }
    if (!hidden(H, 'voices')) {
      var VO = obj(H.voices), items = list(VO.items).filter(function (v) { return String(v.quote || '').trim(); });
      out.push('<section class="sec"><div class="wrap">' + head2(VO.eyebrow, VO.title, VO.intro, true) +
        (items.length
          ? '<div class="voices">' + items.map(function (v) {
            return '<figure class="voice reveal">' + icon('quote', 'voice-q') + '<blockquote>' + esc(v.quote) + '</blockquote><figcaption>' +
              (url(v.photo) ? img(v.photo, v.name, 'r-1-1', { cls: 'voice-photo' }) : '<span class="voice-mono">' + esc(initials(v.name)) + '</span>') +
              '<span><strong>' + esc(v.name) + '</strong><span>' + esc(v.relation) + '</span></span></figcaption></figure>';
          }).join('') + '</div>'
          : '<div class="invite reveal">' + icon('message-circle', 'ico-xl') + '<p>' + esc(VO.invite_text) + '</p><div class="btn-row">' +
            (waNumber(D) ? btn(T('Share on WhatsApp'), waChat(D, 'Namaste! I would like to share my experience of R.P. Memorial Public School:'), 'btn-action', 'whatsapp') : '') +
            btn(T('Write to us'), '/admissions.html?type=general#inquiry', 'btn-ghost', 'mail') + '</div></div>') +
        '</div></section>');
    }
    if (!hidden(H, 'faq')) {
      var F = obj(H.faq);
      out.push('<section class="sec bg-tint"><div class="wrap narrow">' + head2(F.eyebrow, F.title, '', true) + '<div class="faq">' +
        list(F.items).map(function (f, i) { return '<details class="faq-item reveal"' + (i === 0 ? ' open' : '') + '><summary>' + esc(f.q) + icon('chevron-down') + '</summary><div class="faq-a"><p>' + esc(f.a) + '</p></div></details>'; }).join('') +
        '</div></div></section>');
    }
    out.push('<div class="blocks-zone">' + renderBlocks(H.blocks, 'bottom') + '</div>');
    out.push(ctaBand(D));
    return out.join('\n');
  }

  /* ================================================================ LEGACY */
  function renderLegacy(D) {
    var S = obj(D.site), L = obj(S.leadership), G = obj(S.legacy);
    var out = [pageHero({ eyebrow: T('Our Legacy'), title: T('Legacy, leadership & faculty'), intro: T('The people who founded this school, the people who lead it today, and the fifteen teachers who make it work every day.'), image: obj(G.mentorship).image }, T('Our Legacy'))];
    out.push(renderBlocks(G.blocks, 'top'));
    if (!hidden(G, 'story')) {
      out.push('<section class="sec" id="story"><div class="wrap story-grid"><div class="reveal">' + eyebrow(G.eyebrow) + '<h2>' + esc(G.title) + '</h2><div class="prose prose-lg dropcap">' + md(G.story) + '</div>' +
        (G.quote ? '<blockquote class="pull-quote">' + icon('quote') + '<p>' + esc(G.quote) + '</p><cite>' + esc(G.quote_author) + '</cite></blockquote>' : '') + '</div>' +
        '<aside class="timeline reveal"><p class="eyebrow">' + T('Our journey') + '</p><ol>' + list(G.timeline).map(function (t) { return '<li><strong>' + esc(t.year) + '</strong><span>' + esc(t.text) + '</span></li>'; }).join('') + '</ol></aside></div></section>');
    }
    if (!hidden(G, 'leadership')) {
      var P = obj(L.principal);
      out.push('<section class="sec bg-tint" id="leadership"><div class="wrap">' + head2(T('Founders'), T('In loving memory'), T('Two men whose belief in village children is the reason this school exists.'), true) +
        '<div class="tributes">' + [L.inspiration, L.founder].map(function (p) {
          p = obj(p);
          return '<article class="tribute reveal"><div class="tribute-photo">' + img(p.photo, p.name, 'r-4-5', { portrait: true }) + '</div><div class="tribute-body"><p class="person-title">' + icon('flower-2') + esc(p.title) + '</p><h3>' + esc(p.name) + '</h3><p class="person-role">' + esc(p.role) + '</p><p>' + esc(p.bio) + '</p></div></article>';
        }).join('') + '</div>' +
        head2(T('Leadership today'), T('The people who run the school'), '', true) +
        '<div class="leaders-2">' + personCard(L.secretary) +
        '<article class="person principal reveal"><div class="person-photo">' + img(P.photo, P.name, 'r-4-5', { portrait: true }) + '</div><div class="person-body"><p class="person-title">' + esc(P.title) + '</p><h3>' + esc(P.name) + '</h3><p class="person-role">' + esc([P.role, P.qualification].filter(Boolean).join(' · ')) + '</p><p class="person-bio">' + esc(P.bio) + '</p></div></article></div>' +
        (P.message ? '<div class="message reveal"><p class="eyebrow">' + T('Principal\'s message') + '</p><blockquote>' + esc(P.message) + '</blockquote><p class="message-sign">— ' + esc(P.name) + ', ' + esc(P.title) + '</p></div>' : '') +
        (list(L.governing_body).length ? head2(T('Governing body'), T('Trustees & management committee'), '', true) + '<div class="people-3">' + list(L.governing_body).map(function (p) { return personCard(p, { compact: true }); }).join('') + '</div>' : '') +
        '</div></section>');
    }
    if (!hidden(G, 'letter') && obj(G.letter).body) {
      var LT = G.letter;
      out.push('<section class="sec" id="letter"><div class="wrap narrow"><article class="letter reveal"><p class="eyebrow">' + icon('mail') + esc(LT.title) + '</p><div class="prose prose-lg">' + md(LT.body) + '</div><p class="letter-sign"><strong>' + esc(LT.signature) + '</strong><span>' + esc(LT.signature_role) + '</span></p></article></div></section>');
    }
    if (!hidden(G, 'mentorship')) {
      var M = obj(G.mentorship);
      out.push('<section class="sec bg-dark" id="mentorship"><div class="wrap split"><div class="split-text reveal">' + eyebrow(M.eyebrow) + '<h2>' + esc(M.title) + '</h2><p class="lead">' + esc(M.text) + '</p><ul class="checks">' +
        list(M.points).map(function (p) { return '<li>' + icon('circle-check') + esc(p) + '</li>'; }).join('') + '</ul><div class="btn-row">' + btn(T('Volunteer as a mentor'), '/admissions.html?type=mentor#inquiry', 'btn-accent', 'heart-handshake') + '</div></div>' +
        '<div class="split-media reveal">' + img(M.image, M.title, 'r-4-3', { cls: 'shadow' }) + '</div></div></section>');
    }
    if (!hidden(G, 'faculty')) {
      var fac = list(S.faculty);
      var wings = [T('All Faculty')].concat(fac.map(function (f) { return f.wing; }).filter(function (w, i, a) { return w && a.indexOf(w) === i; }));
      out.push('<section class="sec" id="faculty"><div class="wrap">' + head2(T('Faculty Directory'), fac.length + ' ' + T('dedicated teachers'), G.faculty_intro, true) +
        '<div class="filters reveal" role="group" aria-label="Filter faculty by wing">' + wings.map(function (w, i) { return '<button type="button" class="chip" data-filter="' + (i ? esc(w) : '*') + '" aria-pressed="' + (i ? 'false' : 'true') + '">' + esc(T(w)) + '</button>'; }).join('') + '</div>' +
        '<div class="faculty" data-filter-grid>' + fac.map(function (f) {
          var name = String(f.name || '').trim();
          return '<article class="teacher reveal" data-group="' + esc(f.wing) + '"><div class="teacher-photo">' + img(f.photo, name || (f.designation + ' ' + f.subject), 'r-4-5', { portrait: true, mono: name ? initials(name) : (String(f.designation || '').length <= 3 ? f.designation : initials(f.designation)) }) +
            '<span class="badge badge-' + esc(slugify(f.designation)) + '">' + esc(T(f.designation)) + '</span></div><div class="teacher-body">' +
            (name ? '<h3>' + esc(name) + '</h3><p class="teacher-sub">' + esc(f.subject) + '</p>' : '<h3>' + esc(f.subject) + '</h3>') +
            (f.qualification ? '<p class="teacher-q">' + icon('graduation-cap') + esc(f.qualification) + '</p>' : '') +
            '<p class="teacher-bio">' + esc(f.bio) + '</p></div></article>';
        }).join('') + '</div></div></section>');
    }
    out.push('<div class="blocks-zone">' + renderBlocks(G.blocks, 'bottom') + '</div>', ctaBand(D));
    return out.join('\n');
  }

  /* ================================================================ ACADEMICS */
  function renderAcademics(D) {
    var A = obj(D.academics), S = obj(D.site), F = obj(A.fees);
    var out = [pageHero(A.hero, T('Academics')), renderBlocks(A.blocks, 'top')];
    if (!hidden(A, 'programmes')) {
      out.push('<section class="sec" id="programmes"><div class="wrap">' + head2(T('Programmes'), T('Three wings, one journey'), T('From the first rhyme in Nursery to the last board paper in Class 10.'), true) +
        list(A.programmes).map(function (p, i) {
          return '<div class="split prog' + (i % 2 ? ' img-left' : '') + '"><div class="split-text reveal"><span class="prog-ico">' + icon(p.icon) + '</span><p class="eyebrow">' + esc(p.classes) + '</p><h3 class="h2">' + esc(p.title) + '</h3><p class="lead">' + esc(p.text) + '</p><ul class="checks">' +
            list(p.points).map(function (x) { return '<li>' + icon('circle-check') + esc(x) + '</li>'; }).join('') + '</ul></div><div class="split-media reveal">' + img(p.image, p.title, 'r-4-3', { cls: 'shadow' }) + '</div></div>';
        }).join('') + '</div></section>');
    }
    if (!hidden(A, 'fees')) {
      out.push('<section class="sec bg-tint" id="fees"><div class="wrap">' + head2(T('Transparent fees'), F.title, F.intro, true) + dataTable(F.columns, F.rows) +
        (F.note ? '<p class="note reveal">' + icon('info') + esc(F.note) + '</p>' : '') +
        '<div class="cards-3 mt">' + list(F.scholarships).map(function (s) { return '<article class="icard reveal"><span class="icard-ico">' + icon('award') + '</span><h3>' + esc(s.title) + '</h3><p>' + esc(s.text) + '</p></article>'; }).join('') + '</div></div></section>');
    }
    if (!hidden(A, 'calendar')) {
      out.push('<section class="sec" id="calendar"><div class="wrap narrow">' + head2(T('Academic calendar'), T('Key dates this session'), '', true) + '<ol class="cal reveal">' +
        list(A.calendar).map(function (c) { return '<li><span class="cal-date">' + icon('calendar-days') + esc(c.date) + '</span><span>' + esc(c.event) + '</span></li>'; }).join('') + '</ol>' +
        (A.calendar_note ? '<p class="note reveal">' + icon('info') + esc(A.calendar_note) + '</p>' : '') + '</div></section>');
    }
    if (!hidden(A, 'results')) {
      out.push('<section class="sec bg-tint" id="results"><div class="wrap">' + head2(T('Results & circulars'), T('Exam results portal'), A.results_intro, true) +
        '<div class="two-col"><div class="panel reveal"><div class="panel-head"><h3>' + icon('award') + T('Marksheets by class') + '</h3></div>' + resultsList(S.results) + '</div>' +
        '<div class="panel reveal"><div class="panel-head"><h3>' + icon('bell') + T('Notices &amp; circulars') + '</h3></div>' + noticesList(S.notices) + '</div></div></div></section>');
    }
    out.push('<div class="blocks-zone">' + renderBlocks(A.blocks, 'bottom') + '</div>', ctaBand(D));
    return out.join('\n');
  }

  /* ================================================================ DIGITAL LAB */
  function renderDigital(D) {
    var G = obj(D['digital-lab']), C = obj(G.classroom), V = obj(G.live);
    var out = [pageHero(G.hero, T('Digital Lab')), renderBlocks(G.blocks, 'top')];
    if (!hidden(G, 'bridge')) {
      out.push('<section class="sec" id="bridge"><div class="wrap">' + head2(T('The virtual bridge'), T('Delhi-NCR to Ramnagar, every weekend'), '', true) + '<div class="bridge">' +
        list(G.bridge).map(function (b, i) { return '<div class="bridge-step reveal"><span class="bridge-ico">' + icon(b.icon) + '</span><span class="bridge-n">' + T('Step') + ' ' + (i + 1) + '</span><h3>' + esc(b.title) + '</h3><p>' + esc(b.text) + '</p></div>'; }).join('') + '</div></div></section>');
    }
    if (!hidden(G, 'classroom')) {
      out.push('<section class="sec bg-tint"><div class="wrap split"><div class="split-text reveal"><p class="eyebrow">' + T('Smart classroom, frugal style') + '</p><h2>' + esc(C.title) + '</h2><p class="lead">' + esc(C.text) + '</p><ul class="checks">' +
        list(C.points).map(function (p) { return '<li>' + icon('circle-check') + esc(p) + '</li>'; }).join('') + '</ul></div><div class="split-media reveal">' + img(C.image, C.title, 'r-4-3', { cls: 'shadow' }) + '</div></div></section>');
    }
    if (!hidden(G, 'live')) {
      out.push('<section class="sec bg-dark" id="live"><div class="wrap narrow">' + head2(T('YouTube Live'), V.title, V.text, true) + '<div class="reveal">' + youtube(V.youtube, V.title, V.caption) + '</div>' +
        (url(obj(obj(D.site).contact).youtube_url) ? '<div class="center-row reveal">' + btn(T('Subscribe on YouTube'), obj(D.site).contact.youtube_url, 'btn-accent', 'youtube') + '</div>' : '') + '</div></section>');
    }
    if (!hidden(G, 'schedule')) {
      out.push('<section class="sec" id="schedule"><div class="wrap">' + head2(T('Weekend live schedule'), T('When to tune in'), G.schedule_note, true) + '<div class="schedule">' +
        list(G.schedule).map(function (s) { return '<article class="slot reveal"><span class="slot-day">' + icon('calendar') + esc(s.day) + '</span><span class="slot-time">' + esc(s.time) + '</span><h3>' + esc(s.session) + '</h3><p>' + esc(s.audience) + '</p></article>'; }).join('') + '</div></div></section>');
    }
    if (!hidden(G, 'modules')) {
      out.push('<section class="sec bg-tint" id="modules"><div class="wrap">' + head2(T('Curriculum'), T('What children learn'), '', true) + '<div class="cards-3">' +
        list(G.modules).map(function (m) { return '<article class="module reveal"><span class="icard-ico">' + icon(m.icon) + '</span><p class="eyebrow">' + esc(m.level) + '</p><h3>' + esc(m.title) + '</h3><p>' + esc(m.text) + '</p><ul class="checks small">' + list(m.topics).map(function (t) { return '<li>' + icon('check') + esc(t) + '</li>'; }).join('') + '</ul></article>'; }).join('') + '</div></div></section>');
    }
    if (!hidden(G, 'quizzes')) {
      out.push('<section class="sec" id="quizzes"><div class="wrap">' + head2(T('Free quizzes & certificates'), T('Practise, then prove it'), '', true) + '<div class="cards-3">' +
        list(G.quizzes).map(function (q) {
          return '<article class="icard quiz reveal"><span class="icard-ico">' + icon('award') + '</span><h3>' + esc(q.title) + '</h3><p>' + esc(q.text) + '</p>' +
            (url(q.url) ? btn(q.label || T('Open'), q.url, 'btn-action btn-sm', 'arrow-right') : '<span class="soon">' + icon('clock') + T('Opening this term') + '</span>') + '</article>';
        }).join('') + '</div></div></section>');
    }
    out.push('<div class="blocks-zone">' + renderBlocks(G.blocks, 'bottom') + '</div>', ctaBand(D));
    return out.join('\n');
  }

  /* ================================================================ NGO */
  function renderNGO(D) {
    var N = obj(D.ngo), C = obj(N.csr);
    var out = [pageHero(N.hero, T('Sewa Samiti')), renderBlocks(N.blocks, 'top')];
    if (!hidden(N, 'about')) out.push('<section class="sec"><div class="wrap narrow"><p class="big-quote reveal">' + esc(N.about) + '</p></div></section>');
    if (!hidden(N, 'programmes')) {
      out.push('<section class="sec bg-tint" id="programmes"><div class="wrap">' + head2(T('Our work'), T('Three programmes, one community'), '', true) + '<div class="cards-3">' +
        list(N.programmes).map(function (p) {
          return '<article class="prog-card reveal">' + img(p.image, p.title, 'r-4-3') + '<div class="prog-card-body"><span class="icard-ico">' + icon(p.icon) + '</span><h3>' + esc(p.title) + '</h3><p>' + esc(p.text) + '</p><ul class="checks small">' +
            list(p.points).map(function (x) { return '<li>' + icon('check') + esc(x) + '</li>'; }).join('') + '</ul></div></article>';
        }).join('') + '</div></div></section>');
    }
    if (!hidden(N, 'csr')) {
      out.push('<section class="sec bg-dark" id="csr"><div class="wrap">' + head2(C.eyebrow, C.title, C.intro, true) +
        '<div class="chips-row reveal">' + ['NGO Darpan', T('CSR · Education (Schedule VII)'), T('Govt. schemes'), T('NRI & diaspora giving'), T('Global grants')].map(function (t) { return '<span class="chip-static">' + t + '</span>'; }).join('') + '</div>' +
        '<div class="cards-4 dark">' + list(C.interventions).map(function (x) { return '<article class="icard reveal"><span class="icard-ico">' + icon(x.icon) + '</span><h3>' + esc(x.title) + '</h3><p>' + esc(x.text) + '</p></article>'; }).join('') + '</div>' +
        '<div class="center-row reveal">' + btn(C.cta_label, C.cta_url, 'btn-accent btn-lg', 'file-text') + (url(obj(D.integrations).donation_url) ? btn(obj(D.integrations).donation_label || T('Donate'), D.integrations.donation_url, 'btn-outline-light btn-lg', 'heart') : '') + '</div>' +
        (C.compliance_note ? '<p class="note light reveal">' + icon('shield-check') + esc(C.compliance_note) + '</p>' : '') + '</div></section>');
    }
    out.push('<div class="blocks-zone">' + renderBlocks(N.blocks, 'bottom') + '</div>', ctaBand(D));
    return out.join('\n');
  }

  /* ================================================================ ADMISSIONS (+ blog + form) */
  function blogCard(p, featured) {
    return '<article class="post' + (featured ? ' featured' : '') + ' reveal" data-group="' + esc(p.category) + '">' +
      '<a class="post-media" href="#post-' + esc(p.slug) + '" data-post="' + esc(p.slug) + '">' + img(p.cover, p.title, featured ? 'r-16-10' : 'r-16-10') + '<span class="tag tag-solid">' + esc(T(p.category)) + '</span></a>' +
      '<div class="post-body"><p class="post-meta">' + icon('calendar') + fmtDate(p.date) + ' · ' + esc(p.author) + '</p><h3><a href="#post-' + esc(p.slug) + '" data-post="' + esc(p.slug) + '">' + esc(p.title) + '</a></h3><p>' + esc(p.summary) + '</p>' +
      '<a class="link" href="#post-' + esc(p.slug) + '" data-post="' + esc(p.slug) + '">' + T('Read the story') + icon('arrow-right') + '</a></div></article>';
  }
  function renderAdmissions(D) {
    var A = obj(D.admissions), Q = obj(A.inquiry), S = obj(D.site), C = obj(S.contact);
    var posts = list(obj(D.blogs).posts).slice().sort(byDateDesc);
    posts.forEach(function (p, i) { if (!p.slug) p.slug = slugify(p.title) || 'post-' + i; });
    var cats = ['All'].concat(posts.map(function (p) { return p.category; }).filter(function (c, i, a) { return c && a.indexOf(c) === i; }));
    var out = [pageHero(A.hero, T('Admissions')), renderBlocks(A.blocks, 'top')];
    if (!hidden(A, 'steps')) {
      out.push('<section class="sec" id="steps"><div class="wrap">' + head2(T('How to apply'), T('Five steps from first visit to first day'), '', true) + '<ol class="steps">' +
        list(A.steps).map(function (s, i) { return '<li class="step reveal"><span class="step-n">' + (i + 1) + '</span><h3>' + esc(s.title) + '</h3><p>' + esc(s.text) + '</p></li>'; }).join('') + '</ol>' +
        '<div class="docs reveal"><h3>' + icon('file-text') + T('Documents to bring') + '</h3><ul class="checks">' + list(A.documents).map(function (d) { return '<li>' + icon('circle-check') + esc(d) + '</li>'; }).join('') + '</ul>' +
        (A.documents_note ? '<p class="note">' + icon('info') + esc(A.documents_note) + '</p>' : '') + '</div></div></section>');
    }
    if (!hidden(A, 'blog')) {
      out.push('<section class="sec bg-tint" id="blog"><div class="wrap">' + head2(obj(A.blog).eyebrow, obj(A.blog).title, '', true) +
        '<div class="filters reveal" role="group" aria-label="Filter stories by category">' + cats.map(function (c, i) { return '<button type="button" class="chip" data-filter="' + (i ? esc(c) : '*') + '" aria-pressed="' + (i ? 'false' : 'true') + '">' + esc(T(c)) + '</button>'; }).join('') + '</div>' +
        '<div class="posts" data-filter-grid>' + posts.map(function (p, i) { var n = posts.length; return blogCard(p, (n % 3 === 2 && i === 0) || (n % 3 === 1 && n > 3 && (i === 0 || i === n - 1))); }).join('') + '</div>' +
        // Full articles are in the page (good for Google); the reader shows them in a pop-up.
        '<div class="articles" hidden>' + posts.map(function (p) {
          return '<article id="article-' + esc(p.slug) + '" data-article="' + esc(p.slug) + '"><div class="article-cover">' + img(p.cover, p.title, 'r-16-9') + '</div><div class="article-in"><p class="post-meta">' + esc(T(p.category)) + ' · ' + fmtDate(p.date, true) + ' · ' + esc(p.author) + '</p><h2>' + esc(p.title) + '</h2><p class="lead">' + esc(p.summary) + '</p><div class="prose prose-lg">' + md(p.body) + '</div>' +
            '<div class="article-share"><a class="btn btn-action btn-sm" target="_blank" rel="noopener" href="https://wa.me/?text=' + encodeURIComponent(p.title + ' — /admissions.html#post-' + p.slug) + '" data-share="' + esc(p.slug) + '">' + icon('whatsapp') + '<span>' + T('Share on WhatsApp') + '</span></a><button type="button" class="btn btn-ghost btn-sm" data-close>' + icon('arrow-left') + '<span>' + T('Back to stories') + '</span></button></div></div></article>';
        }).join('') + '</div></div></section>');
    }
    // The inquiry form stays in the finished HTML so Netlify Forms can detect it at deploy.
    out.push('<section class="sec" id="inquiry"><div class="wrap inquiry">' +
      '<div class="inquiry-side reveal">' + eyebrow(Q.eyebrow) + '<h2>' + esc(Q.title) + '</h2><p class="lead">' + esc(Q.intro) + '</p>' +
      '<ul class="contact-list"><li>' + icon('map-pin') + '<span>' + esc(C.address) + '</span></li><li>' + icon('mail') + '<a href="mailto:' + esc(C.email) + '">' + esc(C.email) + '</a></li>' +
      (digits(C.phone).length >= 10 ? '<li>' + icon('phone') + '<a href="tel:' + digits(C.phone) + '">' + esc(C.phone) + '</a></li>' : '') +
      (C.office_hours ? '<li>' + icon('clock') + '<span>' + esc(C.office_hours) + '</span></li>' : '') + '</ul>' +
      (url(C.maps_url) ? btn(T('Open in Google Maps'), C.maps_url, 'btn-ghost', 'navigation') : '') + '</div>' +
      '<form class="form inquiry-form reveal" name="school-inquiry" method="POST" action="/admissions.html?sent=1#inquiry" data-netlify="true" netlify-honeypot="bot-field" data-success="' + esc(Q.success) + '" data-csr-text="' + esc(T('Please share the Janardan Sewa Samiti NGO dossier, registration details and current CSR projects.')) + '">' +
      '<input type="hidden" name="form-name" value="school-inquiry"><p class="hp"><label>' + T('Leave this empty') + ' <input name="bot-field" tabindex="-1" autocomplete="off"></label></p>' +
      '<label class="full"><span>' + T('Inquiry type') + '</span><select name="inquiry_category">' + list(Q.categories).map(function (c) { return '<option>' + esc(c) + '</option>'; }).join('') + '</select></label>' +
      '<label><span>' + T('Full name') + ' <b>*</b></span><input name="full_name" required autocomplete="name" placeholder="' + T('Parent or representative') + '"></label>' +
      '<label><span>' + T('Phone / WhatsApp') + ' <b>*</b></span><input name="phone" type="tel" required inputmode="tel" autocomplete="tel" pattern="[0-9+\\-\\s]{10,15}" placeholder="' + T('10-digit mobile number') + '"></label>' +
      '<label><span>' + T('Class applying for / Organisation') + '</span><input name="class_or_org" placeholder="' + T('e.g. Class 6, or company name') + '"></label>' +
      '<label><span>' + T('Village / City') + '</span><input name="location" placeholder="' + T('e.g. Ramnagar, Lar') + '"></label>' +
      '<label class="full"><span>' + T('Message') + '</span><textarea name="message" rows="4" placeholder="' + T('How can we help?') + '"></textarea></label>' +
      '<div class="full form-actions"><button class="btn btn-primary" type="submit">' + icon('arrow-right') + '<span>' + T('Submit Official Inquiry') + '</span></button>' +
      '<button class="btn btn-action" type="button" data-wa-send>' + icon('whatsapp') + '<span>' + T('Send on WhatsApp') + '</span></button></div>' +
      '<p class="form-status full" role="status" aria-live="polite" hidden></p></form></div></section>');
    out.push('<div class="blocks-zone">' + renderBlocks(A.blocks, 'bottom') + '</div>');
    return out.join('\n');
  }

  /* ================================================================ CUSTOM PAGE */
  function renderCustom(D) {
    var p = findCustomPage(D, D.slug);
    if (!p) {
      return pageHero({ eyebrow: T('Page not found'), title: T('We could not find that page'), intro: T('It may have been moved or renamed. Try the menu above, or go back to the home page.') }, T('Not found')) +
        '<section class="sec"><div class="wrap center-row">' + btn(T('Go to the home page'), '/index.html', 'btn-primary', 'arrow-left') + '</div></section>';
    }
    return pageHero({ eyebrow: obj(obj(D.site).brand).school_name, title: p.title, intro: p.description, image: p.hero_image }, p.title) +
      list(p.blocks).map(renderBlock).join('') + ctaBand(D);
  }

  var RENDERERS = { home: renderHome, legacy: renderLegacy, academics: renderAcademics, 'digital-lab': renderDigital, ngo: renderNGO, admissions: renderAdmissions, page: renderCustom };

  // Renders one language. raw = all content files; extra = { slug } for custom pages.
  function renderLang(page, raw, lang, extra, withMain) {
    var prev = LANG; LANG = lang;
    try {
      var D = localize(raw, lang); if (extra) Object.keys(extra).forEach(function (k) { D[k] = extra[k]; });
      return '<div class="lang-root lang-' + lang + '" lang="' + lang + '">' + renderHeader(page, D) +
        '<main class="rp-main" id="content-' + lang + '">' + (withMain === false ? '' : (RENDERERS[page] || renderHome)(D)) + '</main>' +
        renderFooter(page, D) + '</div>';
    } finally { LANG = prev; }
  }
  function renderPage(page, raw, extra, withMain) {
    var en = localize(raw, 'en'); if (extra) Object.keys(extra).forEach(function (k) { en[k] = extra[k]; });
    LANG = 'hi'; var hiInfo = pageInfo(page, Object.assign(localize(raw, 'hi'), extra || {})); LANG = 'en';
    return {
      head: renderHead(page, en) + '\n<meta name="rp-title-hi" content="' + esc(hiInfo.title) + '">',
      body: renderLang(page, raw, 'en', extra, withMain) + renderLang(page, raw, 'hi', extra, withMain),
      global: renderGlobal(en)
    };
  }

  var CONTENT_FILES = { theme: 'theme.json', integrations: 'integrations.json', site: 'site-data.json', academics: 'academics.json', 'digital-lab': 'digital-lab.json', ngo: 'ngo.json', admissions: 'admissions.json', pages: 'pages.json', blogs: 'blogs.json' };

  var API = { renderPage: renderPage, localize: localize, md: md, slugify: slugify, esc: esc, CONTENT_FILES: CONTENT_FILES, PAGE_META: PAGE_META, findCustomPage: findCustomPage };

  if (IS_NODE) { module.exports = API; return; }

  /* ================================================================ BROWSER RUNTIME */
  var doc = root.document;
  var RAW = null;
  var PAGE = doc.documentElement.getAttribute('data-page') || 'home';

  function $(s, r) { return (r || doc).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || doc).querySelectorAll(s)); }
  function store(k, v, local) {
    try { var st = local ? root.localStorage : root.sessionStorage; if (v === undefined) return st.getItem(k); st.setItem(k, v); } catch (e) { return null; }
  }
  function curLang() { return doc.documentElement.classList.contains('l-hi') ? 'hi' : 'en'; }
  function activeRoot() { return $('.lang-' + curLang()) || doc.body; }
  function tr(k) { var prev = LANG; LANG = curLang(); var v = T(k); LANG = prev; return v; }
  function toast(msg) {
    var t = $('#toast'); if (!t) return;
    t.textContent = msg; t.hidden = false;
    clearTimeout(toast._t); toast._t = setTimeout(function () { t.hidden = true; }, 4500);
  }

  /* ---- language switch (choice remembered on every page via localStorage) */
  function setLang(l) {
    var html = doc.documentElement;
    html.classList.toggle('l-hi', l === 'hi');
    html.setAttribute('lang', l);
    store('rp-lang', l, true);
    $$('[data-lang]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === l)); });
    var hiTitle = $('meta[name="rp-title-hi"]');
    if (!setLang.enTitle) setLang.enTitle = doc.title;
    doc.title = l === 'hi' && hiTitle ? hiTitle.content : setLang.enTitle;
    activateScripts(activeRoot());
    initReveal();
  }

  function loadContent() {
    var keys = Object.keys(CONTENT_FILES);
    return Promise.all(keys.map(function (k) {
      return fetch('/content/' + CONTENT_FILES[k], { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : {}; }).catch(function () { return {}; });
    })).then(function (vals) { var D = {}; keys.forEach(function (k, i) { D[k] = vals[i]; }); return D; });
  }

  // Browser rendering: custom pages created after the last deploy, and ?preview=1
  // (see CMS edits before the site rebuilds).
  function hydrate() {
    return loadContent().then(function (raw) {
      RAW = raw;
      var extra = {};
      if (PAGE === 'page') extra.slug = (new URLSearchParams(root.location.search).get('slug') || (root.location.pathname.match(/\/p\/([^/]+)/) || [])[1] || '').toLowerCase().replace(/\.html$/, '');
      var R = renderPage(PAGE, raw, extra);
      var theme = $('#rp-theme'); if (theme) theme.textContent = themeCSS(raw.theme);
      var m = R.head.match(/<title>([^<]*)<\/title>/); if (m) { var t = doc.createElement('textarea'); t.innerHTML = m[1]; doc.title = setLang.enTitle = t.value; }
      var hm = R.head.match(/name="rp-title-hi" content="([^"]*)"/), meta = $('meta[name="rp-title-hi"]');
      if (hm) { if (!meta) { meta = doc.createElement('meta'); meta.name = 'rp-title-hi'; doc.head.appendChild(meta); } var t2 = doc.createElement('textarea'); t2.innerHTML = hm[1]; meta.content = t2.value; }
      $('#rp-body').innerHTML = R.body;
      $('#rp-global').innerHTML = R.global;
      doc.documentElement.setAttribute('data-rendered', 'true');
    });
  }

  // Embed-block scripts are stored inert and run only in the language being shown.
  function activateScripts(scope) {
    $$('script[data-rp-script]', scope).forEach(function (old) {
      var s = doc.createElement('script');
      Array.prototype.forEach.call(old.attributes, function (a) { if (a.name !== 'type' && a.name !== 'data-rp-script') s.setAttribute(a.name, a.value); });
      s.text = old.text;
      old.parentNode.replaceChild(s, old);
    });
    $$('#rp-ai-embed script:not([data-ran])').forEach(function (old) {
      if (old.dataset.ran) return;
      var s = doc.createElement('script');
      Array.prototype.forEach.call(old.attributes, function (a) { s.setAttribute(a.name, a.value); });
      s.text = old.text; s.setAttribute('data-ran', '1');
      old.parentNode.replaceChild(s, old);
    });
  }

  function initHeader() {
    var headers = $$('.site-header');
    var onScroll = function () {
      headers.forEach(function (h) { h.classList.toggle('scrolled', root.scrollY > 10); });
      $$('[data-top]').forEach(function (b) { b.classList.toggle('show', root.scrollY > 700); });
    };
    root.addEventListener('scroll', onScroll, { passive: true }); onScroll();
    if (store('rp-ann') === 'hidden') $$('.announce').forEach(function (a) { a.hidden = true; });

    headers.forEach(function (header) {
      var mb = $('.menu-btn', header), dr = $('.drawer', header);
      if (mb && dr) mb.addEventListener('click', function () {
        var open = dr.hidden; dr.hidden = !open; mb.setAttribute('aria-expanded', String(open));
        mb.innerHTML = icon(open ? 'x' : 'menu'); doc.body.classList.toggle('drawer-open', open);
      });
    });

    // Mega menu: hover on desktop, keyboard and tap support
    $$('.has-mega').forEach(function (li) {
      var link = li.querySelector('.nav-link'), t;
      function open() { clearTimeout(t); $$('.has-mega.open').forEach(function (o) { if (o !== li) { o.classList.remove('open'); o.querySelector('.nav-link').setAttribute('aria-expanded', 'false'); } }); li.classList.add('open'); link.setAttribute('aria-expanded', 'true'); }
      function close() { t = setTimeout(function () { li.classList.remove('open'); link.setAttribute('aria-expanded', 'false'); }, 120); }
      li.addEventListener('mouseenter', open); li.addEventListener('mouseleave', close);
      li.addEventListener('focusin', open); li.addEventListener('focusout', function (e) { if (!li.contains(e.relatedTarget)) close(); });
      link.addEventListener('click', function (e) { if (root.matchMedia('(hover: none)').matches && !li.classList.contains('open')) { e.preventDefault(); open(); } });
    });
    doc.addEventListener('keydown', function (e) { if (e.key === 'Escape') { $$('.has-mega.open').forEach(function (o) { o.classList.remove('open'); }); closeModal(); } });
  }

  var revealObs = 'IntersectionObserver' in root ? new IntersectionObserver(function (en) {
    en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); revealObs.unobserve(x.target); } });
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 }) : null;
  function initReveal() {
    var vh = root.innerHeight || 800;
    $$('.reveal:not(.in)', activeRoot()).forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (!revealObs || r.top < vh) el.classList.add('in'); else revealObs.observe(el);
    });
    $$('.reveal:not(.in)').forEach(function (el) { if (!activeRoot().contains(el)) el.classList.add('in'); });
    doc.documentElement.classList.add('reveal-ready');
  }

  function initFilters() {
    $$('.filters').forEach(function (group) {
      var grid = group.parentNode.querySelector('[data-filter-grid]'); if (!grid) return;
      group.addEventListener('click', function (e) {
        var b = e.target.closest('[data-filter]'); if (!b) return;
        $$('[data-filter]', group).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        var f = b.getAttribute('data-filter');
        $$('[data-group]', grid).forEach(function (card) { card.hidden = !(f === '*' || card.getAttribute('data-group') === f); card.classList.add('in'); });
      });
    });
  }

  /* ---- same-page anchors: both language copies share ids, so scroll within the visible one */
  function scrollToHash(hash, smooth) {
    if (!hash || hash.length < 2 || /^#post-/.test(hash)) return false;
    var id = decodeURIComponent(hash.slice(1));
    var el = activeRoot().querySelector('[id="' + id.replace(/"/g, '') + '"]');
    if (!el && id === 'content') el = $('.rp-main', activeRoot());
    if (!el) return false;
    el.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' });
    return true;
  }

  function openModal(html) {
    var m = $('#modal'); if (!m) return;
    $('#modal-body').innerHTML = html; m.hidden = false; doc.body.classList.add('modal-open');
    var x = $('.modal-x', m); if (x) x.focus();
  }
  function closeModal() {
    var m = $('#modal'); if (!m || m.hidden) return;
    m.hidden = true; doc.body.classList.remove('modal-open');
    if (/^#post-/.test(root.location.hash)) history.replaceState(null, '', root.location.pathname + root.location.search + '#blog');
  }
  function openPost(slug) {
    var a = activeRoot().querySelector('[data-article="' + (root.CSS && CSS.escape ? CSS.escape(slug) : slug) + '"]'); if (!a) return;
    openModal('<article class="article" lang="' + curLang() + '">' + a.innerHTML + '</article>');
    var share = $('#modal [data-share]');
    if (share) share.href = 'https://wa.me/?text=' + encodeURIComponent(($('#modal h2') || {}).textContent + '\n' + root.location.origin + root.location.pathname + '#post-' + slug);
    history.replaceState(null, '', root.location.pathname + root.location.search + '#post-' + slug);
  }

  function initClicks() {
    doc.addEventListener('click', function (e) {
      var t;
      if ((t = e.target.closest('[data-lang]'))) { setLang(t.getAttribute('data-lang')); return; }
      if ((t = e.target.closest('[data-yt]'))) {
        var id = t.getAttribute('data-yt');
        t.outerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '?autoplay=1&rel=0" title="YouTube video" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>';
        return;
      }
      if ((t = e.target.closest('[data-post]'))) { e.preventDefault(); openPost(t.getAttribute('data-post')); return; }
      if (e.target.closest('[data-close]')) { closeModal(); return; }
      if ((t = e.target.closest('[data-lightbox]'))) {
        var src = t.getAttribute('data-lightbox'); if (!src) return;
        openModal('<figure class="lightbox"><img src="' + esc(src) + '" alt="' + esc(t.getAttribute('data-caption')) + '"><figcaption>' + esc(t.getAttribute('data-caption')) + '</figcaption></figure>');
        return;
      }
      if (e.target.closest('[data-top]')) { root.scrollTo({ top: 0, behavior: 'smooth' }); return; }
      if (e.target.closest('[data-dismiss-announce]')) { $$('.announce').forEach(function (a) { a.hidden = true; }); store('rp-ann', 'hidden'); return; }
      // same-page hash links (e.g. "#faculty" or "/legacy.html#faculty" while on legacy.html)
      if ((t = e.target.closest('a[href*="#"]')) && !t.target) {
        var u = new URL(t.getAttribute('href'), root.location.href);
        var samePage = u.pathname === root.location.pathname || (u.pathname === '/index.html' && root.location.pathname === '/');
        if (samePage && u.search === root.location.search && scrollToHash(u.hash, true)) {
          e.preventDefault(); history.pushState(null, '', u.hash);
          $$('.drawer').forEach(function (d) { d.hidden = true; });
        }
      }
    });
    var m = root.location.hash.match(/^#post-(.+)$/);
    if (m) openPost(decodeURIComponent(m[1]));
    else if (root.location.hash) setTimeout(function () { scrollToHash(root.location.hash, false); }, 30);
  }

  function initForms() {
    var type = new URLSearchParams(root.location.search).get('type');
    $$('form.inquiry-form').forEach(function (form) {
      var status = $('.form-status', form), sel = $('[name=inquiry_category]', form);
      function say(ok, msg) { status.hidden = false; status.className = 'form-status full ' + (ok ? 'ok' : 'warn'); status.textContent = msg; }
      if (type && sel) {
        var map = { admission: 0, csr: 1, mentor: 2, general: 3 };
        if (map[type] != null && sel.options[map[type]]) sel.selectedIndex = map[type];
        if (type === 'csr') { var msg = $('[name=message]', form); if (msg && !msg.value) msg.value = form.getAttribute('data-csr-text') || ''; }
      }
      if (/[?&]sent=1/.test(root.location.search)) say(true, form.getAttribute('data-success'));

      form.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!form.reportValidity()) return;
        if (root.location.protocol === 'file:') { say(false, tr('Preview mode: the form sends once the site is live on Netlify.')); return; }
        var b = $('[type=submit]', form); b.disabled = true;
        fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(new FormData(form)).toString() })
          .then(function (r) { if (!r.ok) throw new Error(r.status); form.reset(); say(true, form.getAttribute('data-success')); toast(tr('Inquiry sent successfully')); })
          .catch(function () { say(false, tr('Sorry, the form could not be sent. Please try again, or use the WhatsApp button.')); })
          .then(function () { b.disabled = false; });
      });

      var wa = $('[data-wa-send]', form);
      if (wa) wa.addEventListener('click', function () {
        var n = $('[name=full_name]', form), p = $('[name=phone]', form);
        if (!n.reportValidity() || !p.reportValidity()) return;
        var num = doc.documentElement.getAttribute('data-wa') || (RAW && waNumber(RAW)) || '';
        if (!num) { toast(tr('The school WhatsApp number has not been added yet. Please submit the form instead.')); return; }
        var f = new FormData(form);
        var text = '*New inquiry: R.P. Memorial Public School*\n\n*Type:* ' + f.get('inquiry_category') + '\n*Name:* ' + f.get('full_name') + '\n*Phone:* ' + f.get('phone') +
          (f.get('class_or_org') ? '\n*Class / Organisation:* ' + f.get('class_or_org') : '') + (f.get('location') ? '\n*Village / City:* ' + f.get('location') : '') + (f.get('message') ? '\n\n' + f.get('message') : '');
        root.open('https://wa.me/' + num + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
      });
    });
  }

  function init() {
    setLang(curLang());
    initHeader(); initFilters(); initClicks(); initForms();
  }

  root.RPPH = function (el) { // broken image → branded placeholder, same frame
    var f = el.closest('.frame'); if (!f) { el.remove(); return; }
    f.classList.add('ph'); f.innerHTML = '<span class="ph-ico">' + icon('image') + '</span>';
  };

  function boot() {
    var needsRender = doc.documentElement.getAttribute('data-rendered') !== 'true' || /[?&]preview=1/.test(root.location.search);
    if (needsRender) hydrate().then(init).catch(function (e) { console.error('[RP] render failed', e); init(); });
    else init();
  }
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', boot); else boot();
  root.RP = API;
})(typeof window !== 'undefined' ? window : globalThis);
