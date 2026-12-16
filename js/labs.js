/* MAN-SLA: shared helpers, course data and AI tutor */
/* ---------- utilities ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const enc = new TextEncoder(), dec = new TextDecoder();
const subtle = crypto.subtle;
const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
const fp = b => hex(b).toUpperCase().match(/../g).join(':');
const b64 = b => { const u = new Uint8Array(b); let s = ''; for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(s); };
const unb64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
const cat = (...a) => { const n = a.reduce((x, y) => x + y.length, 0), o = new Uint8Array(n); let p = 0; for (const x of a) { o.set(x, p); p += x.length; } return o; };
const short = (s, n = 64) => s.length > n ? s.slice(0, n) + '…' : s;
const ms = v => v < 1 ? v.toFixed(3) + ' ms' : v < 100 ? v.toFixed(2) + ' ms' : v.toFixed(0) + ' ms';
const cssVar = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
const store = {
  get(k, d) { try { const v = localStorage.getItem('man:' + k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('man:' + k, JSON.stringify(v)); } catch {} }
};
let toastT;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => t.hidden = true, 2600); }
async function copyText(text, btn) {
  try { await navigator.clipboard.writeText(text); const o = btn.textContent; btn.textContent = 'Copied'; setTimeout(() => btn.textContent = o, 1400); }
  catch { toast('Copy is blocked here. Select the text and press Ctrl+C.'); }
}
/* runtime capabilities (absent outside the Claude viewer) */
let dl = null, sampleFn = null;
window.claude?.use?.('downloads').then(d => dl = d).catch(() => {});
window.claude?.use?.('sample').then(s => { sampleFn = s; }).catch(() => {});
async function saveFile(filename, data) {
  if (!dl) { toast('Saving files is not available in this view.'); return false; }
  try { await dl.save({ filename, data }); return true; }
  catch (e) { if (!['cancelled', 'declined', 'dismissed'].includes(e?.code)) toast('Could not save the file (' + (e?.code || 'error') + ').'); return false; }
}

/* ---------- syllabus data: MSBTE K-scheme course 315301 Management ---------- */
const CO = {
  CO1: 'Use relevant management skills to handle work situations.',
  CO2: 'Apply appropriate techniques of product, operations and project management.',
  CO3: 'Use comprehensive tools of recent management practices.',
  CO4: 'Plan a suitable marketing strategy for a product or service.',
  CO5: 'Utilize supply chain and human resource management techniques for effective management.'
};
/* Built-in learning pages are switched off (as in NIS-SLA): students see only what is allotted to them.
   'courses' stays because the online-course activity refers to it. */
const TASKS = [
  {id: 'courses', g: 'Other', kind: 'Other activity', num: '', nav: 'Online course', title: 'Complete an online Management course', co: ['CO1', 'CO2', 'CO3', 'CO4', 'CO5'], task: 'Complete any course related to Management on Skill India Digital, Alison, Infosys Springboard or NPTEL/SWAYAM.'}
];
const BANK = [];
const PROMPTS = {
  courses: [
    ['Choose', 'Suggest 5 free online courses related to diploma-level Management (functions of management, project management, marketing, supply chain, HR) on Skill India Digital, Alison, Infosys Springboard or NPTEL. For each, give the platform, the approximate hours and what I will learn. Tell me to check each link myself.'],
    ['Reflect', 'Help me write a short reflection on what I learnt from my online course and how it connects to my Management course outcomes. Ask me questions first.']]
};

/* ---------- progress ---------- */
let done = store.get('done', {});
const isDone = id => !!done[id];
function toggleDone(id) { done[id] = !done[id]; store.set('done', done); renderNav(); }

/* ---------- shared view pieces ---------- */
function head(t, extra = '') {
  return `<header class="vhead">
    <div class="eyebrow"><span>${esc(t.kind)}${t.num ? ' ' + t.num : ''}</span>${t.co.map(c => `<span class="chip co" title="${esc(CO[c])}">${c}</span>`).join('')}</div>
    <h1>${esc(t.title)}</h1>
    <p class="task">${esc(t.task)}</p>
    ${extra}
  </header>`;
}
function sec(tag, title, body, extra = '') {
  return `<section class="sec"><div class="sh"><span class="tag">${tag}</span><h2>${title}</h2>${extra}</div>${body}</section>`;
}
function promptsBlock(id) {
  const list = PROMPTS[id] || [];
  return sec('AI-assisted activity', 'Use an AI platform, then verify', `
    <div class="prompts">${list.map(([k, p]) => `<div class="prompt"><span class="k">${esc(k)}</span><q>${esc(p)}</q><div class="row"><button class="btn sm" data-copy="${esc(p)}">Copy prompt</button><button class="btn sm ghost" data-ask="${esc(p)}">Ask tutor</button></div></div>`).join('')}</div>`);
}

const VIEWS = {};
VIEWS.home = {
  ctx: 'Course overview',
  html() {
    return `<div class="wrap"><header class="vhead"><h1>Management · Self-learning assessment</h1>
      <p class="lede">Your micro-project, assignments and online course are under My activities.</p>
      <div class="row"><a class="btn primary" href="#home">Go to my activities</a></div></header></div>`;
  }
};
VIEWS.courses = {ctx: 'Online course', html: t => `<div class="wrap">${head(t)}${promptsBlock('courses')}</div>`};

/* ---------- AI tutor ---------- */
const RULES = `You are the AI tutor inside "MAN-SLA", a self-learning (SLA) app for the MSBTE diploma course Management (315301).
Course outcomes: CO1 Use relevant management skills to handle work situations. CO2 Apply appropriate techniques of product, operations and project management. CO3 Use comprehensive tools of recent management practices. CO4 Plan a suitable marketing strategy for a product or service. CO5 Utilize supply chain and human resource management techniques for effective management.
How to answer:
- Teach at diploma level: short paragraphs, numbered steps, small worked examples from engineering workplaces in India.
- If the student asks you to write a full assignment, report or case study for submission, help them build it: give an outline, the key points and one example, and remind them to write it in their own words and declare AI use.
- If the student pastes their own work, review it: list errors, missing points and unclear parts. Do not rewrite it.
- Never invent facts, quotes, statistics, dates or sources; tell the student to verify them.
- Keep answers under 350 words unless asked for more. Use plain text, **bold** for key terms, "- " for bullets. No tables.
- End with one short question that checks understanding.`;
let turns = [], tutorCtl = null;
const md = s => esc(s).replace(/```(?:\w+)?\n?([\s\S]*?)```/g, '<pre class="code">$1</pre>').replace(/`([^`\n]+)`/g, '<code>$1</code>').replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>').replace(/^#{1,4} (.+)$/gm, '<strong class="mdh">$1</strong>');
function renderMsgs() {
  const box = $('#tutorMsgs');
  if (!turns.length) box.innerHTML = `<div class="msg sys">Ask anything about the current topic, or use an “Ask tutor” button on any prompt card. Answers use your own Claude account and are not saved.</div>`;
  else box.innerHTML = turns.map(t => `<div class="msg ${t.role === 'user' ? 'u' : 'a'}">${t.role === 'user' ? esc(t.content) : md(t.content)}</div>`).join('');
  box.scrollTop = box.scrollHeight;
}
function openTutor(text, send) {
  $('#tutor').hidden = false; renderMsgs();
  if (!sampleFn) { const box = $('#tutorMsgs'); box.insertAdjacentHTML('beforeend', `<div class="msg sys">The built-in tutor works when this page is opened in Claude. Elsewhere, copy the prompt and paste it into any AI platform.</div>`); }
  if (text) { $('#tutorInput').value = text; } $('#tutorInput').focus();
  if (send && text && sampleFn) $('#tutorForm').requestSubmit();
}
$('#tutorBtn').onclick = () => { const h = $('#tutor').hidden; if (h) openTutor('', false); else $('#tutor').hidden = true; };
$('#tutorClose').onclick = () => { $('#tutor').hidden = true; };
$('#tutorClear').onclick = () => { tutorCtl?.abort(); turns = []; renderMsgs(); };
$('#tutorStop').onclick = () => tutorCtl?.abort();
$('#tutorInput').addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); $('#tutorForm').requestSubmit(); } });
$('#tutorForm').addEventListener('submit', async e => {
  e.preventDefault(); const text = $('#tutorInput').value.trim(); if (!text) return;
  if (!sampleFn) { toast('The AI tutor is available when this page is opened in Claude. Copy the prompt to another AI platform instead.'); return; }
  if (tutorCtl) return;
  turns.push({role: 'user', content: text}); $('#tutorInput').value = ''; renderMsgs();
  const box = $('#tutorMsgs'); const bubble = document.createElement('div'); bubble.className = 'msg a'; bubble.textContent = 'Thinking…'; box.append(bubble); box.scrollTop = box.scrollHeight;
  tutorCtl = new AbortController(); $('#tutorSend').disabled = true; $('#tutorStop').hidden = false;
  try {
    const recent = turns.slice(-10);
    const {text: ans, truncated} = await sampleFn([{role: 'user', content: RULES + '\n\nThe student is currently on: ' + currentCtx}, ...recent], {cache: false, signal: tutorCtl.signal, onText: ({text}) => { bubble.innerHTML = md(text); box.scrollTop = box.scrollHeight; }});
    turns.push({role: 'assistant', content: ans + (truncated ? '\n\n(Answer cut short. Ask for the rest.)' : '')});
  } catch (er) {
    const msgs = {not_granted: 'The tutor was not allowed to use Claude in this view.', rate_limited: 'Too many requests right now. Wait a minute and try again.', session_expired: 'Your Claude session expired. Sign in again.', refused: 'The tutor could not answer that. Try rephrasing the question.', sampling_disabled: 'Claude is not available for this account.'};
    if (er?.text) turns.push({role: 'assistant', content: er.text + '\n\n(Interrupted.)'});
    else if (er?.code !== 'cancelled') turns.pop();
    if (er?.code !== 'cancelled') toast(msgs[er?.code] || 'The tutor could not answer. Try again.');
  } finally { tutorCtl = null; $('#tutorSend').disabled = false; $('#tutorStop').hidden = true; renderMsgs(); }
});
