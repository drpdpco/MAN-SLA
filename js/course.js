/* MAN-SLA: activity types, micro-project list and groups, AI declaration, marksheets (PDF and print).
   Loaded before lms.js; functions here run only after sign-in, so they may use lms.js globals. */

/* The micro-project list: the 14 suggested micro projects, assignments and activities of MSBTE course 315301
   Management (section VII, self learning), each redesigned as an AI-assisted task (d = points for students).
   MP_LIST_ID changes with the list: the admin is then offered "Load the list" once. */
const MP_LIST_ID = 'man-2026-12-16';
const MP_LIST = [
  {n: 1, co: ['CO1'], lab: '', title: 'Make a one page note based on a book of management you read.',
   d: 'AI-assisted: read the book yourself, use an AI notebook to quiz you and find gaps in your notes, then produce a one-page note with one summary diagram.\n1. Pick a book, e.g. The Goal (Goldratt), The 7 Habits of Highly Effective People (Covey), Wings of Fire (Kalam), The Toyota Way (Liker) or Atomic Habits (Clear).\n2. Read it and write 10 to 15 key points chapter by chapter, by hand. No AI at this stage.\n3. Upload your notes to NotebookLM, or paste them into ChatGPT or Gemini, and ask it to quiz you.\n4. Ask which major ideas are missing from your notes. Check each one against the book before adding it.\n5. Write the one-page note: 5 key ideas, 3 links to syllabus topics, 1 application to your branch, your own takeaway.\n6. Draw one summary diagram by hand or with Napkin AI.\nSubmit: the one-page note, the diagram, your prompts and the AI-use declaration.'},
  {n: 2, co: ['CO5', 'CO2'], lab: '', title: 'Write a short article on inventory management exploring online learning resources.',
   d: 'AI-assisted: research with a citation-first AI search tool and a free NPTEL or SWAYAM lecture, solve one EOQ problem yourself, and write a 600 to 800 word article in your own words.\n1. Search Perplexity for EOQ, ABC analysis, JIT and Kanban. Save at least 3 sources.\n2. Watch one NPTEL or SWAYAM lecture on inventory control and note 5 points.\n3. Outline: what inventory is, holding cost, EOQ, ABC and VED analysis, JIT, software used, an example from your field.\n4. Solve one EOQ problem by hand (EOQ = square root of 2DS/H) and check it in Excel.\n5. Write the full draft yourself, then ask AI for feedback only, not a rewrite.\n6. Revise and add references with access dates.\nSubmit: the article, the worked EOQ example, references, prompts and the AI-use declaration.'},
  {n: 3, co: ['CO3', 'CO2'], lab: '', title: 'Prepare a report on ISO standards applicable to your field: IATF 16949:2016 (automotive), ISO 22000 (food safety), ISO 50001 (energy), ISO/IEC 27001 (cyber security), ISO/DIS 4931-1 (buildings and civil engineering works).',
   d: 'AI-assisted: research the ISO standard for your branch with an AI search tool, confirm every detail on iso.org, compare it with ISO 9001, and present it in a report and a 5-slide deck.\nSuggested: Computer Engineering ISO/IEC 27001, Civil Engineering ISO/DIS 4931-1, Electronics Engineering ISO/IEC 27001 or ISO 50001.\n1. Ask Perplexity for the scope, main clauses, certification process and Indian companies certified. Keep every source link.\n2. Open the standard\'s page on iso.org and confirm its exact title, year and status.\n3. Ask AI for a table comparing your standard with ISO 9001 (clauses 4 to 10).\n4. Write the report: introduction, scope, key requirements, PDCA cycle, benefits, certification steps, an Indian company example.\n5. Make a 5-slide deck with Gamma or Canva, then edit every slide yourself.\nSubmit: report (4 to 6 pages), 5-slide deck, source list, prompts and the AI-use declaration.'},
  {n: 4, co: ['CO1'], lab: '', title: 'Prepare a 4 quadrant matrix of time management for managing the tasks.',
   d: 'AI-assisted: list your real tasks for the coming week, let AI suggest a quadrant for each with reasons, decide the final placement yourself, and track how the week goes.\n1. Write every task for the next 7 days (college, home, personal) with deadlines.\n2. Ask AI to sort them into the four quadrants (urgent/important) and give a reason for each.\n3. Correct the AI where it is wrong: you know your real deadlines.\n4. Draw the final matrix. Do Q1, schedule Q2 in your calendar, delegate or batch Q3, drop Q4.\n5. After the week, write 100 words: how much time went to Q2 and what you would change.\nSubmit: the matrix, the weekly plan, the reflection and your prompts.'},
  {n: 5, co: ['CO5'], lab: '', title: 'Prepare a report on any one software used for Supply Chain and Logistics Management.',
   d: 'AI-assisted: pick one supply chain software, use its free demo or trial to run a small purchase-to-delivery flow, and use AI to explain each module and term.\nOptions: SAP S/4HANA, Oracle SCM Cloud, Odoo, Zoho Inventory, Tally Prime.\n1. Use Perplexity to collect the vendor, modules, pricing model and Indian users, with sources.\n2. In the demo or trial: create a product, raise a purchase order, receive goods, create a sales order, deliver. Screenshot each step.\n3. Ask AI to explain terms such as GRN, reorder point, lead time and safety stock.\n4. Write the report: introduction, modules, workflow with screenshots, benefits, limitations, comparison with one alternative.\nSubmit: report (5 to 8 pages) with screenshots, a glossary of 10 terms, prompts and the AI-use declaration.'},
  {n: 6, co: ['CO2'], lab: '', title: 'Prepare a GANTT Chart for project management related to your field.',
   d: 'AI-assisted: ask AI to break a project from your branch into tasks and durations, check the estimates with a teacher or site engineer, then draw the chart.\n1. Choose a project, e.g. a college web portal (Computer), a two-storey building (Civil), an IoT attendance system (Electronics).\n2. Ask AI for a work breakdown structure with durations and dependencies.\n3. Check the durations with your guide or a senior and adjust them.\n4. Draw the Gantt chart in Excel, Google Sheets or Mermaid (mermaid.live). Mark the critical path.\n5. Write 5 lines: milestones, critical tasks, and where a delay would hurt most.\nSubmit: the Gantt chart, the task table with durations and dependencies, the critical-path note and your prompts.'},
  {n: 7, co: ['CO1'], lab: '', title: 'Watch a TEDx Talk video on managerial skills and take notes in the form of keywords.',
   d: 'AI-assisted: take your own keyword notes first, then ask AI for keywords from the same talk and compare the two lists.\n1. Choose a TEDx talk on leadership, decision making or communication.\n2. Watch it once without notes, then again with pauses, writing 20 to 30 keywords as a mind map by hand.\n3. Paste the YouTube link into NotebookLM or Gemini and ask for the top 15 keywords with timestamps.\n4. Compare: keywords you both found, only you found, and ones you missed.\n5. Write 5 action points for yourself.\nSubmit: the handwritten mind map (photo), the comparison table and the action points.'},
  {n: 8, co: ['CO1', 'CO3'], lab: '', title: 'Prepare a case study and discuss on: Self Management Skills, Six Thinking Hats, Kaizen, Quality Circle, Safety Measures in different organizations related to your field.',
   d: 'AI-assisted: collect facts from a real place or person, use AI to structure the analysis with the right management tool, then hold a class discussion.\nTopics: self management (3-day time log), Six Thinking Hats (real group discussion, one student per hat), Kaizen (time a real process, find waste with TIMWOODS, make one small improvement), Quality Circle (fishbone diagram and Pareto chart from real data), Safety measures (hazard list and HIRA table for a workshop or site).\n1. Collect facts first: visit, observe, time, interview, take photos with permission.\n2. Use AI to structure the analysis with the topic\'s method. Check it with a faculty mentor.\n3. Write the case: background, problem, analysis, solution, result, lessons.\n4. Lead a 10-minute class discussion with 3 questions.\nSubmit: case study (3 to 5 pages), evidence collected, discussion summary, prompts and the AI-use declaration.'},
  {n: 9, co: ['CO5'], lab: '', title: 'Study the recruitment and selection process of any organization related to your field.',
   d: 'AI-assisted: map a real company\'s hiring process from its careers page and seniors\' experience, then take an AI mock interview.\n1. Choose an organisation in your field.\n2. Map the stages from the careers page, LinkedIn and seniors: sourcing, application, test, technical interview, HR interview, documents, offer, induction.\n3. Draw the process as a flowchart (by hand or Napkin AI).\n4. Take an AI mock interview for a diploma trainee role and save the transcript. Ask for feedback against the real job description.\n5. Discuss AI in hiring: what safeguards against bias should companies use?\nSubmit: flowchart, report (3 to 4 pages), mock interview transcript with your reflection.'},
  {n: 10, co: ['CO1'], lab: '', title: 'Prepare a case study on management lessons based on life of Chhatrapati Shivaji Maharaj.',
   d: 'AI-assisted: use AI to map events from Chhatrapati Shivaji Maharaj\'s life to management functions, verify every fact from a reliable book, and link each lesson to your field today.\n1. Read about 6 to 8 major events in a reliable biography (e.g. Jadunath Sarkar, G. B. Mehendale) or your library.\n2. Ask AI to map each event to a management function or one of Fayol\'s principles.\n3. Fact-check every date, name and place: AI often makes mistakes with history.\n4. Build a table: event, management lesson, modern example from your field.\n5. Write the case and present it as a 6-slide deck or poster.\nSubmit: case study (4 to 5 pages), event-lesson table, deck or poster, list of books used.'},
  {n: 11, co: ['CO1'], lab: '', title: 'Conduct outbound training on managerial skills. Make a video and upload on social media.',
   d: 'AI-assisted: use AI to design outbound activities and debrief questions, run the session with your class, and edit a 60 to 90 second video with captions.\n1. Ask AI to design a 2-hour programme with 4 activities for teamwork, leadership, communication and decision making.\n2. Get faculty approval and plan safety (open ground, first-aid kit, no risky activities).\n3. Get written consent from every participant before filming.\n4. Run the session and film short clips. Edit a 60 to 90 second video with captions and learning points.\n5. Upload on the institute\'s official page, or your own with faculty approval.\nSubmit: run-sheet and safety plan, consent list, video link, one-page report with feedback.'},
  {n: 12, co: ['CO1', 'CO2', 'CO3', 'CO4', 'CO5'], lab: '', title: 'Participate in online quizzes related to areas of management.',
   d: 'AI-assisted: find your weak topic with a quiz, use AI to build a quiz on it, correct it against the textbook, and host it for your class.\n1. Take a practice quiz (NPTEL practice assignment or one set by your teacher). Note the questions you got wrong.\n2. Ask AI to generate 15 questions on your weakest topic with answers and explanations.\n3. Check every answer in your textbook. Fix or remove wrong and confusing questions.\n4. Host the quiz on Wayground (Quizizz), Kahoot or Google Forms and collect scores.\n5. Take at least 2 external online quizzes and keep score screenshots.\nSubmit: your corrected quiz, class results summary, external quiz screenshots.'},
  {n: 13, co: ['CO1', 'CO3'], lab: '', title: 'Workshops to be conducted for students on: creativity techniques, time management, stress management, negotiation and conflict, goal setting, meditation, new product development.',
   d: 'AI-assisted: in a team of 4, use AI to draft a 60 to 90 minute workshop plan, adapt it to your class, conduct it, and analyse the feedback with AI.\n1. Choose one topic and draft the plan with AI: objective, agenda, activities, materials.\n2. Edit the plan for your class and get faculty approval.\n3. Make slides and handouts with Canva or Gamma.\n4. Conduct the workshop and collect feedback with a Google Form.\n5. Remove names from the responses, then ask AI to summarise them.\nSubmit: workshop plan, slides or handouts, attendance and anonymised feedback summary, 2-page report with photos.'},
  {n: 14, co: ['CO3'], lab: '', title: 'Write case study on application of Artificial Intelligence in Management Decision-Making.',
   d: 'AI-assisted: study real uses of AI in management decisions, then make one small AI-assisted decision yourselves with real data and check the AI\'s numbers.\n1. Choose a domain (demand forecasting, predictive maintenance, route optimisation, resume screening, energy load) and collect 3 real cases with sources.\n2. Collect a small real dataset, e.g. 30 days of canteen sales or a lab machine breakdown log.\n3. Upload the CSV to ChatGPT, Claude or Gemini and ask for patterns, a forecast and a recommended decision.\n4. Check the AI\'s numbers in Excel with averages and a trend line. Note where it was right and wrong.\n5. Make the final decision yourselves and discuss the risks: bias, privacy, over-trust.\nSubmit: proposal and report in the micro-project format, dataset, AI transcript and Excel check, 5-minute presentation.'}
];
/* Sample assignments used in demo mode. With the Google Sheet, the admin adds Assignment 1 to 5 in the list. */
const ASG_LIST = [
  {n: 1, co: ['CO1'], title: 'Functions of management in your department', d: 'Explain the five functions of management (planning, organising, staffing, directing, controlling) with one example of each from your own department, lab or workshop. You may use AI to check definitions; write the examples yourself.'},
  {n: 2, co: ['CO1'], title: 'Fayol\'s principles in a workplace', d: 'Choose any five of Henri Fayol\'s 14 principles of management and show how each one is applied, or not applied, in a workshop, lab or company you know.'},
  {n: 3, co: ['CO4'], title: 'Product life cycle and marketing mix', d: 'Take one product used in your field. Describe the stage of its product life cycle and its 4Ps (product, price, place, promotion), and suggest one marketing strategy for its next stage.'},
  {n: 4, co: ['CO2'], title: 'Project scheduling with CPM', d: 'Draw the network for a project of 6 to 8 activities from your field, find the critical path and the project duration, and explain what happens if a critical activity is delayed by two days.'},
  {n: 5, co: ['CO3'], title: 'Recent management practices', d: 'Explain any two of 5S, Kaizen, Six Sigma, Just-in-Time and TQM, with one Indian industry example of each. List the sources you used.'}
];
/* Replacing the saved list with MP_LIST: a saved micro project on the same topic is updated in place (same id), so its group,
   COs, marks and files stay. The rest are removed, except those allotted to a group. */
const mpWords = t => new Set((String(t).toLowerCase().replace(/rail\s*fence/g, 'railfence').match(/[a-z0-9]+/g) || []).filter(w => w.length > 1));
const mpFull = i => i.title + ' ' + (i.description && i.description !== i.title ? i.description : '');
const mpAlike = (a, b) => { const A = mpWords(a), B = mpWords(b); let k = 0; for (const w of A) if (B.has(w)) k++; return {dice: 2 * k / (A.size + B.size || 1), part: k / (Math.min(A.size, B.size) || 1), least: Math.min(A.size, B.size)}; };
function mpListPlan(saved, groups) {
  const pairs = [];
  for (const m of MP_LIST) for (const o of saved) {
    const t = mpAlike(m.title + ' ' + (m.d || ''), mpFull(o)), same = +o.no === m.n;
    if (t.dice >= 0.93 || (t.part >= 0.95 && t.least >= 8) || (same && (t.dice >= 0.85 || t.part >= 0.95))) pairs.push({m, o, score: t.dice + (same ? 0.05 : 0)});
  }
  const byNew = new Map(), usedOld = new Set();
  pairs.sort((a, b) => b.score - a.score).forEach(p => { if (!byNew.has(p.m.n) && !usedOld.has(p.o.id)) { byNew.set(p.m.n, p.o); usedOld.add(p.o.id); } });
  const groupsOf = o => groups.filter(g => mpId(g.mp) === o.id).map(g => g.name), rest = saved.filter(o => !usedOld.has(o.id));
  const rows = MP_LIST.map(m => ({m, o: byNew.get(m.n) || null}));
  const changed = rows.filter(({m, o}) => o && (o.title !== m.title || (o.description || '') !== (m.d || '') || +o.no !== m.n));
  return {rows, added: rows.filter(r => !r.o), changed, keep: rest.filter(o => groupsOf(o).length), drop: rest.filter(o => !groupsOf(o).length), groupsOf};
}
async function replaceMpList(progress) {
  await refreshCatalog(); const saved = CATALOG_ITEMS.filter(i => i.kind === 'microproject'), P = mpListPlan(saved, await RAW.listGroups());
  const usual = saved.map(o => +o.marks).filter(Boolean), marks = usual.sort((a, b) => usual.filter(x => x === b).length - usual.filter(x => x === a).length)[0] || KINDS.microproject.marks;
  const total = P.rows.length + P.keep.length + P.drop.length; let n = 0; const step = () => progress(++n, total), now = Date.now();
  const store1 = ({id, ...o}, patch) => API.saveCatalog(id || null, {kind: 'microproject', due: '', lab: '', attachments: [], links: [], createdAt: now, ...o, ...patch, updatedAt: now});
  for (const {m, o} of P.rows) { step(); await store1(o || {}, {no: m.n, title: m.title, description: m.d || '', co: o?.co?.length ? o.co : m.co, marks: +o?.marks || marks}); }
  for (const [i, o] of P.keep.entries()) { step(); await store1(o, {no: MP_LIST.length + 1 + i}); }
  for (const o of P.drop) { step(); await API.deleteCatalog(o.id); }
  await API.saveSetting('lists', {mpList: MP_LIST_ID}); await refreshCatalog(); return P;
}
/* The admin's list of assignments and micro projects (Firestore "catalog"), cached after sign-in. */
let CATALOG_ITEMS = [], catalogLoaded = false;
const sortCat = l => l.sort((a, b) => String(a.kind).localeCompare(String(b.kind)) || (+a.no || 0) - (+b.no || 0) || String(a.title).localeCompare(String(b.title)));
async function refreshCatalog() { try { CATALOG_ITEMS = sortCat(await API.listCatalog()); catalogLoaded = true; if (await seedCatalog()) CATALOG_ITEMS = sortCat(await API.listCatalog()); } catch {} return CATALOG_ITEMS; }
/* Google Sheet: the list starts empty. The first teacher or admin who signs in fills it with the built-in assignments and
   micro projects (the server does it only once, so a list the admin emptied stays empty). */
let seedTried = false;
async function seedCatalog() {
  if (seedTried || !isStaff(ME) || API.mode !== 'sheet' || !API.seedCatalog) return false;
  const kinds = new Set(CATALOG_ITEMS.map(i => i.kind)); if (kinds.has('assignment') && kinds.has('microproject')) return false;
  seedTried = true;
  try { return (await API.seedCatalog(BUILTIN_LIST().filter(([, d]) => !kinds.has(d.kind)).map(([id, d]) => ({id, ...d})), MP_LIST_ID)) > 0; } catch { return false; }
} // if it fails, keep what we have and try again on the next page
const mpId = x => typeof x === 'number' || /^\d+$/.test(String(x)) ? 'mp-' + String(x).padStart(2, '0') : String(x || '');
/* a micro project by list id (or the old number): the admin's entry, else the built-in list */
const mpItem = x => { if (!x || x === 'custom') return null; const id = mpId(x); const c = CATALOG_ITEMS.find(i => i.id === id && i.kind === 'microproject'); return c ? {...c, n: c.no, co: c.co || [], lab: c.lab || ''} : null; };
const mpShort = (x, len = 70) => { const m = mpItem(x); return m ? 'MP ' + (m.no ?? '') + ': ' + (m.title.length > len ? m.title.slice(0, len) + '…' : m.title) : 'Micro project not allotted yet'; };
const BUILTIN_LIST = () => [
  ...ASG_LIST.map(t => ['asg-' + t.n, {kind: 'assignment', no: t.n, title: t.title, description: t.d, co: t.co, marks: 15, lab: ''}]),
  ...MP_LIST.map(m => [mpId(m.n), {kind: 'microproject', no: m.n, title: m.title, description: m.d || '', co: m.co, marks: 25, lab: m.lab}])];
/* the activity title a student sees: for a micro-project, the micro project allotted to their group */
const actTitle = (a, g, len = 120) => a.group && g && (g.mp === 'custom' || mpItem(g.mp)) ? groupMpText(g, len) : a.title;
/* students see the group's micro project only while a micro-project activity is allotted to the group (has = there is one) */
const mpShown = (g, has) => g && !has ? {...g, mp: '', mpTitle: ''} : g;
const groupMpText = (g, len = 90) => !g ? 'Not in a group' : g.mp === 'custom' ? (g.mpTitle || 'Custom micro project') : mpShort(g.mp, len);

/* Three kinds of activity the teacher allots. */
const KINDS = {
  microproject: {label: 'Micro-project', who: 'Group activity', code: 'MP', marks: 20, title: 'Micro-project', task: 'Submit your group\'s micro-project: a short summary, the report link (Google Drive or OneDrive), and any video, slides or chart. Each group works on the micro project allotted to it.'},
  assignment: {label: 'Assignment', who: 'Individual activity', code: 'A', marks: 15, title: '', task: ''},
  course: {label: 'Online course', who: 'Individual activity', code: 'C', marks: 15, title: 'Online course related to Management', task: 'Complete any course related to Management on Skill India Digital, Alison, Infosys Springboard, NPTEL/SWAYAM or a similar platform. Submit the course name, platform, completion date and a link to your certificate.'}
};
const kindOf = a => a.kind || (a.group ? 'microproject' : a.taskId === 'courses' ? 'course' : 'assignment');
const kindChip = a => `<span class="chip kind-${kindOf(a)}">${esc(KINDS[kindOf(a)].label)}</span>`;
const AI_TOOLS = ['ChatGPT', 'Claude', 'Google Gemini', 'Microsoft Copilot', 'Perplexity', 'NotebookLM', 'Gamma or Napkin AI', 'Other AI tool'];
const PLATFORMS = ['Skill India Digital', 'Alison', 'Infosys Springboard', 'NPTEL / SWAYAM', 'Coursera', 'Other'];
const isoLocal = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
/* An activity opens at openAt and ends at dueAt (both ms). Older activities have only a due date: open at once, end of that day. */
const dueMs = a => a.dueAt ? a.dueAt + 59999 : a.due ? new Date(a.due + 'T23:59:59').getTime() : 0;
const notOpen = a => (a.openAt || 0) > Date.now();
const overdue = a => !!dueMs(a) && Date.now() > dueMs(a);
const isLate = (a, s) => !!(s?.submittedAt && dueMs(a) && s.submittedAt > dueMs(a));
const fmtWhen = t => new Date(t).toLocaleString('en-IN', {day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true});
const fmtDue = a => a.dueAt ? fmtWhen(a.dueAt) : fmtDate(a.due);
/* values for <input type="datetime-local"> */
const toLocalInput = t => { const d = new Date(t); return isoLocal(d) + 'T' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); };
const dueInput = a => a.dueAt ? toLocalInput(a.dueAt) : a.due ? a.due + 'T23:59' : '';
/* read the start and end inputs: {openAt, dueAt, due} to store, or {error} */
function readWindow(startV, endV, optional) {
  const openAt = startV ? new Date(startV).getTime() : 0, dueAt = endV ? new Date(endV).getTime() : 0;
  if (!optional && !openAt) return {error: 'Choose the start date and time.'};
  if (!optional && !dueAt) return {error: 'Choose the end date and time.'};
  if (openAt && dueAt && dueAt <= openAt) return {error: 'The end must be after the start.'};
  return {openAt, dueAt, due: dueAt ? isoLocal(new Date(dueAt)) : ''};
}
const aiText = s => !s ? '-' : s.aiNone ? 'No AI used' : (s.aiTools || []).length ? s.aiTools.join(', ') : '-';

/* ---------- Micro-project: each member is evaluated individually ----------
   total = attendance marks (practical sessions attended ÷ sessions held × attendance part)
         + submission marks the teacher gives that member for the group's submission. */
const half = n => Math.round(n * 2) / 2;
const attMax = a => { const max = +a.maxMarks || 0; return a.attMarks !== undefined && a.attMarks !== null && a.attMarks !== '' ? Math.min(Math.max(+a.attMarks || 0, 0), max) : half(max * 0.4); };
const subMax = a => (+a.maxMarks || 0) - attMax(a);
function attOf(a, uid) { const ss = a.sessions || []; const p = ss.filter(x => (x.present || []).includes(uid)).length; return {present: p, total: ss.length, marks: ss.length ? half(p / ss.length * attMax(a)) : 0}; }
const subOf = (a, s, uid) => s?.status === 'graded' && s.memberMarks?.[uid] ? Math.min(+s.memberMarks[uid].sub || 0, subMax(a)) : null;
/* the marks student uid has for activity a with submission s; null while not evaluated */
function marksOf(a, s, uid) {
  if (s?.status !== 'graded') return null;
  if (kindOf(a) !== 'microproject' || !s.memberMarks) return s.marks === null || s.marks === undefined ? null : +s.marks;
  const sub = subOf(a, s, uid); return sub === null ? null : Math.min(+a.maxMarks || 0, attOf(a, uid).marks + sub);
}
const attText = t => t.total ? `${t.present} of ${t.total}` : 'none held';

/* ---------- Groups: student view ---------- */
async function myGroupView(main) {
  loading(main, 'your group'); await refreshGroups();
  const g = myGroup(ME);
  if (!g) { main.innerHTML = `<div class="wrap"><header class="vhead"><div class="eyebrow"><span>My group</span></div><h1>No group yet</h1><p class="lede">Your teacher forms the micro-project groups and allots a micro project to each one. You will see your group here once you are added.</p></header></div>`; return; }
  await groupDetail(main, g, false);
}
async function groupDetail(main, g, staff) {
  const [as, subs] = await Promise.all([API.listAssignments(), API.listSubmissions(staff ? {} : {member: ME.uid})]);
  const mine = as.filter(a => a.group && groupTargeted(a, g)); if (!staff) g = mpShown(g, mine.length); const mp = mpItem(g.mp);
  main.innerHTML = `<div class="wrap">
    <header class="vhead"><div class="eyebrow">${staff ? '<a href="#groups">Groups</a><span>›</span>' : '<span>My group</span>'}${mp ? coChips(mp.co) : ''}<span class="chip">${esc(g.batch || 'No batch')}</span></div>
      <h1>${esc(g.name)}</h1>
      <p class="task">${mp ? `<b>Micro project ${esc(String(mp.no ?? ''))}:</b> ${esc(mp.title)}` : esc(g.mp === 'custom' ? (g.mpTitle || '') : 'Micro project not allotted yet.')}</p>
      ${mp?.description ? `<p class="lede" style="white-space:pre-wrap">${esc(mp.description)}</p>` : ''}
      <div class="row small muted"><span>Guide: <b>${esc(g.guideName || '—')}</b></span></div>
      <div class="row">${staff ? '<button class="btn" id="gdEdit">Edit group</button>' : ''}</div></header>
    ${mp ? attachmentsHtml(mp, false, 'Micro-project files from the list') : ''}
    ${sec('Members', 'Group members', `<div class="tw"><table class="t"><thead><tr><th>Roll</th><th>Name</th>${mine.map(a => `<th class="num">${mine.length > 1 ? esc(short(a.title, 20)) + '<br>' : ''}Sessions attended</th><th class="num">Marks</th>`).join('')}${staff ? '<th></th>' : ''}</tr></thead><tbody>${(g.memberInfo || []).map(m => `<tr><td class="mono">${esc(m.roll || '')}</td><td>${esc(m.name || '')}${m.uid === ME.uid ? ' <span class="small muted">(you)</span>' : ''}</td>${mine.map(a => { const s = subs.find(x => x.id === a.id + '_' + g.id), mk = marksOf(a, s, m.uid); return `<td class="num">${esc(attText(attOf(a, m.uid)))}</td><td class="num">${mk === null ? '—' : esc(mk + '/' + a.maxMarks)}</td>`; }).join('')}${staff ? `<td><a class="btn sm" href="#marksheet-${esc(m.uid)}">Marksheet</a></td>` : ''}</tr>`).join('')}</tbody></table></div>
      <p class="small muted hint">The micro project is done as a group, but each member is marked individually: marks for the practical sessions they attended plus marks for their part in the group's submission.</p>`)}
    ${sec('Group activity', 'Micro-project submissions', mine.length ? `<div class="tw"><table class="t"><thead><tr><th>Activity</th><th>Deadline</th><th>Status</th><th>Marks scheme</th><th></th></tr></thead><tbody>${mine.map(a => { const s = subs.find(x => x.id === a.id + '_' + g.id), st = subState(a, s, staff ? null : ME.uid); return `<tr><td>${esc(a.title)}</td><td class="small">${esc(fmtDue(a))}</td><td><span class="chip ${st.chip}">${esc(st.label)}</span>${isLate(a, s) ? ' <span class="chip bad">Late</span>' : ''}</td><td class="small">Attendance ${esc(String(attMax(a)))} + submission ${esc(String(subMax(a)))} = ${esc(String(a.maxMarks))}</td><td><div class="row" style="gap:6px"><a class="btn sm" href="#${staff ? 'review-' : 'work-'}${esc(a.id)}"${staff ? ` data-pickg="${esc(g.id)}"` : ''}>${staff ? 'Evaluate' : 'Open'}</a>${staff ? `<a class="btn sm" href="#sessions-${esc(a.id)}">Attendance</a>` : ''}</div></td></tr>`; }).join('')}</tbody></table></div>` : '<div class="empty">No micro-project activity allotted to this group yet.</div>')}
  </div>`;
  $$('[data-pickg]').forEach(b => b.addEventListener('click', () => { pickStudent = b.dataset.pickg; }));
  if (mp) wireAttachments(mp, false);
  if (staff) $('#gdEdit').onclick = () => { editGroupId = g.id; location.hash = '#groups'; };
}

/* ---------- Groups: teacher forms groups and allots micro projects ---------- */
let editGroupId = null;
async function groupsView(main) {
  loading(main, 'groups'); await refreshGroups(); await refreshCatalog();
  const MPS = CATALOG_ITEMS.filter(i => i.kind === 'microproject');
  const [users, as, subs] = await Promise.all([API.listUsers(), API.listAssignments(), API.listSubmissions()]);
  const studs = users.filter(u => u.role === 'student').sort(byRoll); const staffUsers = users.filter(u => isStaff(u));
  const batches = [...new Set([...studs.map(s => (s.batch || '').trim()), ...GROUPS.map(g => (g.batch || '').trim())].filter(Boolean))].sort();
  const fb = store.get('groupBatch', ''); const shown = GROUPS.filter(g => !fb || (g.batch || '').trim() === fb);
  const ungrouped = studs.filter(s => (!fb || (s.batch || '').trim() === fb) && !GROUPS.some(g => (g.members || []).includes(s.uid)));
  let editing = GROUPS.find(g => g.id === editGroupId) ? {...GROUPS.find(g => g.id === editGroupId)} : null; editGroupId = null;
  const mpStatus = g => { const ts = as.filter(a => a.group && groupTargeted(a, g)); if (!ts.length) return '<span class="muted small">No activity allotted</span>'; return ts.map(a => { const s = subs.find(x => x.id === a.id + '_' + g.id), st = subState(a, s); return `<span class="chip ${st.chip}" title="${esc(a.title)}">${esc(s?.status === 'graded' ? s.marks + '/' + a.maxMarks : st.label)}</span>`; }).join(' '); };
  const render = () => {
    main.innerHTML = `<div class="wrap"><header class="vhead"><div class="eyebrow"><span>Teaching</span><span>›</span><span>Groups</span></div><h1>Groups and micro projects</h1>
      <p class="lede hint">Form the micro-project groups and allot each group one micro project from the admin's list (${MPS.length} micro projects). Then allot a micro-project activity with a deadline from <a href="#assign">Allot an activity</a>; each group submits once.</p>
      <div class="row"><label class="f" style="flex-direction:row;align-items:center;gap:8px">Batch<select id="gbBatch"><option value="">All batches</option>${batches.map(b => `<option${b === fb ? ' selected' : ''}>${esc(b)}</option>`).join('')}</select></label><button class="btn primary" id="gbNew">New group</button><a class="btn ghost" href="#catalog">Assignment and micro-project list</a></div>
      ${!MPS.length ? `<div class="verdict idle">The micro-project list is empty. Add micro projects under <a href="#catalog">Assignment and micro-project list</a>.</div>` : ''}
      ${ungrouped.length ? `<div class="verdict idle">${ungrouped.length} student${ungrouped.length === 1 ? ' is' : 's are'} not in a group yet${fb ? ' in ' + esc(fb) : ''}: ${esc(ungrouped.slice(0, 8).map(s => (s.roll ? s.roll + ' ' : '') + s.name).join(', '))}${ungrouped.length > 8 ? '…' : ''}</div>` : ''}</header>
      ${editing ? editorHtml() : ''}
      ${shown.length ? `<div class="tw"><table class="t"><thead><tr><th>Group</th><th>Batch</th><th>Members</th><th>Micro project</th><th>Submission</th><th></th></tr></thead><tbody>${shown.map(g => `<tr><td><b>${esc(g.name)}</b><br><span class="small muted">Guide: ${esc(g.guideName || '—')}</span></td><td>${esc(g.batch || '')}</td><td class="small">${esc((g.memberInfo || []).map(m => (m.roll ? m.roll + ' ' : '') + m.name).join(', '))}</td><td class="small">${esc(groupMpText(g, 60))}</td><td>${mpStatus(g)}</td>
        <td><div class="row" style="flex-wrap:nowrap"><a class="btn sm primary" href="#group-${esc(g.id)}">Open</a><button class="btn sm" data-edit="${esc(g.id)}">Edit</button><button class="btn sm ghost" data-delg="${esc(g.id)}">Delete</button></div></td></tr>`).join('')}</tbody></table></div>` : '<div class="empty">No groups yet. Choose <b>New group</b> to form the first one.</div>'}</div>`;
    $('#gbBatch').onchange = e => { store.set('groupBatch', e.target.value); route(); };
    $('#gbNew').onclick = () => { editing = {id: null, name: 'Group ' + (GROUPS.length + 1), batch: fb, members: [], mp: '', mpTitle: '', guide: ME.uid}; render(); $('#geForm')?.scrollIntoView({block: 'start'}); };
    $$('[data-edit]').forEach(b => b.onclick = () => { editing = {...GROUPS.find(g => g.id === b.dataset.edit)}; render(); $('#geForm')?.scrollIntoView({block: 'start'}); });
    $$('[data-delg]').forEach(b => b.onclick = async () => {
      if (b.dataset.c !== '1') { b.dataset.c = '1'; b.textContent = 'Confirm delete'; b.classList.add('primary'); setTimeout(() => { if (b.isConnected) { b.dataset.c = ''; b.textContent = 'Delete'; b.classList.remove('primary'); } }, 4000); return; }
      b.disabled = true; try { await API.deleteGroup(b.dataset.delg); await refreshGroups(); toast('Group and its micro-project submissions deleted.'); route(); } catch (e) { toast(errMsg(e)); b.disabled = false; }
    });
    if (editing) wireEditor();
  };
  const inOther = uid => GROUPS.find(g => g.id !== editing?.id && (g.members || []).includes(uid));
  const editorHtml = () => { const eb = (editing.batch || '').trim(); const pool = studs.filter(s => !eb || (s.batch || '').trim() === eb || editing.members.includes(s.uid));
    return `<form class="card stack" id="geForm" novalidate><h2>${editing.id ? 'Edit group' : 'New group'}</h2>
      <div class="grid3"><label class="f"><span class="req">Group name</span><input type="text" id="geName" value="${esc(editing.name)}" maxlength="60"></label><label class="f">Batch<input type="text" id="geBatch" list="geBatches" value="${esc(editing.batch || '')}" placeholder="e.g. Batch-A"><datalist id="geBatches">${[...new Set([...BATCHES, ...batches])].map(b => `<option value="${esc(b)}">`).join('')}</datalist></label><label class="f">Guide<select id="geGuide">${staffUsers.map(u => `<option value="${esc(u.uid)}"${u.uid === editing.guide ? ' selected' : ''}>${esc(u.name || u.email)}</option>`).join('')}</select></label></div>
      <label class="f">Micro project allotted<select id="geMp"><option value="">Not allotted yet</option>${MPS.map(m => `<option value="${esc(m.id)}"${mpId(editing.mp) === m.id ? ' selected' : ''}>${esc(mpShort(m.id, 95))}${GROUPS.some(g => g.id !== editing.id && mpId(g.mp) === m.id) ? ' (already allotted)' : ''}</option>`).join('')}<option value="custom"${editing.mp === 'custom' ? ' selected' : ''}>Other (type below)</option></select></label>
      <label class="f" id="geCustomBox" ${editing.mp === 'custom' ? '' : 'hidden'}>Custom micro-project title<input type="text" id="geCustom" value="${esc(editing.mpTitle || '')}" maxlength="300"></label>
      <div class="stack" style="gap:6px"><span class="small" style="font-weight:600;color:var(--muted)"><span class="req">Members</span> (${eb ? 'students in batch ' + esc(eb) : 'all students; type a batch above to narrow the list'})</span>
        <div class="card" style="max-height:240px;overflow:auto;padding:10px">${pool.length ? pool.map(s => { const o = inOther(s.uid); return `<label class="row small" style="padding:3px 0"><input type="checkbox" data-mem="${esc(s.uid)}" ${editing.members.includes(s.uid) ? 'checked' : ''} ${o ? 'disabled' : ''}> ${esc(s.roll ? s.roll + ' · ' : '')}${esc(s.name)} <span class="muted">${esc(s.batch || '')}${o ? ' · in ' + esc(o.name) : ''}</span></label>`; }).join('') : '<span class="small muted">No students found for this batch.</span>'}</div></div>
      <div class="verdict bad" id="geErr" hidden></div>
      <div class="row"><button class="btn primary" type="submit" id="geSave">Save group</button><button class="btn ghost" type="button" id="geCancel">Cancel</button></div></form>`; };
  const wireEditor = () => {
    const keep = () => { editing.name = $('#geName').value; editing.batch = $('#geBatch').value; editing.guide = $('#geGuide').value; editing.mp = $('#geMp').value; editing.mpTitle = $('#geCustom').value; editing.members = $$('[data-mem]').filter(c => c.checked).map(c => c.dataset.mem); };
    $('#geBatch').addEventListener('change', () => { keep(); render(); });
    $('#geMp').onchange = () => { $('#geCustomBox').hidden = $('#geMp').value !== 'custom'; };
    $('#geCancel').onclick = () => { editing = null; render(); };
    $('#geForm').addEventListener('submit', async e => {
      e.preventDefault(); keep(); const err = $('#geErr'); const fail = m => { err.textContent = m; err.hidden = false; };
      if (!editing.name.trim()) return fail('Enter a group name.');
      if (!editing.members.length) return fail('Tick at least one member.');
      if (editing.mp === 'custom' && !editing.mpTitle.trim()) return fail('Type the custom micro-project title.');
      const info = editing.members.map(uid => { const s = studs.find(x => x.uid === uid) || {}; return {uid, name: s.name || '', roll: s.roll || ''}; });
      const guide = staffUsers.find(u => u.uid === editing.guide);
      const data = {name: editing.name.trim(), batch: editing.batch.trim(), members: editing.members, memberInfo: info, mp: editing.mp === 'custom' ? 'custom' : (editing.mp ? mpId(editing.mp) : ''), mpTitle: editing.mp === 'custom' ? editing.mpTitle.trim() : '', guide: editing.guide || '', guideName: guide ? (guide.name || guide.email) : '', updatedAt: Date.now(), createdAt: editing.createdAt || Date.now()};
      const b = $('#geSave'); b.disabled = true;
      try { await API.saveGroup(editing.id, data); await refreshGroups(); toast(data.mp && !as.some(a => a.group && groupTargeted(a, {...data, id: editing.id})) ? 'Group saved. Students see the micro project after you allot it under Allot activity.' : 'Group saved.'); editing = null; route(); } catch (er) { fail(errMsg(er)); b.disabled = false; }
    });
  };
  render();
}
async function groupView(main, id) {
  loading(main, 'the group'); await refreshGroups();
  const g = GROUPS.find(x => x.id === id);
  if (!g) { main.innerHTML = `<div class="wrap"><div class="empty">This group no longer exists. <a href="#groups">Back to groups</a></div></div>`; return; }
  await groupDetail(main, g, true);
}

/* ---------- Assignment and micro-project list: admin uploads, teachers allot ---------- */
/* ---------- Micro-project: practical sessions and attendance register (teachers) ---------- */
async function sessionsView(main, aid) {
  loading(main, 'the attendance register'); await refreshGroups();
  const [as, subs] = await Promise.all([API.listAssignments(), API.listSubmissions({assignmentId: aid})]);
  const a = as.find(x => x.id === aid);
  if (!a || !a.group) { main.innerHTML = `<div class="wrap"><div class="empty">${a ? 'Attendance is recorded only for micro-project activities.' : 'This activity no longer exists.'} <a href="#home">Back to the dashboard</a></div></div>`; return; }
  const groups = GROUPS.filter(g => groupTargeted(a, g));
  const rows = groups.flatMap(g => [...(g.memberInfo || [])].sort(byRoll).map(m => ({...m, g})));
  const all = rows.map(r => r.uid);
  let sessions = JSON.parse(JSON.stringify(a.sessions || [])), attM = attMax(a);
  const graded = subs.filter(s => s.status === 'graded').length;
  const render = () => {
    const A = {...a, sessions, attMarks: attM};
    main.innerHTML = `<div class="wrap">
      <header class="vhead"><div class="eyebrow"><a href="#home">Teacher dashboard</a><span>›</span><a href="#review-${esc(a.id)}">${esc(a.title)}</a><span>›</span>${kindChip(a)}</div>
        <h1>Practical sessions and attendance</h1>
        <p class="lede hint">The micro project is done in groups, but each student is evaluated individually: marks for the practical sessions they attended, plus the marks you give each member for the group's submission.</p></header>
      ${sec('Marks scheme', 'How each member is marked', `<div class="card stack">
        <div class="grid3"><label class="f">Attendance marks (out of ${esc(String(a.maxMarks))})<input type="number" id="ssAtt" min="0" max="${esc(String(a.maxMarks))}" step="0.5" value="${esc(String(attM))}"></label>
          <p style="grid-column:span 2;align-self:end;margin:0 0 8px">Attendance <b>${esc(String(attM))}</b> + submission <b>${esc(String((+a.maxMarks || 0) - attM))}</b> = total <b>${esc(String(a.maxMarks))}</b> marks</p></div>
        <p class="small muted hint">Attendance marks = sessions attended ÷ sessions held × ${esc(String(attM))}, rounded to the nearest 0.5. You give the submission marks to each member separately when you evaluate the group's submission.${graded ? ` ${graded} group${graded === 1 ? ' is' : 's are'} already evaluated: their totals update automatically when you change attendance.` : ''}</p></div>`)}
      ${sec('Add a session', 'Record a practical session', `<div class="card stack"><div class="grid3"><label class="f">Date<input type="date" id="ssDate" value="${esc(today())}"></label><label class="f" style="grid-column:span 2">Topic or work done (optional)<input type="text" id="ssTopic" placeholder="e.g. Literature survey, data collection, analysis, report writing"></label></div>
        <div class="row"><button class="btn primary" id="ssAdd"${rows.length ? '' : ' disabled'}>Add session</button><span class="small muted">Every student starts as present; untick the absentees in the register below.</span></div></div>`)}
      ${sec('Register', `Attendance register · ${sessions.length} session${sessions.length === 1 ? '' : 's'}`, !rows.length ? '<div class="empty">No groups are allotted this activity yet. Form groups under <a href="#groups">Groups and micro projects</a>.</div>' : `
        <div class="tw"><table class="t"><thead><tr><th>Group</th><th>Roll</th><th>Name</th>${sessions.map(x => `<th class="num" title="${esc(x.topic || '')}"><span class="small">${esc(fmtDate(x.date))}</span>${x.topic ? `<br><span class="small muted">${esc(short(x.topic, 18))}</span>` : ''}<br><button class="btn sm del" data-rmses="${esc(x.id)}">Remove</button></th>`).join('')}<th class="num">Attended</th><th class="num">Attendance marks</th></tr></thead>
        <tbody>${rows.map((r, i) => { const t = attOf(A, r.uid); return `<tr><td class="small">${i && rows[i - 1].g.id === r.g.id ? '' : `<b>${esc(r.g.name)}</b>`}</td><td class="mono">${esc(r.roll || '')}</td><td>${esc(r.name || '')}</td>${sessions.map(x => `<td class="num"><input type="checkbox" aria-label="${esc((r.name || '') + ' present on ' + fmtDate(x.date))}" data-s="${esc(x.id)}" data-u="${esc(r.uid)}"${(x.present || []).includes(r.uid) ? ' checked' : ''}></td>`).join('')}<td class="num" data-att="${esc(r.uid)}">${esc(attText(t))}</td><td class="num" data-am="${esc(r.uid)}">${esc(String(t.marks))}/${esc(String(attM))}</td></tr>`; }).join('')}
        ${sessions.length ? `<tr><td colspan="3" class="small muted">Present</td>${sessions.map(x => `<td class="num small" data-pc="${esc(x.id)}">${(x.present || []).filter(u => all.includes(u)).length}/${rows.length}</td>`).join('')}<td></td><td></td></tr>` : ''}</tbody></table></div>`)}
      <div class="verdict bad" id="ssErr" hidden></div>
      <div class="row"><span class="small muted" id="ssState">${sessions.length ? 'Changes are saved automatically.' : ''}</span><span class="spacer" style="flex:1"></span><a class="btn primary" href="#review-${esc(a.id)}">Evaluate submissions</a></div>
    </div>`;
    const change = () => { render(); save(); };
    $('#ssAtt').onchange = e => { const n = +e.target.value; if (e.target.value === '' || !(n >= 0 && n <= +a.maxMarks)) { e.target.value = attM; return toast(`Enter attendance marks between 0 and ${a.maxMarks}.`); } attM = half(n); change(); };
    $('#ssAdd').onclick = () => { const d = $('#ssDate').value; if (!d) return toast('Pick the date of the session.'); sessions.push({id: 's' + Date.now().toString(36), date: d, topic: $('#ssTopic').value.trim(), present: [...all]}); sessions.sort((x, y) => String(x.date).localeCompare(String(y.date))); change(); };
    /* ticking a box updates that row in place (no re-render, so the table keeps its scroll position) */
    $$('[data-s]').forEach(c => c.onchange = () => {
      const x = sessions.find(y => y.id === c.dataset.s), u = c.dataset.u; const p = new Set(x.present || []); c.checked ? p.add(u) : p.delete(u); x.present = [...p];
      const t = attOf({...a, sessions, attMarks: attM}, u);
      main.querySelector(`[data-att="${CSS.escape(u)}"]`).textContent = attText(t); main.querySelector(`[data-am="${CSS.escape(u)}"]`).textContent = t.marks + '/' + attM;
      main.querySelector(`[data-pc="${CSS.escape(x.id)}"]`).textContent = x.present.filter(v => all.includes(v)).length + '/' + rows.length; save();
    });
    $$('[data-rmses]').forEach(b => twoStep(b, 'Confirm', () => { sessions = sessions.filter(x => x.id !== b.dataset.rmses); change(); }));
    if (pending) state('Saving…');
  };
  const state = t => { const e = $('#ssState'); if (e) e.textContent = t; };
  /* save shortly after the last change, so ticking several boxes makes one write */
  let timer = null, pending = false;
  const save = () => {
    pending = true; state('Saving…'); clearTimeout(timer);
    timer = setTimeout(async () => {
      const snap = JSON.parse(JSON.stringify(sessions)), att = attM;
      try { await API.updateAssignment(a.id, {sessions: snap, attMarks: att}); a.sessions = snap; a.attMarks = att; pending = false; state('All changes saved.'); }
      catch (e) { pending = false; state(''); const er = $('#ssErr'); if (er) { er.textContent = 'Not saved: ' + errMsg(e); er.hidden = false; } }
    }, 700);
  };
  render();
}

async function catalogView(main) {
  loading(main, 'the list'); await refreshCatalog(); await refreshGroups();
  const acts = await API.listAssignments().catch(() => []);
  const allotted = id => acts.filter(a => a.catalogId === id);
  const admin = ME.role === 'admin';
  const canEdit = kind => admin || kind === 'microproject'; // teachers edit the micro projects, only the admin edits the assignments (same in firestore.rules)
  let editing = null, removed = [];
  let offer = admin && await API.getSetting('lists').then(x => x?.mpList !== MP_LIST_ID, () => false);
  const offerHtml = () => {
    const P = mpListPlan(CATALOG_ITEMS.filter(i => i.kind === 'microproject'), GROUPS); if (!P.added.length && !P.changed.length && !P.drop.length) return '';
    const names = (label, l) => l.length ? `<div class="small"><b>${label} (${l.length}):</b><ul class="mpdiff">${l.map(x => `<li>${x}</li>`).join('')}</ul></div>` : '';
    return `<div class="card stack" id="mpOffer"><h2>New micro-project list: ${MP_LIST.length} micro projects</h2><span class="small muted">From the MSBTE Management (315301) syllabus, section VII. ${P.rows.length - P.added.length} match the present list and stay with their groups, COs, marks and files; their number and wording are updated.</span>
      ${names('Added', P.added.map(({m}) => m.n + '. ' + esc(m.title)))}${names('Removed', P.drop.map(o => esc(o.no + '. ' + short(o.title, 120))))}${names('Not in the file, but kept because a group has it', P.keep.map(o => esc(short(o.title, 120) + ' (' + P.groupsOf(o).join(', ') + ')')))}
      <div class="row"><button class="btn primary" id="mpReplace">Replace the list</button></div></div>`;
  };
  const fileCount = i => (i.attachments || []).length + (i.links || []).length;
  const table = kind => {
    const list = CATALOG_ITEMS.filter(i => i.kind === kind);
    if (!list.length) return `<div class="empty">${canEdit(kind) ? `No ${kind === 'assignment' ? 'assignments' : 'micro projects'} yet. Use <b>Add ${kind === 'assignment' ? 'assignment' : 'micro project'}</b> to upload the first one.` : 'The admin has not uploaded any yet.'}</div>`;
    return `<div class="tw"><table class="t"><thead><tr><th class="num">No.</th><th>${kind === 'assignment' ? 'Assignment' : 'Micro project'}</th><th>COs</th><th class="num">Marks</th>${kind === 'microproject' ? '<th>Allotted to</th>' : '<th>Start and end</th><th>Allotted</th>'}<th></th></tr></thead><tbody>${list.map(i => { const gs = kind === 'microproject' ? GROUPS.filter(g => mpId(g.mp) === i.id) : [];
      return `<tr><td class="num mono">${esc(String(i.no ?? ''))}</td><td><b>${esc(i.title)}</b>${i.description && i.description !== i.title ? `<br><span class="small muted">${esc(short(i.description, 160))}</span>` : ''}${fileCount(i) ? `<br><span class="chip">${fileCount(i)} file${fileCount(i) === 1 ? '' : 's'}</span>` : ''}</td><td>${coChips(i.co)}</td><td class="num">${esc(String(i.marks ?? ''))}</td>${kind === 'microproject' ? `<td class="small">${gs.length ? esc(gs.map(g => g.name).join(', ')) : '<span class="muted">—</span>'}</td>` : `<td class="small">${i.openAt ? 'Opens ' + esc(fmtWhen(i.openAt)) + '<br>' : ''}${i.due ? 'Ends ' + esc(fmtDue(i)) : i.openAt ? '' : '<span class="muted">Teacher sets it</span>'}</td><td class="small">${allotted(i.id).length ? allotted(i.id).map(a => `<span class="chip ok">${esc(targetLabel(a))} · due ${esc(fmtDue(a))}</span>`).join(' ') : '<span class="muted">Not yet</span>'}</td>`}
        <td><div class="row" style="flex-wrap:nowrap">${kind === 'assignment' ? `<button class="btn sm primary" data-allot="${esc(i.id)}">Allot to class</button>` : ''}${canEdit(kind) ? `<button class="btn sm" data-cedit="${esc(i.id)}">Edit</button><button class="btn sm del" data-cdel="${esc(i.id)}">Delete</button>` : ''}</div></td></tr>`; }).join('')}</tbody></table></div>`;
  };
  const editorHtml = () => { const e = editing; const M = e.kind === 'microproject';
    return `<form class="card stack" id="ceForm" novalidate><h2>${e.id ? 'Edit' : 'Add'} ${M ? 'micro project' : 'assignment'}</h2>
      <div class="grid3"><label class="f"><span class="req">Number</span><input type="number" id="ceNo" min="1" value="${esc(String(e.no ?? ''))}"></label><label class="f"><span class="req">Default marks</span><input type="number" id="ceMarks" min="1" max="100" value="${esc(String(e.marks ?? KINDS[e.kind].marks))}"></label></div>
      ${M ? '' : `<div class="grid2"><label class="f">Start: opens for students (optional)<input type="datetime-local" id="ceOpen" value="${e.openAt ? toLocalInput(e.openAt) : ''}"></label><label class="f">End: submission deadline (optional)<input type="datetime-local" id="ceDue" value="${esc(dueInput(e))}"></label></div>`}
      ${M ? '' : '<p class="small muted hint" style="margin:0">If you set the start and end, they are filled in when a teacher allots this assignment; the teacher can still change it. Leave it empty to let each teacher decide.</p>'}
      <label class="f"><span class="req">Title</span><input type="text" id="ceTitle" maxlength="400" value="${esc(e.title || '')}"></label>
      <label class="f">Description / questions for students<textarea id="ceDesc" rows="5" maxlength="8000">${esc(e.description || '')}</textarea></label>
      <div class="row">${Object.keys(CO).map(c => `<label class="row small" title="${esc(CO[c])}"><input type="checkbox" data-ceco="${c}" ${(e.co || []).includes(c) ? 'checked' : ''}> ${c}</label>`).join('')}</div>
      ${(e.attachments || []).length ? `<ul class="attlist">${e.attachments.map(f => `<li><span class="attname">${esc(f.name)}</span><span class="small muted">${esc(fmtSize(f.size))}</span><span class="row"><button type="button" class="btn sm del" data-cerm="${esc(f.id)}">Remove</button></span></li>`).join('')}</ul>` : ''}
      <div class="grid2"><label class="f">Upload files: question paper, guidelines, format (up to ${MAX_FILES} files, 5 MB each)<input type="file" id="ceFiles" multiple accept="${FILE_ACCEPT}"></label><label class="f">Links, one per line<textarea id="ceLinks" rows="2" placeholder="https://drive.google.com/…">${esc((e.links || []).join('\n'))}</textarea></label></div>
      <div class="verdict bad" id="ceErr" hidden></div>
      <div class="row"><button class="btn primary" type="submit" id="ceSave">Save</button><button class="btn ghost" type="button" id="ceCancel">Cancel</button></div></form>`; };
  const addBtn = kind => `<div class="row"><button class="btn primary" data-ceadd="${kind}">+ Add ${kind === 'assignment' ? 'assignment' : 'micro project'}</button></div>`; // at the end of each list
  const render = () => {
    main.innerHTML = `<div class="wrap"><header class="vhead"><div class="eyebrow"><span>${admin ? 'Administration' : 'Teaching'}</span></div><h1>Assignment and micro-project list</h1>
      <p class="lede hint">${admin ? 'Upload Assignment 1 to ' + ASSIGNMENTS_PLANNED + ' as you give them, and the micro projects, with question papers and guideline files. You can set the start and end for each assignment, or leave it to the teachers. Teachers see this list and allot assignments to their class and micro projects to student groups.' : 'Assignments: use <b>Allot to class</b> to give one to your students (' + esc(PROG) + '). Only the admin adds or edits assignments. Micro projects: add, edit or delete them here (all teachers share this list), then give each group its micro project under <a href="#groups">Groups</a> and allot it from <a href="#assign">Allot activity</a>.'}</p>
      ${admin ? `<div class="row"><button class="btn primary" data-ceadd="assignment">Add assignment</button><button class="btn primary" data-ceadd="microproject">Add micro project</button>${CATALOG_ITEMS.length ? `<button class="btn del" id="ceClear">Delete all ${CATALOG_ITEMS.length} items</button>` : ''}</div>` : ''}</header>
      ${editing ? editorHtml() : offer ? offerHtml() : ''}
      ${sec('Individual activity', (n => admin ? `Assignments · ${n <= ASSIGNMENTS_PLANNED ? n + ' of ' + ASSIGNMENTS_PLANNED : n} uploaded` : `Assignments · ${n}`)(CATALOG_ITEMS.filter(i => i.kind === 'assignment').length), table('assignment') + (canEdit('assignment') ? addBtn('assignment') : '')) + sec('Group activity', `Micro projects · ${CATALOG_ITEMS.filter(i => i.kind === 'microproject').length}`, table('microproject') + addBtn('microproject'))}</div>`;
    if ($('#mpReplace')) twoStep($('#mpReplace'), 'Confirm: replace the list', async () => {
      const b = $('#mpReplace'); await replaceMpList((n, of) => { b.textContent = `Saving ${n} of ${of}…`; }); await refreshGroups(); offer = false; render(); toast('The micro-project list is replaced. Teachers can see it now.');
    });
    $$('[data-allot]').forEach(b => b.onclick = () => { assignPrefill = 'cat:' + b.dataset.allot; location.hash = '#assign'; });
    const blank = kind => ({id: null, kind, no: (Math.max(0, ...CATALOG_ITEMS.filter(i => i.kind === kind).map(i => +i.no || 0)) + 1), title: '', description: '', co: [], marks: KINDS[kind].marks, lab: '', attachments: [], links: []});
    $$('[data-ceadd]').forEach(b => b.onclick = () => { editing = blank(b.dataset.ceadd); removed = []; render(); $('#ceForm').scrollIntoView({block: 'start'}); });
    $$('[data-cedit]').forEach(b => b.onclick = () => { const i = CATALOG_ITEMS.find(x => x.id === b.dataset.cedit); editing = {...i, attachments: [...(i.attachments || [])], links: [...(i.links || [])]}; removed = []; render(); $('#ceForm').scrollIntoView({block: 'start'}); });
    $$('[data-cdel]').forEach(b => twoStep(b, 'Confirm delete', async () => {
      const used = (await RAW.listGroups()).filter(g => mpId(g.mp) === b.dataset.cdel); // read again: another teacher may have just allotted it
      if (used.length) throw {message: 'Not deleted: allotted to ' + used.map(g => g.name).join(', ') + '. Give the group another micro project first, under Groups.'};
      await API.deleteCatalog(b.dataset.cdel); await refreshCatalog(); toast('Removed from the list. Activities already allotted are not affected.'); render(); }));
    if ($('#ceClear')) twoStep($('#ceClear'), `Confirm: delete all ${CATALOG_ITEMS.length} assignments and micro projects`, async () => {
      const ids = CATALOG_ITEMS.map(i => i.id); let n = 0;
      for (const id of ids) { $('#ceClear').textContent = `Deleting ${++n} of ${ids.length}…`; await API.deleteCatalog(id); }
      await refreshCatalog(); toast('The list is empty. Add your own assignments and micro projects.'); render();
    });
    if (!editing) return;
    $$('[data-cerm]').forEach(b => b.onclick = () => { removed.push(b.dataset.cerm); keep(); editing.attachments = editing.attachments.filter(f => f.id !== b.dataset.cerm); render(); });
    const keep = () => { editing.no = $('#ceNo').value; editing.marks = $('#ceMarks').value; editing.title = $('#ceTitle').value; editing.description = $('#ceDesc').value; editing.co = $$('[data-ceco]').filter(c => c.checked).map(c => c.dataset.ceco); editing.links = parseLinks($('#ceLinks').value); if ($('#ceDue')) { const w = readWindow($('#ceOpen').value, $('#ceDue').value, true); editing.windowError = w.error || ''; if (!w.error) Object.assign(editing, w); } };
    $('#ceCancel').onclick = () => { editing = null; render(); };
    $('#ceForm').addEventListener('submit', async ev => {
      ev.preventDefault(); keep(); const err = $('#ceErr'); const fail = m => { err.textContent = m; err.hidden = false; };
      if (!editing.title.trim()) return fail('Enter a title.');
      const plain = t => String(t).toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ''), twin = CATALOG_ITEMS.find(i => i.kind === editing.kind && i.id !== editing.id && plain(i.title) === plain(editing.title));
      if (twin) return fail('This is already in the list as number ' + twin.no + '.');
      if (!(+editing.no >= 1)) return fail('Enter a number of 1 or more.');
      if (!(+editing.marks >= 1 && +editing.marks <= 100)) return fail('Default marks must be between 1 and 100.');
      if (!editing.co.length) return fail('Tick at least one course outcome.');
      if (editing.windowError) return fail(editing.windowError);
      const bad = editing.links.find(l => !safeUrl(l)); if (bad) return fail('This link does not start with https:// : ' + bad);
      const files = [...$('#ceFiles').files]; const fe = checkFiles(files, editing.attachments.length); if (fe) return fail(fe);
      const b = $('#ceSave'); b.disabled = true;
      try {
        const up = files.length ? await uploadAll(files, t => { b.textContent = t; }) : [];
        const data = {kind: editing.kind, no: +editing.no, title: editing.title.trim(), description: editing.description.trim(), co: editing.co, marks: +editing.marks, ...(editing.kind === 'assignment' ? {openAt: editing.openAt || 0, dueAt: editing.dueAt || 0, due: editing.due || ''} : {due: ''}), lab: '', attachments: [...editing.attachments, ...up], links: editing.links, updatedAt: Date.now(), createdAt: editing.createdAt || Date.now()};
        await API.saveCatalog(editing.id, data); if (removed.length) await API.deleteFiles(removed).catch(() => {});
        await refreshCatalog(); toast('Saved. Teachers can see it now.'); editing = null; render();
      } catch (er) { fail(errMsg(er)); b.disabled = false; b.textContent = 'Save'; }
    });
  };
  render();
}

/* ---------- Marksheet data ---------- */
/* the activities allotted to student u, with u's submission (own, or the group's for a micro-project) */
function marksheetFor(u, as, subs) {
  const g = myGroup(u);
  const items = as.filter(a => targets(a, u)).map(a => {
    const s = kindOf(a) === 'microproject' ? (g ? subs.find(x => x.id === a.id + '_' + g.id) : null) : subs.find(x => x.assignmentId === a.id && x.studentId === u.uid);
    const kind = kindOf(a), marks = marksOf(a, s, u.uid);
    return {a, s, kind, graded: marks !== null, marks, max: +a.maxMarks || 0, late: isLate(a, s), att: kind === 'microproject' ? attOf(a, u.uid) : null, sub: kind === 'microproject' ? subOf(a, s, u.uid) : null};
  }).sort((x, y) => String(x.a.due).localeCompare(String(y.a.due)) || x.a.createdAt - y.a.createdAt);
  const by = k => items.filter(i => i.kind === k);
  const sum = list => ({count: list.length, submitted: list.filter(i => i.s && i.s.status !== 'returned').length, graded: list.filter(i => i.graded).length, max: list.reduce((n, i) => n + i.max, 0), got: list.reduce((n, i) => n + (i.graded ? i.marks : 0), 0)});
  const tools = {}; items.forEach(i => (i.s?.aiTools || []).forEach(t => tools[t] = (tools[t] || 0) + 1));
  const totals = {microproject: sum(by('microproject')), assignment: sum(by('assignment')), course: sum(by('course')), all: sum(items)};
  return {u, g, items, mp: by('microproject'), asg: by('assignment'), crs: by('course'), totals, conv: convert(totals), tools};
}
/* SLA marks scheme: micro-project 20 + assignments 15 + online course 15 = 50, converted to out of 25.
   Each category is scaled: marks obtained ÷ maximum marks of the activities allotted in it × its weight
   (so five assignments of 15 each together count for 15). Not-yet-evaluated work counts 0. */
const ASSIGNMENTS_PLANNED = 5;
const SCHEME = {microproject: 20, assignment: 15, course: 15}, SCHEME_TOTAL = 50, FINAL_OUT_OF = 25;
const r2 = n => Math.round(n * 100 + 1e-9) / 100;
function convert(T) {
  const c = {}; let t = 0;
  for (const k of Object.keys(SCHEME)) { c[k] = T[k].max ? r2(T[k].got / T[k].max * SCHEME[k]) : 0; t += c[k]; }
  c.total = r2(t); c.finalExact = r2(t / SCHEME_TOTAL * FINAL_OUT_OF); c.final = Math.round(t / SCHEME_TOTAL * FINAL_OUT_OF + 1e-9);
  return c;
}
const schemeText = `Micro-project ${SCHEME.microproject} + Assignments ${SCHEME.assignment} + Online course ${SCHEME.course} = ${SCHEME_TOTAL}, converted to out of ${FINAL_OUT_OF}`;
const statusWord = i => i.graded ? 'Evaluated' : i.s?.status === 'returned' ? 'Returned' : i.s?.status === 'submitted' || i.s?.status === 'graded' ? 'Submitted' : (overdue(i.a) ? 'Not submitted' : notOpen(i.a) ? 'Not open yet' : 'Pending');
const marksCell = i => i.graded ? `${i.marks}/${i.max}` : `-/${i.max}`;
/* micro-project parts for one student: sessions attended, attendance marks, submission marks */
const mpParts = i => [i.att ? attText(i.att) : '-', i.att?.total ? `${i.att.marks}/${attMax(i.a)}` : `-/${attMax(i.a)}`, i.sub !== null ? `${i.sub}/${subMax(i.a)}` : `-/${subMax(i.a)}`];
const pct = t => t.max ? Math.round(t.got / t.max * 1000) / 10 : null;
async function loadMarkData() {
  await refreshGroups();
  if (isStaff(ME)) { const [as, subs, users] = await Promise.all([API.listAssignments(), API.listSubmissions(), API.listUsers()]); return {as, subs, users}; }
  const [as, ind, grp] = await Promise.all([API.listAssignments(), API.listSubmissions({studentId: ME.uid}), API.listSubmissions({member: ME.uid})]);
  return {as, subs: [...ind, ...grp], users: [ME]};
}

/* ---------- Marksheet page (student's own, or any student for staff) ---------- */
async function marksheetView(main, uid) {
  loading(main, 'the marksheet'); const D = await loadMarkData();
  const u = uid ? D.users.find(x => x.uid === uid) : ME;
  if (!u) { main.innerHTML = `<div class="wrap"><div class="empty">Student not found. <a href="#students">Back to students</a></div></div>`; return; }
  const M = marksheetFor(u, D.as, D.subs); const T = M.totals;
  const tbl = (list, cols, row) => list.length ? `<div class="tw"><table class="t"><thead><tr>${cols.map(c => `<th${/Marks/.test(c) ? ' class="num"' : ''}>${c}</th>`).join('')}</tr></thead><tbody>${list.map(row).join('')}</tbody></table></div>` : '<div class="empty">None allotted.</div>';
  const st = i => `<span class="chip ${i.graded ? 'ok' : i.s?.status === 'returned' || statusWord(i) === 'Not submitted' ? 'bad' : i.s ? 'key' : ''}">${statusWord(i)}</span>${i.late ? ' <span class="chip bad">Late</span>' : ''}`;
  main.innerHTML = `<div class="wrap">
    <header class="vhead"><div class="eyebrow">${uid ? '<a href="#students">Students and marksheets</a><span>›</span>' : '<span>My marksheet</span>'}${roleChip('student')}</div><h1>${esc(u.name || '')}</h1>
      <p class="lede">${u.roll ? 'Roll ' + esc(u.roll) + ' · ' : ''}${u.enrol ? 'Enrolment No. ' + esc(u.enrol) + ' · ' : ''}${u.batch ? esc(batchText(u.batch)) + ' · ' : ''}${M.g ? esc(M.g.name) : 'Not in a group'}</p>
      <div class="row"><button class="btn primary" id="msPrint">Print marksheet</button><button class="btn" id="msPdf">Download PDF</button></div></header>
    <div class="stats"><div class="stat"><b>${M.conv.final}/${FINAL_OUT_OF}</b><span>Final marks</span></div><div class="stat"><b>${M.conv.total}/${SCHEME_TOTAL}</b><span>Total before conversion</span></div><div class="stat"><b>${T.all.submitted}/${T.all.count}</b><span>Activities submitted</span></div><div class="stat"><b>${T.all.submitted - T.all.graded}</b><span>Awaiting evaluation</span></div></div>
    ${sec('Group activity', 'Micro-project', `${M.g ? `<p class="small">${esc(M.g.name)} · ${esc(groupMpText(mpShown(M.g, M.mp.length), 140))}</p>` : ''}${tbl(M.mp, ['Activity', 'Deadline', 'Status', 'AI used', 'Sessions attended', 'Attendance Marks', 'Submission Marks', 'Total Marks'], i => { const [ses, am, sm] = mpParts(i); return `<tr><td>${esc(actTitle(i.a, M.g))}</td><td class="small">${esc(fmtDue(i.a))}</td><td>${st(i)}</td><td class="small">${esc(aiText(i.s))}</td><td class="small">${esc(ses)}</td><td class="num">${esc(am)}</td><td class="num">${esc(sm)}</td><td class="num"><b>${marksCell(i)}</b></td></tr>`; })}
      <p class="small muted hint">The micro project is a group activity, but each member is marked individually: marks for the practical sessions attended plus the marks for their part in the group's submission.</p>`)}
    ${sec('Individual activity', 'Assignments', tbl(M.asg, ['Assignment', 'COs', 'Deadline', 'Status', 'AI used', 'Marks'], i => `<tr><td>${esc(i.a.title)}</td><td>${coChips(i.a.co)}</td><td class="small">${esc(fmtDue(i.a))}</td><td>${st(i)}</td><td class="small">${esc(aiText(i.s))}</td><td class="num">${marksCell(i)}</td></tr>`))}
    ${sec('Individual activity', 'Online courses', tbl(M.crs, ['Activity', 'Course and platform', 'Certificate', 'Status', 'Marks'], i => `<tr><td>${esc(i.a.title)}</td><td class="small">${i.s ? esc((i.s.courseName || '') + (i.s.platform ? ' · ' + i.s.platform : '')) : '—'}</td><td class="small">${i.s && safeUrl(i.s.certUrl) ? `<a href="${esc(safeUrl(i.s.certUrl))}" target="_blank" rel="noopener noreferrer">View</a>` : esc(i.s?.certId || '—')}</td><td>${st(i)}</td><td class="num">${marksCell(i)}</td></tr>`))}
    ${sec('Summary', 'Marks by category', `<div class="tw"><table class="t"><thead><tr><th>Category</th><th class="num">Activities</th><th class="num">Evaluated</th><th class="num">Marks obtained</th><th class="num">Converted marks</th></tr></thead><tbody>${['microproject', 'assignment', 'course'].map(k => `<tr><td>${KINDS[k].label} <span class="small muted">(${KINDS[k].who.toLowerCase()})</span></td><td class="num">${T[k].count}</td><td class="num">${T[k].graded}</td><td class="num">${T[k].count ? `${T[k].got}/${T[k].max}` : '—'}</td><td class="num">${M.conv[k]}/${SCHEME[k]}</td></tr>`).join('')}
        <tr><td colspan="4"><b>Total</b></td><td class="num"><b>${M.conv.total}/${SCHEME_TOTAL}</b></td></tr>
        <tr><td colspan="4"><b>Final marks</b> <span class="small muted">(total ÷ ${SCHEME_TOTAL / FINAL_OUT_OF}, rounded)</span></td><td class="num"><b>${M.conv.final}/${FINAL_OUT_OF}</b></td></tr></tbody></table></div>
      <p class="small muted hint">${esc(schemeText)}. Each category is scaled from the marks of all activities allotted in it, so several assignments together count for ${SCHEME.assignment}. Work not yet evaluated counts 0 until marks are given.</p>
      <p class="small muted">AI tools declared in submissions: ${Object.keys(M.tools).length ? esc(Object.entries(M.tools).map(([t, n]) => t + ' (' + n + ')').join(', ')) : 'none'}.</p>`)}
  </div>`;
  $('#msPrint').onclick = () => marksheetPDF('student', [u], 'print', D);
  $('#msPdf').onclick = () => marksheetPDF('student', [u], 'download', D);
}

/* ---------- PDF: student marksheets and class marksheet ---------- */
const PDFX = s => String(s ?? '').replace(/[–—]/g, '-').replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/…/g, '...').replace(/→/g, '->').replace(/[^\x09\x0A\x0D\x20-\x7E\xA0-\xFF]/g, '');
const clip = (s, n) => { s = PDFX(s); return s.length > n ? s.slice(0, n - 3) + '...' : s; };
/* mode: 'download' saves a file; 'print' opens the PDF ready to print. Call from a click so the print tab is allowed. */
async function marksheetPDF(kind, list, mode, data) {
  if (!list.length) return toast('Nothing to include.');
  const J = window.jspdf?.jsPDF; if (!J || !J.API?.autoTable) return toast('The PDF library did not load. Check your internet connection and reload the page.');
  const w = mode === 'print' ? window.open('', '_blank') : null;
  if (w) { try { w.document.write('<p style="font:16px system-ui;padding:24px">Preparing the marksheet…</p>'); } catch {} }
  try {
    const D = data || await loadMarkData();
    const doc = new J({unit: 'mm', format: 'a4', orientation: kind === 'class' ? 'landscape' : 'portrait'});
    if (kind === 'class') classSheet(doc, list, D); else list.forEach((u, i) => { if (i) doc.addPage(); studentSheet(doc, marksheetFor(u, D.as, D.subs)); });
    const pages = doc.getNumberOfPages(), W = doc.internal.pageSize.getWidth(), H = doc.internal.pageSize.getHeight();
    for (let p = 1; p <= pages; p++) { doc.setPage(p); doc.setFontSize(7.5); doc.setTextColor(120); doc.text(PDFX(`Generated ${new Date().toLocaleString()} by ${ME.name || ME.email} · MAN-SLA`), 14, H - 7); doc.text(`Page ${p} of ${pages}`, W - 14, H - 7, {align: 'right'}); }
    const one = kind === 'class' ? 'class-' + (store.get('batchFilter', '') || 'all') : list.length === 1 ? (list[0].roll ? list[0].roll + '-' : '') + list[0].name : 'students-' + list.length;
    const fname = ('MAN-marksheet-' + (curProg() ? k6ProgName(curProg()) + '-' : '') + one).replace(/[^\w.-]+/g, '-').slice(0, 80) + '.pdf';
    if (mode === 'print') {
      doc.autoPrint(); const url = doc.output('bloburl');
      if (w && !w.closed) w.location.href = url; else if (!window.open(url, '_blank')) { toast('Your browser blocked the print tab, so the PDF was downloaded instead. Open it and print.'); await saveFile(fname, doc.output('blob')); }
    } else await saveFile(fname, doc.output('blob'));
  } catch (e) { console.error(e); if (w && !w.closed) w.close(); toast(errMsg(e)); }
}
function pdfHeader(doc, title) {
  const W = doc.internal.pageSize.getWidth(), C = W / 2;
  doc.setTextColor(20); doc.setFont('helvetica', 'bold'); doc.setFontSize(13);
  doc.text(PDFX(CFG.institute || 'Management (315301)'), C, 15, {align: 'center'});
  doc.setFont('helvetica', 'normal'); doc.setFontSize(10);
  doc.text(PDFX((CFG.institute ? 'Course: Management (315301) · ' : '') + (curProg() ? 'Program: ' + curProg() + ' · ' : '') + 'Self Learning Assessment (SLA)'), C, 21, {align: 'center'});
  doc.setFont('helvetica', 'bold'); doc.setFontSize(12); doc.text(PDFX(title), C, 29, {align: 'center'});
  doc.setDrawColor(14, 107, 120); doc.setLineWidth(0.6); doc.line(14, 32, W - 14, 32);
  return 36;
}
const TBL = {styles: {fontSize: 8.5, cellPadding: 1.6, overflow: 'linebreak', textColor: 20, lineColor: [208, 217, 216], lineWidth: 0.1}, headStyles: {fillColor: [14, 107, 120], textColor: 255, fontStyle: 'bold'}, alternateRowStyles: {fillColor: [241, 244, 243]}, margin: {left: 14, right: 14}};
function pdfSection(doc, y, label) { if (y > doc.internal.pageSize.getHeight() - 35) { doc.addPage(); y = 18; } doc.setFont('helvetica', 'bold'); doc.setFontSize(10.5); doc.setTextColor(14, 107, 120); doc.text(PDFX(label), 14, y + 5); doc.setTextColor(20); return y + 7; }
function pdfInfo(doc, y, pairs) { doc.autoTable({startY: y, body: pairs.map(([k, v]) => [PDFX(k), PDFX(v)]), theme: 'plain', styles: {fontSize: 9, cellPadding: 1.2}, columnStyles: {0: {fontStyle: 'bold', cellWidth: 36}}, margin: {left: 14, right: 14}}); return doc.lastAutoTable.finalY + 2; }
function pdfTable(doc, y, head, body, colStyles = {}, extra = {}) {
  if (!body.length) { doc.setFontSize(9); doc.setTextColor(110); doc.text('None allotted.', 14, y + 4); doc.setTextColor(20); return y + 8; }
  doc.autoTable({...TBL, ...extra, startY: y, head: [head.map(PDFX)], body: body.map(r => r.map(c => typeof c === 'object' && c ? {...c, content: PDFX(c.content)} : PDFX(c))), columnStyles: colStyles});
  return doc.lastAutoTable.finalY + 3;
}
function pdfSignatures(doc, y, labels) {
  const W = doc.internal.pageSize.getWidth(), H = doc.internal.pageSize.getHeight();
  if (y > H - 40) { doc.addPage(); y = 30; } y = Math.max(y + 18, H - 32);
  const w = (W - 28) / labels.length; doc.setFontSize(9); doc.setDrawColor(80); doc.setLineWidth(0.2);
  labels.forEach((l, i) => { const x = 14 + i * w; doc.line(x + 6, y, x + w - 10, y); doc.text(PDFX(l), x + (w - 4) / 2, y + 5, {align: 'center'}); });
}
const subDate = i => i.s?.submittedAt ? fmtDate(isoLocal(new Date(i.s.submittedAt))) + (i.late ? ' (late)' : '') : '-';
function studentSheet(doc, M) {
  const u = M.u, T = M.totals; let y = pdfHeader(doc, 'Marksheet');
  y = pdfInfo(doc, y, [['Student name', u.name || ''], ['Roll number', u.roll || '-'], ['Enrolment No.', u.enrol || '-'], ['Batch', u.batch || '-'], ['Email', u.email || '-'], ['Micro-project group', M.g ? M.g.name + (M.g.memberInfo?.length ? ' (' + M.g.memberInfo.map(m => m.name).join(', ') + ')' : '') : 'Not in a group'], ['Micro project', M.g ? clip(groupMpText(mpShown(M.g, M.mp.length), 400), 220) : '-'], ['Guide', M.g?.guideName || '-']]);
  y = pdfSection(doc, y, 'A. Micro-project (group activity, individual evaluation)');
  y = pdfTable(doc, y, ['#', 'Activity', 'Submitted', 'Status', 'AI tools used', 'Sessions attended', 'Attend. marks', 'Submis. marks', 'Total'], M.mp.map((i, n) => [n + 1, clip(actTitle(i.a, M.g, 200), 90), subDate(i), statusWord(i), clip(aiText(i.s), 40), ...mpParts(i), marksCell(i)]), {0: {cellWidth: 7}, 2: {cellWidth: 22}, 3: {cellWidth: 19}, 4: {cellWidth: 26}, 5: {cellWidth: 18, halign: 'center'}, 6: {cellWidth: 15, halign: 'right'}, 7: {cellWidth: 15, halign: 'right'}, 8: {cellWidth: 15, halign: 'right', fontStyle: 'bold'}});
  y = pdfSection(doc, y, 'B. Assignments (individual activity)');
  y = pdfTable(doc, y, ['#', 'Assignment', 'COs', 'Deadline', 'Submitted', 'Status', 'AI tools used', 'Marks'], M.asg.map((i, n) => [n + 1, clip(i.a.title, 80), (i.a.co || []).join(' '), fmtDate(i.a.due), subDate(i), statusWord(i), clip(aiText(i.s), 45), marksCell(i)]), {0: {cellWidth: 7}, 2: {cellWidth: 15}, 3: {cellWidth: 22}, 4: {cellWidth: 24}, 5: {cellWidth: 20}, 6: {cellWidth: 28}, 7: {cellWidth: 15, halign: 'right'}});
  y = pdfSection(doc, y, 'C. Online courses (individual activity)');
  y = pdfTable(doc, y, ['#', 'Activity', 'Course and platform', 'Completed', 'Certificate', 'Status', 'Marks'], M.crs.map((i, n) => [n + 1, clip(i.a.title, 60), i.s ? clip((i.s.courseName || '') + (i.s.platform ? ' (' + i.s.platform + ')' : ''), 70) : '-', i.s?.completedOn ? fmtDate(i.s.completedOn) : '-', i.s ? clip(i.s.certId || (i.s.certUrl ? 'Link submitted' : '-'), 30) : '-', statusWord(i), marksCell(i)]), {0: {cellWidth: 7}, 3: {cellWidth: 22}, 4: {cellWidth: 26}, 5: {cellWidth: 20}, 6: {cellWidth: 15, halign: 'right'}});
  y = pdfSection(doc, y, 'D. Summary');
  const C = M.conv, B = s => ({content: String(s), styles: {fontStyle: 'bold'}});
  const row = k => [KINDS[k].label + ' (' + KINDS[k].who.toLowerCase() + ')', T[k].count, T[k].graded, T[k].count ? `${T[k].got}/${T[k].max}` : '-', `${C[k]}/${SCHEME[k]}`];
  y = pdfTable(doc, y, ['Category', 'Activities', 'Evaluated', 'Marks obtained', 'Converted marks'], [row('microproject'), row('assignment'), row('course'), [B('Total'), '', '', '', B(`${C.total}/${SCHEME_TOTAL}`)], [B(`Final marks (total / ${SCHEME_TOTAL / FINAL_OUT_OF}, rounded)`), '', '', '', B(`${C.final}/${FINAL_OUT_OF}`)]], {1: {halign: 'right'}, 2: {halign: 'right'}, 3: {halign: 'right'}, 4: {halign: 'right'}});
  doc.setFontSize(10); doc.setFont('helvetica', 'bold'); doc.text(PDFX(`Final marks: ${C.final} out of ${FINAL_OUT_OF}`), 14, y + 3); doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5); doc.setTextColor(90);
  const toolsTxt = Object.keys(M.tools).length ? Object.entries(M.tools).map(([t, n]) => `${t} (${n})`).join(', ') : 'No AI tools declared';
  doc.text(doc.splitTextToSize(PDFX(`Marks scheme: ${schemeText}. AI declaration: ${toolsTxt}. Students declare the AI tools they used, and how, in each submission. Micro-project marks are individual: marks for practical sessions attended plus marks for the student's part in the group submission. Each category is scaled from all activities allotted in it; '-' means not yet evaluated and counts 0.`), 182), 14, y + 9);
  doc.setTextColor(20);
  pdfSignatures(doc, y + 18, ['Student', 'Subject teacher', 'Head of Department']);
}
function classSheet(doc, studs, D) {
  const batch = store.get('batchFilter', '');
  let y = pdfHeader(doc, 'Class Marksheet' + (batch ? ' - ' + batch : ''));
  const order = ['microproject', 'assignment', 'course'];
  const acts = D.as.filter(a => studs.some(u => targets(a, u))).sort((x, z) => order.indexOf(kindOf(x)) - order.indexOf(kindOf(z)) || String(x.due).localeCompare(String(z.due)));
  const cnt = {}; const codes = acts.map(a => { const k = kindOf(a); cnt[k] = (cnt[k] || 0) + 1; return KINDS[k].code + cnt[k]; });
  const head = ['Sr', 'Roll', 'Name', 'Group', ...acts.map((a, i) => codes[i] + ' (' + a.maxMarks + ')'), `MP (${SCHEME.microproject})`, `Asg (${SCHEME.assignment})`, `Course (${SCHEME.course})`, `Total (${SCHEME_TOTAL})`, `Final (${FINAL_OUT_OF})`];
  const body = studs.map((u, n) => { const M = marksheetFor(u, D.as, D.subs), C = M.conv; return [n + 1, u.roll || '', clip(u.name, 28), clip(M.g?.name || '-', 32), ...acts.map(a => { const i = M.items.find(x => x.a.id === a.id); if (!i) return 'NA'; return i.graded ? String(i.marks) : i.s?.status === 'returned' ? 'R' : i.s ? 'S' : (overdue(a) ? 'NS' : '-'); }), String(C.microproject), String(C.assignment), String(C.course), String(C.total), String(C.final)]; });
  const cs = {0: {cellWidth: 8}, 1: {cellWidth: 12}}, e = 4 + acts.length;
  acts.forEach((a, i) => { cs[4 + i] = {halign: 'center'}; }); for (let k = 0; k < 4; k++) cs[e + k] = {halign: 'right'}; cs[e + 4] = {halign: 'right', fontStyle: 'bold'};
  y = pdfTable(doc, y, head, body, cs, {styles: {...TBL.styles, fontSize: acts.length > 10 ? 7 : 8}});
  y = pdfSection(doc, y, 'Activity codes');
  y = pdfTable(doc, y, ['Code', 'Activity', 'Type', 'Deadline', 'Max'], acts.map((a, i) => [codes[i], clip(a.title, 110), KINDS[kindOf(a)].label + ' (' + KINDS[kindOf(a)].who.toLowerCase() + ')', fmtDate(a.due), a.maxMarks]), {0: {cellWidth: 14}, 3: {cellWidth: 26}, 4: {cellWidth: 14, halign: 'right'}});
  doc.setFontSize(8.5); doc.setTextColor(90); doc.text(PDFX('Key: number = marks obtained; S = submitted, not yet evaluated; R = returned for resubmission; NS = not submitted after deadline; - = pending; NA = not allotted.'), 14, y + 3);
  doc.text(PDFX(`Marks scheme: ${schemeText}. Each category is scaled from all activities allotted in it; work not yet evaluated counts 0.`), 14, y + 8); doc.setTextColor(20);
  pdfSignatures(doc, y + 13,['Subject teacher', 'Head of Department']);
}

/* ---------- routes provided by this module ---------- */
async function courseRoute(main, id) {
  const staff = isStaff(ME);
  if (id === 'mplist' || id === 'catalog') {
    if (!staff) { main.innerHTML = `<div class="wrap"><header class="vhead"><div class="eyebrow"><span>Micro project</span></div><h1>Your activities</h1><p class="lede">Your teacher allots assignments to you and one micro project to your group. You can see them under My activities and My group.</p><div class="row"><a class="btn primary" href="#home">My activities</a><a class="btn" href="#mygroup">My group</a></div></header></div>`; return true; }
    currentCtx = 'Assignment and micro-project list'; await catalogView(main); return true;
  }
  if (id === 'k6') {
    if (!staff) { main.innerHTML = `<div class="wrap"><div class="empty">This page is for teachers. <a href="#home">Go to my tasks</a></div></div>`; return true; }
    currentCtx = 'Teacher: MSBTE Format K-6 (SLA marks)'; await k6View(main); return true;
  }
  if (id === 'mygroup') { currentCtx = 'Micro-project group'; await myGroupView(main); return true; }
  if (id === 'marksheet') { currentCtx = 'Student marksheet'; await marksheetView(main, null); return true; }
  if (id === 'groups' || id.startsWith('group-') || id.startsWith('marksheet-') || id.startsWith('sessions-')) {
    if (!staff) { main.innerHTML = `<div class="wrap"><div class="empty">This page is for teachers. <a href="#home">Go to my tasks</a></div></div>`; return true; }
    currentCtx = 'Teacher: groups and marksheets';
    if (id === 'groups') await groupsView(main); else if (id.startsWith('group-')) await groupView(main, id.slice(6)); else if (id.startsWith('sessions-')) { currentCtx = 'Teacher: micro-project practical sessions and attendance'; await sessionsView(main, id.slice(9)); } else await marksheetView(main, id.slice(10));
    return true;
  }
  return false;
}
