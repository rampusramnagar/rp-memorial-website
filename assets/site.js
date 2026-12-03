const select = (selector) => document.querySelector(selector);
const list = (value) => Array.isArray(value) ? value : [];
const escape = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'})[char]);

function url(value) {
  if (!value || !String(value).trim()) return '';
  const raw = String(value).trim();
  try {
    const parsed = new URL(raw, location.origin);
    if (!['https:', 'http:'].includes(parsed.protocol)) return '';
    if (raw.startsWith('#')) return parsed.hash;
    return parsed.origin === location.origin ? `${parsed.pathname}${parsed.search}${parsed.hash}` : parsed.href;
  } catch {
    return '';
  }
}

const glyphs = {
  'arrow-right': '<path d="M4 12h15m-6-6 6 6-6 6"/>', 'arrow-left': '<path d="M20 12H5m6 6-6-6 6-6"/>',
  'arrow-up-right': '<path d="M6 18 18 6M8 6h10v10"/>', chevron: '<path d="m6 9 6 6 6-6"/>',
  play: '<path d="m9 5 11 7-11 7z"/>', mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
  phone: '<path d="M7 3h3l1 5-2 2c1 2 3 4 5 5l2-2 5 1v3c0 2-2 4-4 4C10 20 4 14 3 7c0-2 2-4 4-4Z"/>',
  pin: '<path d="M20 10c0 5-8 11-8 11s-8-6-8-11a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  users: '<circle cx="9" cy="7" r="3"/><path d="M2 21v-3a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v3m1-17a3 3 0 0 1 0 6m5 11v-3a5 5 0 0 0-4-5"/>',
  'graduation-cap': '<path d="M2 9 12 4l10 5-10 5ZM6 11v5c3 3 9 3 12 0v-5m4-2v7"/>',
  landmark: '<path d="m2 8 10-5 10 5v2H2ZM4 20h16M6 10v8m6-8v8m6-8v8"/>',
  cpu: '<rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9" y="9" width="6" height="6" rx="1"/><path d="M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="m16 8-2 6-6 2 2-6Z"/>',
  'book-open': '<path d="M12 6C9 3 5 3 2 4v15c4-1 7 0 10 2 3-2 6-3 10-2V4c-3-1-7-1-10 2Zm0 0v15"/>',
  messages: '<path d="M15 15H8l-5 4V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2Zm-3 4h5l4 3V10"/>',
  megaphone: '<path d="M3 9v6h5l10 4V5L8 9Zm5 6 2 5H6l-2-5m17-6 2-2m-2 5h2m-2 3 2 2"/>',
  file: '<path d="M6 2h8l5 5v15H6Zm8 0v6h5m-7 2v7m-3-3 3 3 3-3"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-12 5h6"/>',
  blocks: '<path d="M3 12h8v8H3zm10 0h8v8h-8zM8 3h8v8H8z"/>',
  tv: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8m-4-4v4"/>',
  globe: '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
  'radio-tower': '<path d="m8 22 4-12 4 12M9 19h6M7 6a7 7 0 0 0 0 8m10-8a7 7 0 0 1 0 8M4 3a11 11 0 0 0 0 14M20 3a11 11 0 0 1 0 14"/><circle cx="12" cy="8" r="2"/>',
  sprout: '<path d="M12 22V12M12 15C5 15 2 11 3 6c5 0 9 3 9 9Zm0-3c0-6 3-9 9-9 0 5-4 9-9 9Z"/>',
  'image': '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8" cy="8" r="1.5"/><path d="m3 17 5-5 3 3 5-5 5 5"/>',
  check: '<path d="m5 12 4 4L19 6"/>', menu: '<path d="M3 6h18M3 12h18M3 18h18"/>', sparkle: '<path d="M12 2c0 7 3 10 10 10-7 0-10 3-10 10 0-7-3-10-10-10 7 0 10-3 10-10Z"/>'
};

const icon = (name) => `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${Object.hasOwn(glyphs, name) ? glyphs[name] : glyphs.sparkle}</svg>`;
const eyebrow = (text) => text ? `<p class="eyebrow">${escape(text)}</p>` : '';
const heading = (label, title, intro) => `${eyebrow(label)}<h2>${escape(title)}</h2>${intro ? `<p class="lede">${escape(intro)}</p>` : ''}`;
const link = (label, target, style = '', arrow = '') => url(target) && label ? `<a ${style ? `class="${style}" ` : ''}href="${escape(url(target))}">${escape(label)}${arrow ? icon(arrow) : ''}</a>` : '';
const items = (values) => list(values).length ? `<ul class="tick-list">${list(values).map((value) => `<li>${icon('check')}${escape(value)}</li>`).join('')}</ul>` : '';
const dateLabel = (value) => /^\d{4}-\d{2}-\d{2}/.test(value ?? '') && !Number.isNaN(Date.parse(value.slice(0, 10))) ? new Intl.DateTimeFormat('en-IN', {dateStyle: 'medium', timeZone: 'UTC'}).format(new Date(value.slice(0, 10))) : value;
const orderedByDate = (records) => [...list(records)].sort((first, second) => String(second.date || '').localeCompare(String(first.date || '')));
const anchor = (value) => /^[a-z0-9-]+$/.test(value || '') ? value : '';

function prose(value) {
  const inline = (text) => escape(text).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/\*([^*]+)\*/g, '<em>$1</em>');
  return String(value || '').trim().split(/\n\s*\n/).filter(Boolean).map((block) => {
    const lines = block.split('\n');
    if (lines.every((line) => /^(?:[-*]|\d+\.) /.test(line))) {
      const tag = /^\d+\./.test(lines[0]) ? 'ol' : 'ul';
      return `<${tag}>${lines.map((line) => `<li>${inline(line.replace(/^(?:[-*]|\d+\.) /, ''))}</li>`).join('')}</${tag}>`;
    }
    const title = block.match(/^#{1,6}\s+([^\n]+)/);
    return title ? `<h3>${inline(title[1])}</h3>${lines.length > 1 ? `<p>${inline(lines.slice(1).join(' '))}</p>` : ''}` : `<p>${inline(block)}</p>`;
  }).join('');
}

const drawings = {
  sports: '<ellipse cx="300" cy="208" rx="190" ry="88"/><ellipse cx="300" cy="208" rx="170" ry="71"/><ellipse cx="300" cy="208" rx="146" ry="53"/><path d="M300 155v107M157 206h286"/><circle cx="300" cy="206" r="23"/><path d="M230 107V61h131v46m-130-27h128M153 255l-46 28m340-28 46 28"/>',
  arts: '<path d="M138 285V109h324v176M124 109h352v-18H124Zm14 0 88 24c0 80-29 127-80 152m316-176-88 24c0 80 29 127 80 152M169 118c4 50-4 89-24 128m283-128c-4 50 4 89 24 128M276 120l-25 126m77-126 25 126M125 285h350"/><path d="M281 193q21-20 43 0v38c0 18-9 28-21 28-13 0-22-10-22-28Zm8 37q14 13 27 0"/>',
  digital: '<rect x="167" y="86" width="266" height="151" rx="12"/><path d="M181 218h238m-119 20v30m-53 0h106m-128 19h150"/><rect x="267" y="122" width="66" height="66" rx="10"/><path d="M283 112v10m34-10v10m-34 66v10m34-10v10m-60-57h10m-10 29h10m66-29h10m-10 29h10m-60-6 10-23 10 23m-17-7h14m12-16v23"/>',
  science: '<path d="M170 289h266m-257-22V118h115v149m-100-110h85m-85 52h85m-71-75v23m19-24v24m22-25v25m16 21v31m-18-36v36m-35-33v33m26 19v39m-24-43v43m53-37v37M332 140h66m-49 0v50l-39 67q-5 14 9 14h91q14 0 9-14l-37-67v-50m-50 87h64"/><circle cx="363" cy="218" r="4"/><circle cx="378" cy="246" r="6"/>',
  skills: '<path d="M155 267h290v24H155Zm38 0v-46h77v-19h-27v-57q0-29 29-29h89q48 0 48 46v105M272 117V95m33 22V95m-37 140v-34m-21 34h42m47 32v-61q0-25-26-25h-67m151 39h-31m31 14h-31"/><circle cx="370" cy="156" r="19"/><path d="M196 221h27v-26h-27Z"/>',
  community: '<path d="m167 184 65-54 64 54m-111-15v88h94v-88m-65 88v-40h30v40m113 5v-96m-65 22 65-54 65 54m-112-15v81h94v-81m-71 23h15m30 0h15M126 262h348m-326 0v-57m-12 27 12 9 13-9m291 30v-63m-14 33 14 10 14-10"/><circle cx="148" cy="198" r="17"/><circle cx="452" cy="190" r="20"/>',
  portrait: '<circle cx="300" cy="169" r="60"/><path d="M165 347c0-57 57-102 135-102s135 45 135 102M300 70v24m-13-12h26M171 169h35m187 0h36"/><circle cx="300" cy="181" r="112" stroke-dasharray="2 7" opacity=".55"/>',
  general: '<path d="M138 264V127h324v137Zm6-10 85-69 53 43 62-56 110 82"/><circle cx="374" cy="159" r="13"/>'
};

function placeholder(kind, label, dimensions) {
  const art = Object.hasOwn(drawings, kind) ? kind : 'general';
  return `<div class="placeholder art-${art}" aria-label="${escape(label)} · ${escape(dimensions)}" role="img">
    <svg viewBox="0 0 600 360" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true"><g class="art-frame"><path d="M49 99V64h35m432 0h35v35m0 162v35h-35m-432 0H49v-35M300 47v16m-8-8h16M300 299v16m-8-8h16"/><path d="M79 180h442m-221-96v192" stroke-dasharray="2 8" opacity=".5"/><ellipse cx="300" cy="180" rx="215" ry="115" stroke-dasharray="2 6" opacity=".48"/></g><g class="art-line">${drawings[art]}</g></svg>
    <span class="photo-badge">${icon('image')}<span>${escape(label)}<small>${escape(dimensions)}</small></span></span></div>`;
}

function media(source, alt, options = {}) {
  const {kind = 'general', label = 'REPLACE PHOTO', size = '600×400 px', ratio = 'landscape'} = options;
  const path = url(source);
  return `<div class="media media-${ratio}">${placeholder(kind, label, size)}${path ? `<img data-photo src="${escape(path)}" alt="${escape(alt)}" loading="lazy" decoding="async">` : ''}</div>`;
}

function brand(branding) {
  const logo = url(branding.logo);
  return `<a class="brand" href="/" aria-label="${escape(branding.school_name)} — Home"><span class="brand-lockup"><span class="brand-crest"><img src="/assets/crest.svg" alt="" width="38" height="38"></span><span><strong>${escape(branding.school_name)}</strong><small>${escape(branding.school_subtitle)}</small></span></span><span class="brand-upload-label">Upload School Logo in /admin</span>${logo ? `<img data-photo class="brand-logo" src="${escape(logo)}" alt="${escape(branding.school_name)}" width="197" height="53">` : ''}</a>`;
}

function phoneLink(contact, fallback = false) {
  const number = String(contact.phone || '').replace(/[^\d+]/g, '');
  if (!/^\+?\d{10,15}$/.test(number)) return fallback ? `<a href="#contact">${icon('phone')}Contact the office</a>` : '';
  return `<a href="tel:${number}">${icon('phone')}${escape(contact.phone)}</a>`;
}

function emailLink(contact) {
  return /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(contact.email || '') ? `<a href="mailto:${escape(contact.email)}">${icon('mail')}${escape(contact.email)}</a>` : '';
}

function header(site) {
  const {branding, navigation, contact, announcement} = site;
  return `<div class="utility"><div class="wrap utility-inner"><div class="utility-contact">${emailLink(contact)}${phoneLink(contact, true)}</div><nav class="utility-links" aria-label="Quick links">${list(navigation.utility).map((entry) => link(entry.label, entry.url)).join('')}</nav></div></div>
    <div class="nav-shell"><div class="wrap nav-inner">${brand(branding)}
      <button class="mobile-menu" id="mobile-menu" type="button" aria-controls="primary-navigation" aria-expanded="false">${icon('menu')}<span>Menu</span></button>
      <nav class="main-nav" id="primary-navigation" aria-label="Main navigation">${list(navigation.groups).map((group, index) => `<div class="nav-group"><button class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav-group-${index}">${escape(group.title)}${icon('chevron')}</button><div class="nav-panel" id="nav-group-${index}" hidden>${list(group.items).map((entry) => link(entry.label, entry.url, 'nav-item', 'arrow-up-right')).join('')}</div></div>`).join('')}${link(navigation.inquire_label, '#apply', 'button button-green nav-inquire', 'arrow-up-right')}</nav>
    </div></div>
    ${announcement.enabled && list(announcement.items).length ? `<div class="announcement" id="announcement"><div class="wrap announcement-inner"><span class="announcement-tag">${icon('megaphone')}<span>${escape(navigation.announcement_label)}</span></span><div class="announcement-text"><span id="announcement-message">${escape(announcement.items[0])}</span>${link(navigation.announcement_cta, '#apply', 'announcement-link', 'arrow-right')}</div><div class="announcement-actions">${announcement.items.length > 1 ? `<button type="button" data-announcement="next" aria-label="Next school announcement">${icon('arrow-right')}</button><button type="button" data-announcement="pause" aria-pressed="false" aria-label="Pause announcement rotation">Ⅱ</button>` : ''}<button type="button" data-announcement="dismiss" aria-label="Dismiss announcements">×</button></div></div></div>` : ''}`;
}

function hero({hero: content, trust_strip: metrics}) {
  const image = url(content.image);
  return `<section class="hero" aria-labelledby="hero-title"><div class="hero-art"><img class="campus-sample" src="/assets/campus.svg" alt="" fetchpriority="high" width="1600" height="700">${image ? `<img class="campus-upload" data-photo src="${escape(image)}" alt="${escape(content.image_caption)}" fetchpriority="high" width="1600" height="700">` : ''}<div class="hero-shade"></div></div><div class="wrap hero-inner"><div class="hero-copy">${eyebrow(content.eyebrow)}<h1 id="hero-title">${escape(content.headline)} <em>${escape(content.headline_accent)}</em></h1><p>${escape(content.subheadline)}</p><div class="hero-actions">${link(content.cta_admission_label, '#apply', 'button button-gold', 'arrow-up-right')}<a class="button button-outline" href="#live-classes">${icon('play')}${escape(content.cta_live_label)}</a></div></div><div class="campus-label"><div class="campus-placeholder">${icon('image')}<span><strong>Replace in /admin</strong><small>Campus Photo · 1600×700 px</small></span></div><div class="campus-caption" hidden>${escape(content.image_caption)}</div></div></div></section>
    <section class="metrics" aria-label="School at a glance"><div class="wrap metric-grid">${list(metrics).map((entry) => `<div class="metric"><span class="metric-icon">${icon(entry.icon)}</span><div><strong>${escape(entry.value)}</strong><span>${escape(entry.label)}</span></div></div>`).join('')}</div></section>`;
}

function purposeSection({purpose}) {
  return `<section class="band paper" id="purpose"><div class="wrap"><div class="editorial-head">${heading(purpose.eyebrow, purpose.title, purpose.intro)}</div><div class="pillar-grid" id="pillars">${list(purpose.pillars).map((pillar, index) => `<article class="pillar"><div class="pillar-top"><span class="tile-icon">${icon(pillar.icon)}</span><span class="ordinal">0${index + 1}</span></div><h3>${escape(pillar.title)}</h3><p>${escape(pillar.description)}</p></article>`).join('')}</div></div></section>`;
}

function legacySection({legacy, leaders, team, headings, mandatory_documents: documents}) {
  const teamCard = (member) => `<article class="team-card">${media(member.photo, member.name, {kind: 'portrait', size: '400×450 px', ratio: 'avatar'})}<div><h4>${escape(/\[.*\]/.test(member.name || '') ? member.role : member.name)}</h4><p>${escape(/\[.*\]/.test(member.name || '') ? member.badge : member.role)}</p></div></article>`;
  const faculty = list(team).filter((member) => ['Faculty', 'Digital Academy', 'Support Staff'].includes(member.badge));
  return `<section class="band warm" id="legacy"><div class="wrap">
    <div class="legacy-intro"><div>${heading(legacy.eyebrow, legacy.title)}<div class="prose">${prose(legacy.story)}</div></div><div class="legacy-quote"><span aria-hidden="true">“</span><blockquote>${escape(legacy.quote)}</blockquote><p>${escape(legacy.quote_author)}</p></div></div>
    ${list(legacy.milestones).length ? `<ol class="timeline">${legacy.milestones.map((entry) => `<li><strong>${escape(entry.year)}</strong><span>${escape(entry.text)}</span></li>`).join('')}</ol>` : ''}
    <h3 class="subhead" id="founders">${escape(headings.founders)}</h3><div class="three-grid">${list(leaders).map((person) => `<article class="leader-card">${media(person.photo, person.name, {kind: 'portrait', label: 'REPLACE PHOTO IN /ADMIN', size: '400×450 px', ratio: 'portrait'})}<div class="card-copy">${eyebrow(person.tag)}<h4>${escape(person.name)}</h4><p class="role">${escape(person.role)}</p><p>${escape(person.bio)}</p></div></article>`).join('')}</div>
    <div class="team-grid"><div id="management"><h3 class="subhead">${escape(headings.management)}</h3><div class="team-list">${list(team).filter((member) => !faculty.includes(member)).map(teamCard).join('')}</div></div><div id="faculty"><h3 class="subhead">${escape(headings.faculty)}</h3><div class="team-list">${faculty.map(teamCard).join('')}</div></div></div>
    <div class="info-box" id="mandatory-info"><h3>${escape(headings.mandatory)}</h3>${list(documents).length ? `<ul>${list(documents).map((doc) => `<li>${link(doc.title, doc.pdf || doc.link, 'text-link', 'arrow-up-right') || escape(doc.title)}</li>`).join('')}</ul>` : `<p>${escape(headings.mandatory_pending)}</p>`}</div>
  </div></section>`;
}

function academicSection({academics, calendar, calendar_note: note, headings}) {
  return `<section class="band paper" id="academics"><div class="wrap"><div class="editorial-head">${heading(academics.eyebrow, academics.title, academics.intro)}</div><div class="three-grid">${list(academics.wings).map((wing, index) => `<article class="feature-card" id="wing-${index + 1}"><span class="tile-icon">${icon(wing.icon)}</span>${eyebrow(wing.classes)}<h3>${escape(wing.title)}</h3><p>${escape(wing.describe || wing.description)}</p>${items(wing.highlights)}</article>`).join('')}</div><details class="calendar" id="calendar"><summary>${icon('calendar')}${escape(headings.calendar)}${icon('chevron')}</summary><ul>${list(calendar).map((entry) => `<li><strong>${escape(entry.date)}</strong><span>${escape(entry.event)}</span></li>`).join('')}</ul><p>${escape(note)}</p></details></div></section>`;
}

function documentLink(text, pdf, alternative) {
  const target = url(pdf) || url(alternative);
  if (!target) return '';
  const download = target.startsWith('/') && /\.pdf(?:[?#]|$)/i.test(target);
  return `<a class="document-link" href="${escape(target)}" ${download ? 'download' : /^https?:/.test(target) ? 'target="_blank" rel="noopener"' : ''}>${icon('file')}${escape(text)}</a>`;
}

function resultsSection({results, result_metrics: stats, contact, headings, notices, fees, scholarships}) {
  const tabs = [['latest', headings.latest], ['fees', headings.fees], ['circulars', headings.circulars]];
  const noticeRows = (records) => records.length ? `<ul class="notice-list">${records.map((notice) => `<li><div><p class="notice-meta">${escape(notice.category)} <span>·</span> <time datetime="${escape(String(notice.date || '').slice(0, 10))}">${escape(dateLabel(notice.date))}</time></p><strong>${link(notice.title, notice.link) || escape(notice.title)}</strong></div>${notice.pdf ? documentLink('PDF', notice.pdf) : ''}</li>`).join('')}</ul>` : `<p>${escape(headings.notices_empty)}</p>`;
  return `<section class="band results-band" id="results"><div class="wrap results-layout"><div class="results-main">${heading('Student / Parent Portal', headings.results, headings.results_intro)}<div class="result-stats">${list(stats).map((stat) => `<div><strong>${escape(stat.value)}</strong><span>${escape(stat.label)}</span></div>`).join('')}</div><ul class="result-list">${list(results).map((result) => `<li><div><strong>${escape(result.class_name)}</strong><span>${escape(result.exam)}</span>${result.summary ? `<small>${escape(result.summary)}</small>` : ''}</div>${documentLink(result.pdf ? 'Download PDF' : 'Open results', result.pdf, result.link) || `<span class="result-pending">${escape(headings.results_pending)}</span>`}</li>`).join('')}</ul>${link('View results folder', contact.results_drive_url, 'text-link', 'arrow-up-right')}</div>
    <div class="notice-box"><div class="notice-title">${icon('megaphone')}<h3>${escape(headings.notices)}</h3></div><div class="notice-tabs" role="tablist" aria-label="School notice board">${tabs.map(([id, name], index) => `<button type="button" role="tab" id="tab-${id}" aria-controls="${id}" aria-selected="${index === 0}" tabindex="${index === 0 ? 0 : -1}">${escape(name)}</button>`).join('')}</div>
      <div class="notice-panel" role="tabpanel" id="latest" tabindex="0" aria-labelledby="tab-latest">${noticeRows(orderedByDate(notices))}</div><div class="notice-panel" role="tabpanel" id="fees" tabindex="0" aria-labelledby="tab-fees" hidden><p>${escape(fees.note)}</p>${list(fees.rows).length ? `<div class="fee-table"><table><thead><tr><th scope="col">Class / Fee item</th><th scope="col">Amount / Details</th></tr></thead><tbody>${fees.rows.map((row) => `<tr><th scope="row">${escape(row.item)}</th><td>${escape(row.amount)}</td></tr>`).join('')}</tbody></table></div>` : ''}<ul class="scholarship-list">${list(scholarships).map((rule) => `<li><strong>${escape(rule.title)}</strong><p>${escape(rule.description)}</p></li>`).join('')}</ul></div><div class="notice-panel" role="tabpanel" id="circulars" tabindex="0" aria-labelledby="tab-circulars" hidden>${noticeRows(orderedByDate(notices).filter((entry) => ['Circular', 'Exams', 'Holiday'].includes(entry.category)))}</div>
    </div></div></section>`;
}

function galleryCards(photos) {
  return `<div class="three-grid gallery-grid">${list(photos).map((photo) => `<article class="gallery-card"${anchor(photo.id) ? ` id="${anchor(photo.id)}"` : ''}>${media(photo.image, photo.title || photo.caption, {kind: photo.category})}<div class="card-copy">${photo.title ? `<h3>${escape(photo.title)}</h3>` : ''}<p>${escape(photo.caption)}</p></div></article>`).join('')}</div>`;
}

function videoId(value) {
  const clean = String(value || '').trim();
  const isId = (candidate) => /^[\w-]{11}$/.test(candidate || '');
  if (isId(clean)) return clean;
  try {
    const parsed = new URL(/^https?:\/\//i.test(clean) ? clean : `https://${clean}`);
    const parts = parsed.pathname.split('/').filter(Boolean);
    const host = parsed.hostname.toLowerCase().replace(/^(www|m)\./, '');
    const candidate = host === 'youtu.be' ? parts[0] : ['youtube.com', 'youtube-nocookie.com'].includes(host) ? (parsed.searchParams.get('v') || (['embed', 'live', 'shorts'].includes(parts[0]) ? parts[1] : '')) : '';
    return isId(candidate) ? candidate : '';
  } catch {
    return '';
  }
}

function video(value, title) {
  const id = videoId(value);
  return id ? `<div class="video-frame"><iframe src="https://www.youtube-nocookie.com/embed/${id}" title="${escape(title)}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div>${link('Open on YouTube', `https://www.youtube.com/watch?v=${id}`, 'text-link video-link', 'arrow-up-right')}` : `<div class="video-frame video-empty">${icon('play')}<p>No video has been published yet.</p></div>`;
}

function academySection({academy, legacy, headings}) {
  return `<section class="band academy" id="ai-lab"><div class="wrap"><div class="academy-grid"><div>${heading(academy.eyebrow, academy.title, academy.intro)}<div id="mentorship" class="mentorship"><h3>${escape(legacy.next_gen_title || headings.mentorship)}</h3><p>${escape(legacy.next_gen_text)}</p></div></div><div id="live-classes" class="video-spotlight"><h3>${escape(headings.video)}</h3>${video(academy.youtube_video_id, headings.video)}<p>${escape(academy.player_caption)}</p></div></div><div class="bridge-grid">${list(academy.bridge_steps).map((step) => `<div>${icon(step.icon)}<h3>${escape(step.title)}</h3><p>${escape(step.text)}</p></div>`).join('')}</div><h3 class="subhead" id="courses">${escape(headings.courses)}</h3><div class="three-grid">${list(academy.tracks).map((track) => `<article class="feature-card"><span class="tile-icon">${icon(track.icon)}</span>${eyebrow(track.level)}<h4>${escape(track.title)}</h4><p>${escape(track.description)}</p>${items(track.modules)}</article>`).join('')}</div>${link(academy.quiz_label, academy.quiz_url, 'button button-gold quiz-link', 'arrow-up-right')}</div></section>`;
}

function ngoSection({ngo}) {
  const art = ['skills', 'science', 'community'];
  return `<section class="band warm" id="ngo"><div class="wrap"><div class="editorial-head">${heading(ngo.eyebrow, ngo.title, ngo.intro)}</div><div class="three-grid">${list(ngo.programs).map((program, index) => `<article class="gallery-card" id="ngo-${index + 1}">${media(program.image, program.title, {kind: art[index], size: '800×600 px', ratio: 'four-three'})}<div class="card-copy"><h3>${escape(program.title)}</h3><p>${escape(program.description)}</p>${items(program.points)}</div></article>`).join('')}</div></div></section>`;
}

function voicesSection({voices, faqs, headings}) {
  const cards = list(voices.cards).filter((card) => card.quote?.trim());
  const slides = cards.length ? cards : list(voices.cards);
  return `<section class="band voices" id="voices"><div class="wrap voices-layout"><div class="voice-intro">${heading(voices.eyebrow, voices.title, voices.intro)}${slides.length > 1 ? `<div class="carousel-controls"><button class="round" type="button" data-slide="-1" aria-label="Previous testimonial">${icon('arrow-left')}</button><button class="round" type="button" data-slide="1" aria-label="Next testimonial">${icon('arrow-right')}</button><span id="slide-counter" aria-live="polite">1 / ${slides.length}</span></div>` : ''}</div><div class="voice-track" aria-live="polite">${slides.map((card, index) => `<article class="voice-card" ${index ? 'hidden' : ''}><span aria-hidden="true" class="voice-mark">“</span>${card.quote ? `<blockquote>${escape(card.quote)}</blockquote>` : `<p class="quote-empty">A ${escape(card.role.toLowerCase())} testimonial hasn’t been published yet.</p>`}<div class="voice-author">${media(card.photo, card.name, {kind: 'portrait', size: '400×400 px', ratio: 'avatar'})}<div><strong>${escape(card.name)}</strong><span>${escape(card.role)}</span></div></div></article>`).join('') || '<p>No testimonials have been published yet.</p>'}</div></div></section>
    <section class="band paper" id="faq"><div class="wrap faq-layout"><div>${heading('Family guide', headings.faq)}<a class="text-link" href="#contact">Contact the school ${icon('arrow-up-right')}</a></div><div class="faq-list">${list(faqs).map((entry) => `<details name="school-faq"><summary>${escape(entry.question)}<span aria-hidden="true">+</span></summary><div class="prose">${prose(entry.answer)}</div></details>`).join('')}</div></div></section>`;
}

function customSections(sections, position) {
  return list(sections).filter((section) => section.position === position).map((section) => {
    const id = anchor(section.anchor_id) ? ` id="${anchor(section.anchor_id)}"` : '';
    const type = section.type;
    if (type === 'announcement_banner') return `<aside class="custom-notice ${section.tone === 'navy' ? 'academy' : 'warm'}"${id}><div class="wrap">${icon('megaphone')}<strong>${escape(section.message)}</strong>${link(section.link_label, section.link_url, 'text-link', 'arrow-right')}</div></aside>`;
    if (type === 'photo_gallery') return `<section class="band paper"${id}><div class="wrap"><div class="editorial-head">${heading('', section.heading, section.description)}</div>${galleryCards(section.photos)}</div></section>`;
    if (type === 'video_spotlight') return `<section class="band academy"${id}><div class="wrap custom-video">${heading('', section.heading, section.description)}${video(section.youtube_id, section.heading)}</div></section>`;
    if (type === 'text_image') return `<section class="band ${section.background === 'navy' ? 'academy' : section.background === 'white' ? 'paper' : 'warm'}"${id}><div class="wrap custom-split ${section.image_position === 'left' ? 'image-left' : ''}"><div>${heading(section.eyebrow, section.heading)}<div class="prose">${prose(section.body)}</div>${link(section.button_label, section.button_link, 'button button-green', 'arrow-up-right')}</div>${media(section.image, section.heading, {size: '800×600 px', ratio: 'four-three'})}</div></section>`;
    return '';
  }).join('');
}

function blogSection(posts, headings) {
  return `<section class="band warm" id="blog"><div class="wrap"><div class="editorial-head">${heading('Blog & School News', headings.blog)}</div>${posts.length ? `<div class="three-grid">${posts.map((post) => `<article class="gallery-card blog-card">${media(post.cover, post.title, {size: '800×600 px', ratio: 'four-three', kind: ({'AI & Tech': 'digital', 'NGO Impact': 'community', 'School Events': 'sports'})[post.category]})}<div class="card-copy">${eyebrow([post.category, dateLabel(post.date)].filter(Boolean).join(' · '))}<h3>${escape(post.title)}</h3><p>${escape(post.summary)}</p>${anchor(post.slug) ? link('Read article', `#post-${post.slug}`, 'text-link', 'arrow-up-right') : ''}</div></article>`).join('')}</div>` : '<p>No news has been published yet.</p>'}</div></section>`;
}

function inquiryCopy({inquiry, csr}) {
  select('#inquiry-copy').innerHTML = `${heading(inquiry.eyebrow, inquiry.title, inquiry.intro)}<div class="inquiry-options"><a class="button button-gold" href="#apply" data-inquiry="0">${escape(inquiry.admission_label)}${icon('arrow-up-right')}</a><a class="button button-outline" href="#apply" data-inquiry="1">${escape(inquiry.csr_label)}${icon('arrow-up-right')}</a></div><details class="csr-details"><summary>${escape(csr.eyebrow)}${icon('chevron')}</summary><h3>${escape(csr.title)}</h3><p>${escape(csr.intro)}</p><ul>${list(csr.interventions).map((entry) => `<li><strong>${escape(entry.title)}</strong><p>${escape(entry.description)}</p></li>`).join('')}</ul><p>${escape(csr.compliance_note)}</p>${csr.dossier_label ? `<a class="text-link" href="#apply" data-inquiry="1">${escape(csr.dossier_label)}${icon('arrow-up-right')}</a>` : ''}</details>`;
  select('#form-title').textContent = inquiry.form_title;
  select('#form-intro').textContent = inquiry.form_intro;
  select('#submit-inquiry').innerHTML = `${escape(inquiry.submit_label)}${icon('arrow-right')}`;
}

function footer({branding, navigation, contact}) {
  const whatsapp = String(contact.whatsapp_number || '').replace(/\D/g, '');
  const socials = [['YouTube', contact.youtube_url], ['Facebook', contact.facebook_url], ['Instagram', contact.instagram_url], ['WhatsApp Channel', contact.whatsapp_channel_url], ['WhatsApp', whatsapp.length >= 10 ? `https://wa.me/${whatsapp}` : '']];
  const logo = url(branding.logo);
  return `<div class="wrap"><div class="footer-top"><div class="footer-brand"><span class="footer-logo-slot"><img src="/assets/crest.svg" width="49" height="49" alt="">${logo ? `<img data-photo class="footer-logo-upload" src="${escape(logo)}" alt="" loading="lazy">` : ''}</span><div><strong>${escape(branding.school_name)}</strong><p>${escape(branding.footer_intro)}</p></div></div><address>${link(contact.address, contact.maps_url, 'footer-address', 'arrow-up-right') || escape(contact.address)}${emailLink(contact)}${phoneLink(contact)}${contact.office_hours ? `<span>${escape(contact.office_hours)}</span>` : ''}</address></div><nav class="footer-grid" aria-label="Footer links">${list(navigation.footer).map((group) => `<div><h2>${escape(group.title)}</h2>${list(group.items).map((entry) => link(entry.label, entry.url)).join('')}</div>`).join('')}</nav><div class="footer-bottom"><span>© ${new Date().getFullYear()} ${escape(branding.school_name)}</span><div>${socials.map(([label, target]) => link(label, target)).join('')}<a href="#top">Back to top ↑</a></div></div></div>`;
}

function watchPhotos() {
  document.querySelectorAll('[data-photo]').forEach((image) => {
    const loaded = () => {
      image.classList.add('is-loaded');
      image.parentElement.classList.add('has-photo');
      if (image.classList.contains('campus-upload')) {
        select('.campus-placeholder').hidden = true;
        select('.campus-caption').hidden = false;
      }
    };
    if (image.complete && image.naturalWidth) loaded();
    else image.addEventListener('load', loaded, {once: true});
  });
}

function setupNavigation() {
  const toggles = [...document.querySelectorAll('.nav-toggle')];
  const mobile = select('#mobile-menu');
  const nav = select('#primary-navigation');
  const setGroup = (button, open) => {
    button.setAttribute('aria-expanded', String(open));
    document.getElementById(button.getAttribute('aria-controls')).hidden = !open;
  };
  const closeGroups = () => toggles.forEach((button) => setGroup(button, false));
  const setModalNav = (open) => {
    mobile.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
    if (!open) closeGroups();
  };
  mobile.addEventListener('click', () => setModalNav(mobile.getAttribute('aria-expanded') !== 'true'));
  toggles.forEach((button) => button.addEventListener('click', () => {
    const open = button.getAttribute('aria-expanded') !== 'true';
    closeGroups();
    setGroup(button, open);
  }));
  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) setModalNav(false);
  });
  document.addEventListener('click', (event) => {
    if (!event.target.closest('.nav-inner')) setModalNav(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    const open = toggles.find((button) => button.getAttribute('aria-expanded') === 'true');
    if (open) {
      setGroup(open, false);
      open.focus();
    } else if (mobile.getAttribute('aria-expanded') === 'true') {
      setModalNav(false);
      mobile.focus();
    }
  });
}

function setupAnnouncement(items) {
  const banner = select('#announcement');
  if (!banner) return;
  try { if (sessionStorage.getItem('school-announcement-dismissed') === '1') banner.hidden = true; } catch {}
  let current = 0;
  let interval;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = reducedMotion.matches;
  const message = select('#announcement-message');
  const pause = select('[data-announcement="pause"]');
  function next() {
    current = (current + 1) % items.length;
    message.textContent = items[current];
    if (!reducedMotion.matches) message.animate([{opacity: 0, transform: 'translateX(10px)'}, {opacity: 1, transform: 'none'}], {duration: 240});
  }
  function schedule() {
    clearInterval(interval);
    if (items.length > 1 && !banner.hidden && !paused) interval = setInterval(() => {
      if (!document.hidden && !banner.matches(':hover, :focus-within')) next();
    }, 9000);
    if (pause) {
      pause.setAttribute('aria-pressed', String(paused));
      pause.textContent = paused ? '▶' : 'Ⅱ';
    }
  }
  banner.addEventListener('click', (event) => {
    const action = event.target.closest('button')?.dataset.announcement;
    if (action === 'next') next();
    if (action === 'pause') paused = !paused;
    if (action === 'dismiss') {
      banner.hidden = true;
      try { sessionStorage.setItem('school-announcement-dismissed', '1'); } catch {}
    }
    if (action) schedule();
  });
  schedule();
}

function setupTabs() {
  const tabs = [...document.querySelectorAll('.notice-tabs [role="tab"]')];
  const activate = (id, focus = false) => tabs.forEach((tab) => {
    const selected = tab.getAttribute('aria-controls') === id;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
    document.getElementById(tab.getAttribute('aria-controls')).hidden = !selected;
    if (selected && focus) tab.focus();
  });
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activate(tab.getAttribute('aria-controls')));
    tab.addEventListener('keydown', (event) => {
      const position = ({ArrowRight: (index + 1) % tabs.length, ArrowLeft: (index + tabs.length - 1) % tabs.length, Home: 0, End: tabs.length - 1})[event.key];
      if (position === undefined) return;
      event.preventDefault();
      activate(tabs[position].getAttribute('aria-controls'), true);
    });
  });
  return activate;
}

function setupCarousel() {
  const slides = [...document.querySelectorAll('.voice-card')];
  let index = 0;
  document.querySelectorAll('[data-slide]').forEach((button) => button.addEventListener('click', () => {
    slides[index].hidden = true;
    index = (index + Number(button.dataset.slide) + slides.length) % slides.length;
    slides[index].hidden = false;
    select('#slide-counter').textContent = `${index + 1} / ${slides.length}`;
  }));
}

function setupLinks(posts, activateTab) {
  const dialog = select('#post-dialog');
  function route() {
    const hash = location.hash.slice(1);
    const post = posts.find((entry) => entry.slug && hash === `post-${entry.slug}`);
    if (post) {
      select('#post-content').innerHTML = `${eyebrow([post.category, dateLabel(post.date), post.author].filter(Boolean).join(' · '))}<h2 id="post-title">${escape(post.title)}</h2>${post.cover ? media(post.cover, post.title, {size: '800×600 px', ratio: 'four-three'}) : ''}<div class="prose">${prose(post.body)}</div>`;
      watchPhotos();
      if (!dialog.open) dialog.showModal();
      dialog.scrollTop = 0;
      return;
    }
    if (dialog.open) dialog.close();
    if (['fees', 'circulars', 'latest'].includes(hash)) activateTab(hash);
    if (hash === 'calendar') select('#calendar').open = true;
    if (anchor(hash)) document.getElementById(hash)?.scrollIntoView();
  }
  dialog.addEventListener('close', () => {
    if (location.hash.startsWith('#post-')) history.replaceState(null, '', '#blog');
  });
  dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
  window.addEventListener('hashchange', route);
  document.addEventListener('click', (event) => {
    const action = event.target.closest('a');
    if (!action) return;
    if (action.dataset.inquiry) {
      const category = select('#inquiry-category');
      category.selectedIndex = Number(action.dataset.inquiry);
      category.focus({preventScroll: true});
    }
    if (action.hash && action.pathname === location.pathname && action.hash === location.hash) route();
  });
  if (location.hash) route();
}

async function json(path) {
  const response = await fetch(path, {cache: 'no-cache'});
  if (!response.ok) throw new Error(`Unable to load ${path}`);
  return response.json();
}

async function start() {
  const homepage = select('#homepage');
  if (!homepage) {
    const success = select('#inquiry-success');
    if (success) {
      try { success.textContent = (await json('/content/site-data.json')).inquiry.success; } catch {}
    }
    return;
  }
  try {
    const [site, gallery, blog] = await Promise.all([
      json('/content/site-data.json'),
      json('/gallery.json').catch(() => ({title: 'Life at R.P. Memorial', photos: []})),
      json('/blogs.json').catch(() => ({posts: []}))
    ]);
    const posts = orderedByDate(blog.posts).filter((post) => !post.draft);
    const custom = (position) => customSections(site.custom_sections, position);
    document.title = site.meta.site_title;
    select('meta[name="description"]').content = site.meta.site_description;
    select('#header').innerHTML = header(site);
    homepage.innerHTML = `${hero(site)}${custom('after_hero')}${purposeSection(site)}${legacySection(site)}${custom('after_legacy')}${academicSection(site)}${resultsSection(site)}${custom('after_academics')}
      <section class="band paper" id="life"><div class="wrap"><div class="editorial-head">${heading(gallery.eyebrow, gallery.title, gallery.intro)}</div>${galleryCards(gallery.photos)}</div></section>
      ${academySection(site)}${custom('after_ai_lab')}${ngoSection(site)}${custom('after_ngo')}${voicesSection(site)}${custom('before_blog')}${blogSection(posts, site.headings)}${custom('before_contact')}`;
    inquiryCopy(site);
    select('#contact').innerHTML = footer(site);
    watchPhotos();
    setupNavigation();
    setupAnnouncement(list(site.announcement.items));
    setupCarousel();
    setupLinks(posts, setupTabs());
  } catch {
    homepage.innerHTML = '<section class="band warm"><div class="wrap"><h1>R.P. Memorial Public School</h1><p>The school information could not be loaded. Refresh this page or email <a href="mailto:rampusramnagar@gmail.com">the school office</a>.</p></div></section>';
  } finally {
    homepage.removeAttribute('aria-busy');
  }
}

start();
