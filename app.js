const ns = 'http://www.w3.org/2000/svg';
const contours = document.getElementById('contours');
for (let i = 0; i < 39; i++) {
  const path = document.createElementNS(ns, 'path');
  const points = [];
  const r = 70 + i * 3.9;
  for (let j = 0; j <= 180; j++) {
    const t = j / 180 * Math.PI * 2;
    const ripple = 1 + .115 * Math.sin(3 * t + i * .035) + .055 * Math.cos(5 * t);
    const x = 305 + r * ripple * Math.cos(t) + 24 * Math.sin(t * 2);
    const y = 296 + r * 1.1 * ripple * Math.sin(t);
    points.push(`${j ? 'L' : 'M'}${x.toFixed(2)},${y.toFixed(2)}`);
  }
  path.setAttribute('d', points.join(' ') + 'Z');
  path.setAttribute('stroke', i % 5 === 0 ? '#9fdcba' : '#71ad95');
  path.setAttribute('opacity', String(.14 + (38 - i) / 85));
  contours.appendChild(path);
}

const menu = document.querySelector('.menu-toggle');
const navigation = document.getElementById('navigation');
function closeMenu() {
  menu.setAttribute('aria-expanded', 'false');
  menu.setAttribute('aria-label', 'Open navigation');
  navigation.classList.remove('is-open');
}
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  navigation.classList.toggle('is-open', open);
});
navigation.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') { closeMenu(); menu.focus(); } });
const desktop = window.matchMedia('(min-width: 801px)');
const mobileTabs = window.matchMedia('(max-width: 700px)');
const syncTabOrientation = () => document.querySelector('[role=tablist]').setAttribute('aria-orientation', mobileTabs.matches ? 'horizontal' : 'vertical');
desktop.addEventListener('change', e => { if (e.matches) closeMenu(); });
mobileTabs.addEventListener('change', syncTabOrientation);
syncTabOrientation();
document.addEventListener('click', e => { if (!e.target.closest('.site-header')) closeMenu(); });

const topics = {
  sense: {
    title: 'Start with the signal.',
    description: 'Physiological signals can offer information relevant to pain assessment. Our research foundations include electrodermal activity and the challenges of extracting useful information from short, variable recordings.',
    note: 'Research focus: signal quality, individual variation and clinically meaningful information.',
    label: 'PHYSIOLOGICAL SIGNAL RESEARCH',
    path: 'M0 89C35 89 35 74 70 74S105 106 140 106 175 54 210 54 245 122 280 122 315 39 350 39 385 106 420 106 455 69 490 69 525 89 560 89', x: 350, y: 39
  },
  interpret: {
    title: 'Make uncertainty visible.',
    description: 'Pain-related data varies between people, and reported scores can be ambiguous. The founders’ published research investigates learning methods that account for uncertainty in both physiological responses and pain labels.',
    note: 'Research focus: uncertainty-aware learning and evaluation across variable data.',
    label: 'UNCERTAINTY-AWARE LEARNING',
    path: 'M0 110C60 110 65 120 110 105S150 60 200 68 240 112 280 85 320 30 360 50 410 100 450 65 500 40 560 45', x: 360, y: 50
  },
  support: {
    title: 'Design around clinical judgement.',
    description: 'Our development direction combines efficient analysis close to the point of care with information intended to support clinicians. Workflow suitability, usability and appropriate clinical evaluation are central questions for translation.',
    note: 'Development priorities: edge processing, clinical workflow and human oversight.',
    label: 'EDGE INTELLIGENCE + CLINICAL CONTEXT',
    path: 'M0 85H100L140 85 160 60 180 110 200 85H300L320 60 340 110 360 85H460L480 60 500 110 520 85H560', x: 360, y: 85
  }
};
const tabs = [...document.querySelectorAll('[role="tab"]')];
function selectTopic(tab, focus = false) {
  tabs.forEach(t => { const active = t === tab; t.setAttribute('aria-selected', String(active)); t.tabIndex = active ? 0 : -1; });
  const topic = topics[tab.dataset.topic];
  document.getElementById('approach-panel').setAttribute('aria-labelledby', tab.id);
  document.getElementById('panel-title').textContent = topic.title;
  document.getElementById('panel-description').textContent = topic.description;
  document.getElementById('panel-note').textContent = topic.note;
  document.getElementById('visual-label').textContent = topic.label;
  document.getElementById('panel-wave').setAttribute('d', topic.path);
  document.getElementById('wave-dot').setAttribute('cx', topic.x);
  document.getElementById('wave-dot').setAttribute('cy', topic.y);
  if (focus) tab.focus();
}
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectTopic(tab));
  tab.addEventListener('keydown', event => {
    let next;
    if (event.key === (mobileTabs.matches ? 'ArrowRight' : 'ArrowDown')) next = (index + 1) % tabs.length;
    if (event.key === (mobileTabs.matches ? 'ArrowLeft' : 'ArrowUp')) next = (index + tabs.length - 1) % tabs.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = tabs.length - 1;
    if (next !== undefined) { event.preventDefault(); selectTopic(tabs[next], true); }
  });
});
const enquiryDialog = document.getElementById('enquiry-dialog');
const privacyDialog = document.getElementById('privacy-dialog');
function showDialog(dialog) { dialog.showModal(); document.body.classList.add('dialog-open'); }
document.querySelectorAll('[data-enquire]').forEach(b => b.addEventListener('click', () => showDialog(enquiryDialog)));
document.querySelector('[data-privacy]').addEventListener('click', () => showDialog(privacyDialog));
document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelector('.close-dialog').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => document.body.classList.remove('dialog-open'));
  dialog.addEventListener('click', e => {
    const r = dialog.getBoundingClientRect();
    if (e.target === dialog && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) dialog.close();
  });
});
const enquiryForm = document.getElementById('enquiry-form');
function validateEnquiry() {
  for (const field of enquiryForm.querySelectorAll('input[required], textarea[required]')) {
    field.setCustomValidity(field.value.trim() ? '' : 'Please enter a value.');
  }
  return enquiryForm.reportValidity();
}
enquiryForm.addEventListener('input', e => { if (typeof e.target.setCustomValidity === 'function') e.target.setCustomValidity(''); });
function prepareEnquiry() {
  const data = new FormData(enquiryForm);
  return {
    subject: `NoaMind Labs enquiry: ${data.get('interest')}`,
    body: `Dear Professor Zomaya,\n\n${data.get('message').trim()}\n\nArea of interest: ${data.get('interest')}\n\nKind regards,\n${data.get('name').trim()}\n${data.get('organisation').trim()}`
  };
}
enquiryForm.addEventListener('submit', e => {
  e.preventDefault();
  if (!validateEnquiry()) return;
  const draft = prepareEnquiry();
  const mailLink = document.createElement('a');
  mailLink.href = `mailto:albert.zomaya@sydney.edu.au?subject=${encodeURIComponent(draft.subject)}&body=${encodeURIComponent(draft.body)}`;
  mailLink.click();
  document.getElementById('enquiry-status').textContent = 'Your email app should open with a draft. Review it and send when ready. If it does not open, use “Copy enquiry” and email albert.zomaya@sydney.edu.au.';
});
document.getElementById('copy-enquiry').addEventListener('click', async () => {
  if (!validateEnquiry()) return;
  const draft = prepareEnquiry();
  const value = `To: albert.zomaya@sydney.edu.au\nSubject: ${draft.subject}\n\n${draft.body}`;
  try {
    await navigator.clipboard.writeText(value);
    document.getElementById('enquiry-status').textContent = 'Enquiry copied. Paste it into your email app to review and send.';
  } catch {
    document.getElementById('enquiry-status').textContent = 'Clipboard access is unavailable. Use “Open email draft” or email albert.zomaya@sydney.edu.au directly.';
  }
});
document.getElementById('year').textContent = new Date().getFullYear();
