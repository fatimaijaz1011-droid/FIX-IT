/* =========================================================
   FixIt – Supabase connection
   The anon key is meant to be public. Data is protected by
   Row Level Security rules inside Supabase.
   Never put the "service_role" or "secret" key in this file.
   ========================================================= */
const SUPABASE_URL = "https://oqvepltmcpabampwtujb.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9xdmVwbHRtY3BhYmFtcHd0dWpiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTcyMzYxMjksImV4cCI6MjExMjgxMjEyOX0.ci2esnKfjQTdwB3jGTBe1_dO2IgJhkp8Cqynge4Buvg";

/* give up after 15 seconds instead of leaving a button spinning forever */
const timedFetch = (url, options = {}) => {
  const stop = new AbortController();
  const timer = setTimeout(() => stop.abort(), 15000);
  return fetch(url, { ...options, signal: stop.signal }).finally(() => clearTimeout(timer));
};
const sb = window.supabase
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, { global: { fetch: timedFetch } })
  : null;
const log = (...args) => console.log("[FixIt]", ...args);

/* Repair guides are loaded from the "guides" table (see loadGuides). */
let GUIDES = [], guidesError = "";

/* Terms that mean the repair could involve electricity or gas.
   FixIt does NOT give guides for these – users are told to call a specialist. */
const DANGER_WORDS = [
  "electric", "electrical", "electricity", "socket", "outlet", "wiring", "wire", "wires",
  "fuse", "breaker", "circuit", "spark", "sparks", "voltage", "power cable",
  "gas", "cylinder", "gas leak", "stove gas", "geyser", "heater", "burner", "oven",
  "switchboard", "short circuit", "shock", "ac unit", "air conditioner"
];

/* Types of helpers. People, numbers and photos are added on the Contacts page. */
const HELPER_TYPES = {
  glass: "🪟 Glass worker", electrician: "💡 Electrician", gas: "🔥 Gas technician",
  plumber: "🚰 Plumber", carpenter: "🪚 Carpenter", handyman: "🛠️ General repair"
};

let CATEGORIES = ["All"];


/* =========================================================
   FixIt – script.js  (single-page app, no framework)
   Sections: 1) Core  2) Router  3) Views
   DATABASE: Supabase (accounts, guides, favourites, history,
   progress, scan limit, contacts and test payments).
   ========================================================= */

/* ===================== 1) CORE ===================== */
const PREFIX = "fixit_";
const FREE_DAILY_SCANS = 3;

const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const today = () => new Date().toLocaleDateString("en-CA");   // local YYYY-MM-DD

/* ---------- database helpers ---------- */
let ME = null, HELPER_LIST = [];
const defaultData = () => ({ favs: [], history: [], scans: { date: today(), count: 0 }, progress: {} });
let DATA = defaultData();

/* run a Supabase query: return the data, or log and throw the error */
async function run(query, what) {
  const { data, error } = await query;
  if (error) { console.error("[FixIt] " + what + " failed:", error); throw error; }
  log(what + " ✓");
  return data;
}
function friendly(error) {
  const m = error?.message || String(error);
  if (/failed to fetch|networkerror|abort|load failed/i.test(m)) return "Cannot reach the database. Check your internet and try again.";
  if (/invalid login credentials/i.test(m)) return "Wrong email or password.";
  if (/email not confirmed/i.test(m)) return "Please open the confirmation link we emailed you, then log in.";
  if (/already registered/i.test(m)) return "An account with this email already exists.";
  if (/rate limit/i.test(m)) return "Too many attempts. Please wait a few minutes and try again.";
  return m;
}
/* show a loading state on a button and block double clicks while saving */
async function busy(btn, label, work) {
  if (btn.disabled) return;
  const old = btn.innerHTML;
  btn.disabled = true;
  btn.innerHTML = (btn.classList.contains("btn-primary") ? '<span class="spinner"></span> ' : "") + label;
  try { return await work(); }
  finally { btn.disabled = false; btn.innerHTML = old; }
}

/* ---------- loading data ---------- */
async function loadGuides() {
  try {
    const rows = await run(sb.from("guides").select("*").order("sort_order"), "Load guides");
    GUIDES = rows.map(r => ({ ...r, video: r.video_query, premium: r.is_premium }));
    CATEGORIES = ["All", ...new Set(GUIDES.map(g => g.category))];
    guidesError = GUIDES.length ? "" : "No guides were found in the database.";
  } catch (e) { guidesError = friendly(e); }
}
const mapHistory = h => ({ id: h.id, guideId: h.guide_id, date: h.created_at, note: h.note, thumb: h.thumb, confidence: h.confidence, via: h.via });
async function loadContacts() {
  HELPER_LIST = await run(sb.from("contacts").select("*").order("created_at"), "Load contacts");
}
async function loadUser() {
  const { data: { session } } = await sb.auth.getSession();
  if (!session) { ME = null; DATA = defaultData(); return; }
  const id = session.user.id;
  const [profile, favs, history, scans, progress] = await Promise.all([
    run(sb.from("profiles").select("*").eq("id", id).maybeSingle(), "Load profile"),
    run(sb.from("favourites").select("guide_id").eq("user_id", id).order("created_at"), "Load favourites"),
    run(sb.from("repair_history").select("*").eq("user_id", id).order("created_at", { ascending: false }).limit(30), "Load history"),
    run(sb.from("scan_usage").select("scan_date,count").eq("user_id", id).eq("scan_date", today()).maybeSingle(), "Load scan count"),
    run(sb.from("guide_progress").select("guide_id,done_steps").eq("user_id", id), "Load progress")
  ]);
  if (!profile) { await sb.auth.signOut({ scope: "local" }); ME = null; DATA = defaultData(); return; }
  ME = profile;
  DATA = {
    favs: favs.map(f => f.guide_id),
    history: history.map(mapHistory),
    scans: { date: today(), count: scans?.count || 0 },
    progress: Object.fromEntries(progress.map(p => [p.guide_id, p.done_steps]))
  };
  if (ME.theme) setTheme(ME.theme);
}
const currentUser = () => ME && { name: ME.name, email: ME.email, plan: ME.plan, created: ME.created_at };
const getData = () => DATA;

/* ---------- accounts (Supabase Auth stores passwords securely) ---------- */
async function signup(name, email, password) {
  try {
    const { data, error } = await sb.auth.signUp({
      email: email.trim().toLowerCase(), password,
      options: { data: { name: name.trim() }, emailRedirectTo: location.origin + location.pathname }
    });
    if (error) throw error;
    if (data.user && data.user.identities?.length === 0) return { ok: false, error: "An account with this email already exists." };
    if (!data.session) return { ok: true, confirm: true };   // "Confirm email" is switched on in Supabase
    await loadUser();
    return { ok: true };
  } catch (e) { console.error("[FixIt] Sign up failed:", e); return { ok: false, error: friendly(e) }; }
}
async function login(email, password) {
  try {
    const { error } = await sb.auth.signInWithPassword({ email: email.trim().toLowerCase(), password });
    if (error) throw error;
    await loadUser();
    return { ok: true };
  } catch (e) { console.error("[FixIt] Log in failed:", e); return { ok: false, error: friendly(e) }; }
}
function forgetUser() { ME = null; DATA = defaultData(); }
async function logout() {
  try {
    await saving;
    const { error } = await sb.auth.signOut();
    if (error) throw error;
    forgetUser(); go("/"); route(); toast("You are logged out");
  } catch (e) { console.error("[FixIt] Log out failed:", e); toast(friendly(e), "warn"); }
}
async function updateUser(patch) {
  if (!ME) return;
  if (patch.name) await run(sb.from("profiles").update({ name: patch.name }).eq("id", ME.id).select().single(), "Save name");
  else if (patch.plan === "premium") await run(sb.rpc("upgrade_to_premium", { p_plan: patch.premiumPlan }), "Activate Premium");
  else await run(sb.rpc("cancel_premium"), "Cancel Premium");
  ME = await run(sb.from("profiles").select("*").eq("id", ME.id).single(), "Refresh profile");
}
async function deleteAccount() {
  await saving;
  await run(sb.rpc("delete_my_account"), "Delete account");
  await sb.auth.signOut({ scope: "local" });
  forgetUser();
}

/* ---------- plan, scans, favourites, history ---------- */
const isPremium = () => currentUser()?.plan === "premium";
function scansLeft() {
  if (isPremium()) return Infinity;
  const d = getData();
  return d.scans.date !== today() ? FREE_DAILY_SCANS : Math.max(0, FREE_DAILY_SCANS - d.scans.count);
}
/* the database counts the scan and refuses a 4th free one */
async function useScan() {
  const count = await run(sb.rpc("use_scan", { p_day: today() }), "Count photo scan");
  DATA.scans = { date: today(), count };
}
const isFav = id => getData().favs.includes(id);
async function toggleFav(id) {
  if (isFav(id)) {
    await run(sb.from("favourites").delete().eq("user_id", ME.id).eq("guide_id", id), "Remove favourite");
    DATA.favs = DATA.favs.filter(x => x !== id);
    return false;
  }
  const { error } = await sb.from("favourites").insert({ guide_id: id });
  if (error && error.code !== "23505") { console.error("[FixIt] Save favourite failed:", error); throw error; }   // 23505 = already saved
  log("Save favourite ✓");
  DATA.favs = [...DATA.favs, id];
  return true;
}
async function addHistory(entry) {
  const row = await run(sb.from("repair_history").insert({
    guide_id: entry.guideId, note: entry.note, thumb: entry.thumb, confidence: entry.confidence, via: entry.via
  }).select().single(), "Save repair to history");
  DATA.history = [mapHistory(row), ...DATA.history].slice(0, 30);
}

/* ---------- theme (dark mode) ---------- */
const getTheme = () => document.documentElement.dataset.theme || "light";
function setTheme(t) {
  document.documentElement.dataset.theme = t;
  try { localStorage.setItem(PREFIX + "theme", t); } catch (e) { }
  const b = $("#theme-toggle"); if (b) { b.textContent = t === "dark" ? "☀️" : "🌙"; b.setAttribute("aria-label", t === "dark" ? "Switch to light mode" : "Switch to dark mode"); }
  const s = $("#setting-dark"); if (s) s.checked = t === "dark";
}

async function chooseTheme(t) {
  setTheme(t);
  if (!ME) return;
  try {
    await run(sb.from("profiles").update({ theme: t }).eq("id", ME.id), "Save theme");
    ME.theme = t;
  } catch (e) { toast("Theme changed here, but not saved to your account.", "warn"); }
}

/* ---------- toast ---------- */
function toast(msg, type = "ok") {
  const box = $("#toasts");
  const t = document.createElement("div");
  t.className = "toast " + type; t.textContent = msg; box.appendChild(t);
  setTimeout(() => { t.classList.add("out"); setTimeout(() => t.remove(), 300); }, 3200);
}

/* ---------- navigation helpers ---------- */
const go = p => { location.hash = "#" + p; };                 // go("/repair")
const curPath = () => location.hash.slice(1) || "/";
function requireLogin() {
  if (!currentUser()) { go("/login?next=" + encodeURIComponent(curPath())); return false; }
  return true;
}

/* ---------- shared UI: guide card ---------- */
function guideCard(g) {
  const fav = currentUser() && isFav(g.id);
  return `
    <article class="card guide-card">
      <div class="gc-top"><span class="gc-icon">${g.icon}</span>
        <button class="fav-btn ${fav ? "on" : ""}" data-fav="${g.id}" aria-label="Save guide" title="Save guide">${fav ? "♥" : "♡"}</button></div>
      <div class="tags"><span class="tag">${esc(g.category)}</span><span class="tag tag-${g.difficulty.toLowerCase()}">${g.difficulty}</span>${g.premium ? '<span class="tag tag-premium">⭐ Premium</span>' : ""}</div>
      <h3><a href="#/guide/${g.id}">${esc(g.title)}</a></h3>
      <p class="muted">${esc(g.summary)}</p>
      <div class="gc-foot"><span>⏱ ${esc(g.time)}</span><a href="#/guide/${g.id}">Open guide →</a></div>
    </article>`;
}

/* ---------- header (updates on every page change) ---------- */
function updateChrome(name) {
  const active = name === "guide" ? "guides" : name;
  $$("#main-nav a").forEach(a => a.dataset.route === active ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  const u = currentUser();
  $("#acct").innerHTML = u
    ? `<a class="btn btn-ghost btn-sm" href="#/profile">👤 ${esc(u.name.split(" ")[0])}${u.plan === "premium" ? " ⭐" : ""}</a>`
    : `<a class="btn btn-primary btn-sm" href="#/login">Log in</a>`;
}

/* ===================== 2) ROUTER ===================== */
let curView = "home";
const TITLES = { home: "FixIt – Photo-Based Home Repair Guides", repair: "Fix Something – FixIt", guides: "Repair Guides – FixIt", guide: "Repair Guide – FixIt", login: "Log in or Sign up – FixIt", profile: "My Profile – FixIt", premium: "Premium Plan – FixIt", about: "About the Project – FixIt", contacts: "Contacts – FixIt" };
const INIT = {};   // view name -> function(arg, params) filled in below

function route() {
  const [pathPart, qs = ""] = location.hash.replace(/^#\/?/, "").split("?");
  const parts = pathPart.split("/").filter(Boolean);
  let name = parts[0] || "home";
  if (!TITLES[name]) name = "home";
  curView = name;
  $$(".view").forEach(v => v.hidden = v.id !== "view-" + name);
  document.title = TITLES[name];
  $("#main-nav").classList.remove("open"); $("#menu-toggle").setAttribute("aria-expanded", "false");
  updateChrome(name);
  window.scrollTo(0, 0);
  INIT[name]?.(parts[1], new URLSearchParams(qs));
}

/* ===================== 3) VIEWS ===================== */

/* ---------- Home ---------- */
INIT.home = () => { $("#n-guides").textContent = GUIDES.length; };

/* ---------- About ---------- */
INIT.about = () => { };

/* ---------- Tabs helper (used by repair, login, profile) ---------- */
function bindTabs(viewId, onChange) {
  $$(`#${viewId} .tab-btn`).forEach(b => b.addEventListener("click", () => selectTab(viewId, b.dataset.tab, onChange)));
}
function selectTab(viewId, tab, onChange) {
  $$(`#${viewId} .tab-btn`).forEach(x => x.setAttribute("aria-selected", x.dataset.tab === tab));
  $$(`#${viewId} .tab-panel`).forEach(p => p.hidden = p.id !== tab);
  onChange?.(tab);
}

/* ---------- Repair: photo upload, problem detection, search ----------
   1. MobileNet (TensorFlow.js, loaded from a CDN) looks at the photo.
   2. Its labels + the user's note + the file name are matched against
      the guide keywords in GUIDES.
   3. If MobileNet can't load (offline) matching still uses note/file name.
   To use a bigger service (Google Vision, Clarifai...) replace
   getLabels() with a fetch() to your back end.                         */
let photoFile = null, photoThumb = "";

bindTabs("view-repair");
const drop = $("#drop"), photoInput = $("#photo");
drop.addEventListener("click", () => photoInput.click());
drop.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); photoInput.click(); } });
["dragenter", "dragover"].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.add("over"); }));
["dragleave", "drop"].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.remove("over"); }));
drop.addEventListener("drop", e => setFile(e.dataTransfer.files[0]));
photoInput.addEventListener("change", () => setFile(photoInput.files[0]));
$("#remove-photo").addEventListener("click", clearFile);

function showQuota() {
  const left = scansLeft();
  $("#quota").innerHTML = left === Infinity
    ? "⭐ Premium: unlimited photo scans"
    : `📷 ${left} of ${FREE_DAILY_SCANS} free scans left today · <a href="#/premium">Go unlimited</a>`;
}
function setFile(f) {
  if (!f) return;
  if (!f.type.startsWith("image/")) return toast("Please choose an image file (JPG, PNG, WEBP).", "warn");
  if (f.size > 8 * 1024 * 1024) return toast("That photo is too big. Max size is 8 MB.", "warn");
  photoFile = f;
  $("#preview").src = URL.createObjectURL(f);
  $("#preview-box").hidden = false; drop.hidden = true;
  $("#analyze").disabled = false; $("#results").hidden = true;
}
function clearFile() {
  photoFile = null; photoThumb = ""; photoInput.value = "";
  $("#preview-box").hidden = true; drop.hidden = false;
  $("#analyze").disabled = true; $("#results").hidden = true;
}
function makeThumb(img, max = 360) {
  const r = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
  const c = document.createElement("canvas");
  c.width = Math.round(img.naturalWidth * r); c.height = Math.round(img.naturalHeight * r);
  c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
  return c.toDataURL("image/jpeg", 0.6);
}
const loadScript = src => new Promise((res, rej) => { const s = document.createElement("script"); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); });
const withTimeout = (p, ms) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), ms))]);

async function getLabels(img) {
  try {
    if (!window.__mobilenet) {
      await withTimeout((async () => {
        await loadScript("https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@4.22.0/dist/tf.min.js");
        await loadScript("https://cdn.jsdelivr.net/npm/@tensorflow-models/mobilenet@2.1.1/dist/mobilenet.min.js");
        window.__mobilenet = await mobilenet.load({ version: 2, alpha: 1.0 });
      })(), 25000);
    }
    const preds = await window.__mobilenet.classify(img, 5);
    return { labels: preds.map(p => ({ name: p.className.toLowerCase(), prob: p.probability })), usedModel: true };
  } catch (e) {
    console.warn("Image model unavailable – using note/file name only.", e);
    return { labels: [], usedModel: false };
  }
}

const isDanger = text => DANGER_WORDS.some(w => new RegExp("\\b" + w + "\\b", "i").test(text));
/* whole-word match, so "tap" does not match "tape" and "net" does not match "cabinet" */
const hasWord = (text, word) => new RegExp("\\b" + word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(s|es|ing|ed|ping|ged|y)?\\b", "i").test(text);
const GENERIC_WORDS = ["broken", "loose", "stuck", "pressure", "head", "door", "window"];

/* ---------- things that cannot be repaired ----------
   To add another example, add one line to UNFIXABLE.
   words = what the item is, damage = what happened to it.            */
const BROKE = "broken|broke|cracked|shattered|smashed|toota|tuta|tooti|tuti";
const UNFIXABLE = [
  { words: "glass|mirror|sheesha|shisha", damage: BROKE, why: "Broken glass needs to be replaced. Do not touch the sharp pieces with bare hands.", help: ["glass"] },
  { words: "plate|cup|mug|bowl|crockery", damage: BROKE, why: "Broken crockery is not safe to use for food or drink again. Please replace it." },
  { words: "bulb|tube light", damage: BROKE + "|fused|dead", why: "A damaged bulb cannot be repaired. Switch off the power and replace it.", help: ["electrician"] },
  { words: "battery", damage: "swollen|leaking|burnt|burst|damaged", why: "A damaged battery can catch fire. Do not charge or open it. Replace it.", help: ["electrician"] },
  { words: "tyre|tire", damage: "burst|shredded", why: "A burst tyre cannot be patched. It needs to be replaced." },
  { words: "plastic|chair|table|bucket|toy", damage: "melted|burnt|burned|crushed|shattered", why: "This damage is too serious to repair. The item needs to be replaced.", help: ["carpenter"] },
  { words: "wood|furniture|door|shelf", damage: "rotten|rotted|termite eaten|burnt|burned", why: "Rotten or burnt wood loses its strength. The damaged part needs to be replaced.", help: ["carpenter"] }
];
const NOT_THE_ITEM = "(?! (door )?(handle|hinge|lock|frame|holder|stand|rack|leg))";
const GLASS_LABELS = ["wine glass", "red wine", "beer glass", "goblet"];
function findUnfixable(text, labels = []) {
  const t = text.toLowerCase().replace(/[-_.]/g, " ").replace(/\s+/g, " ");
  const found = UNFIXABLE.find(u => {
    const item = `\\b(${u.words})s?\\b${NOT_THE_ITEM}`, bad = `\\b(${u.damage})\\b`;
    return new RegExp(`${bad} (\\w+ ){0,2}?${item}|${item} (is |are |has |got )?(completely |totally )?${bad}`).test(t);
  });
  if (found) return found;
  if (/\b(beyond repair|cannot be repaired|completely destroyed|totally destroyed|into pieces)\b/.test(t))
    return { why: "The damage is too serious to repair. The item needs to be replaced." };
  if (labels.length && labels[0].prob > 0.3 && GLASS_LABELS.some(w => labels[0].name.includes(w))) return UNFIXABLE[0];
  return null;
}

/* ---------- contact cards ---------- */
const getHelpers = () => HELPER_LIST;
const isAdmin = () => !!ME?.is_admin;   // Supabase rules enforce this too

function contactCard(h, editable) {
  const type = HELPER_TYPES[h.type] || HELPER_TYPES.handyman;
  return `
    <div class="card contact-card">
      ${h.photo ? `<img class="contact-photo" src="${esc(h.photo)}" alt="Photo of ${esc(h.name)}">` : `<div class="contact-photo">${type.split(" ")[0]}</div>`}
      <h3>${esc(h.name)}</h3>
      <p class="muted">${esc(type)}</p>
      <a class="btn btn-primary btn-sm" href="tel:${esc(h.phone.replace(/[^\d+]/g, ""))}">📞 ${esc(h.phone)}</a>
      ${editable ? `<div class="contact-actions"><button class="btn btn-ghost btn-sm" data-edit="${esc(h.id)}">Edit</button><button class="btn btn-danger btn-sm" data-remove="${esc(h.id)}">Delete</button></div>` : ""}
    </div>`;
}
function helperCards(types) {
  const all = getHelpers();
  const matching = types ? all.filter(h => types.includes(h.type)) : all;
  const list = matching.length ? matching : all;
  return `
    <h3 style="margin-top:1.4rem">📞 Contact someone who can help</h3>
    ${list.length ? `<div class="grid grid-3">${list.map(h => contactCard(h)).join("")}</div>`
      : `<p class="muted">No contacts have been added yet. <a href="#/contacts">Open the Contacts page</a>.</p>`}`;
}
const cannotFix = u => `
  <div class="notice danger">
    <h3>❌ This cannot be fixed</h3>
    <p>${esc(u.why)}</p>
  </div>
  ${helperCards([...(u.help || []), "handyman"])}`;

function scoreGuides(labels, note, fileName) {
  const noteText = (note + " " + fileName.replace(/[-_.]/g, " ")).toLowerCase();
  return GUIDES.map(g => {
    let score = 0, why = [];
    g.keywords.forEach(k => {
      if (hasWord(noteText, k)) { score += 3; why.push(`“${k}” in your note`); }
      labels.forEach(l => { if (hasWord(l.name, k)) { score += 2 + l.prob * 6; why.push(`photo looks like “${l.name.split(",")[0]}”`); } });
    });
    if (g.title.toLowerCase().split(" ").some(w => w.length > 3 && !GENERIC_WORDS.includes(w) && hasWord(noteText, w))) score += 2;
    return { g, score, why: [...new Set(why)].slice(0, 2) };
  }).filter(x => x.score > 0).sort((a, b) => b.score - a.score).slice(0, 3);
}
const confidence = s => Math.min(94, Math.round(38 + s * 6));

$("#analyze").addEventListener("click", async () => {
  if (!photoFile) return;
  const res = $("#results");
  if (!GUIDES.length) return toast(guidesError || "Guides are still loading.", "warn");
  if (scansLeft() <= 0) {
    toast("You used all free scans for today.", "warn");
    res.hidden = false;
    res.innerHTML = `<div class="notice warn"><b>Daily limit reached.</b> Free accounts get ${FREE_DAILY_SCANS} photo scans a day. You can still <button class="link-btn" data-goto="search">search by typing</button> or <a href="#/premium">upgrade to Premium</a>.</div>`;
    return;
  }
  const note = $("#note").value.trim();
  const btn = $("#analyze"); btn.disabled = true; btn.innerHTML = '<span class="spinner"></span> Analysing photo…';
  res.hidden = false; res.innerHTML = '<p class="muted center">Looking at your photo… the first scan may take a few seconds while the image model loads.</p>';
  const img = $("#preview");
  if (!img.complete) await new Promise(r => img.onload = r);
  photoThumb = makeThumb(img);
  const { labels, usedModel } = await getLabels(img);
  try { await useScan(); }
  catch (e) {
    res.innerHTML = `<div class="notice warn"><b>${esc(friendly(e))}</b></div>`;
    return;
  }
  finally { btn.disabled = false; btn.textContent = "🔍 Analyse photo"; }
  showQuota();
  if (isDanger(note + " " + labels.map(l => l.name).join(" "))) return showDanger();
  const lost = findUnfixable(note) || findUnfixable(photoFile.name, labels);
  if (lost) { res.innerHTML = cannotFix(lost); return; }
  showResults(scoreGuides(labels, note, photoFile.name), labels, usedModel);
});

function showDanger() {
  $("#results").innerHTML = `
    <div class="notice danger">
      <h3>⚠️ Please contact a specialist</h3>
      <p>This looks like it may involve <b>electricity or gas</b>. FixIt does not give guides for these repairs because they can cause electric shock, fire or explosions.</p>
      <p>Switch off the supply if it is safe to do so, keep away from the item, and call a qualified electrician or gas technician.</p>
    </div>
    ${helperCards(["electrician", "gas"])}`;
}
function showResults(matches, labels, usedModel) {
  const res = $("#results");
  const seen = usedModel && labels.length
    ? `<p class="muted small">Photo model saw: ${labels.slice(0, 3).map(l => `${esc(l.name.split(",")[0])} (${Math.round(l.prob * 100)}%)`).join(", ")}</p>`
    : (usedModel ? "" : `<p class="muted small">Image model could not load (check your internet) – matching used your note and file name.</p>`);
  if (!matches.length) {
    res.innerHTML = `
      <div class="notice warn"><b>We couldn't tell what this is.</b> Try adding a short note (e.g. “dripping tap”), or choose the closest category below.</div>
      ${seen}
      <div class="chips">${CATEGORIES.slice(1).map(c => `<a class="chip" href="#/guides?cat=${encodeURIComponent(c)}">${esc(c)}</a>`).join("")}</div>
      ${helperCards()}`;
    return;
  }
  res.innerHTML = `
    <h2>We think it might be…</h2>
    <p class="muted">These are <b>suggestions</b>, not a guarantee. Pick the one that matches, or <button class="link-btn" data-goto="search">search manually</button>.</p>
    ${seen}
    <div class="result-list">
      ${matches.map((m, i) => `
        <div class="card result ${i === 0 ? "best" : ""}">
          <div class="gc-icon">${m.g.icon}</div>
          <div class="result-body">
            <h3>${esc(m.g.title)} ${i === 0 ? '<span class="tag tag-best">Best match</span>' : ""}</h3>
            <div class="bar" role="img" aria-label="Match ${confidence(m.score)} percent"><i style="width:${confidence(m.score)}%"></i></div>
            <p class="muted small">${confidence(m.score)}% match · ${esc(m.why.join(" · ") || "keyword match")}</p>
            <p class="small"><b>Possible problem:</b> ${esc(m.g.causes[0])}${m.g.causes[1] ? ", " + esc(m.g.causes[1].toLowerCase()) : ""}…</p>
          </div>
          <button class="btn btn-primary btn-sm" data-pick="${m.g.id}" data-conf="${confidence(m.score)}">Get guide</button>
        </div>`).join("")}
    </div>
    ${helperCards(["handyman"])}`;
}

document.addEventListener("click", async e => {
  const pick = e.target.closest("[data-pick]");
  if (pick) {
    const guideId = pick.dataset.pick;
    await busy(pick, "Saving…", async () => {
      try {
        await addHistory({ guideId, note: $("#note").value.trim(), thumb: photoThumb, confidence: +pick.dataset.conf, via: "photo" });
        toast("Saved to your repair history");
      } catch (ex) { toast("Could not save to history: " + friendly(ex), "warn"); }
      go("/guide/" + guideId);
    });
  }
  const g = e.target.closest("[data-goto]");
  if (g) { selectTab("view-repair", g.dataset.goto); $("#q").focus(); }
});

const FILLER = ["a", "an", "the", "my", "is", "are", "it", "to", "of", "in", "on", "how", "fix", "repair", "broken", "not", "working"];
function searchScore(g, term) {
  const all = term.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
  const words = all.filter(w => !FILLER.includes(w));
  const hay = (g.title + " " + g.category + " " + g.keywords.join(" ") + " " + g.summary).toLowerCase();
  return (words.length ? words : all).filter(w => new RegExp("\\b" + w).test(hay)).length;
}
function runSearch() {
  const term = $("#q").value.trim().toLowerCase();
  const out = $("#search-results");
  if (!term) { out.innerHTML = '<p class="muted">Type something like “leaking tap”, “chair”, “zipper” or “wall hole”.</p>'; return; }
  if (isDanger(term)) { out.innerHTML = `<div class="notice danger"><h3>⚠️ Please contact a specialist</h3><p>Repairs involving electricity or gas are not included in FixIt. Call a qualified electrician or gas technician.</p></div>${helperCards(["electrician", "gas"])}`; return; }
  const lost = findUnfixable(term);
  if (lost) { out.innerHTML = cannotFix(lost); return; }
  const hits = GUIDES.map(g => {
    return { g, s: searchScore(g, term) };
  }).filter(x => x.s > 0).sort((a, b) => b.s - a.s);
  out.innerHTML = hits.length
    ? `<div class="grid grid-3">${hits.map(h => guideCard(h.g)).join("")}</div>`
    : `<div class="notice warn">No guide found for “${esc(term)}”. Try a simpler word, or <a href="#/guides">browse all guides</a>.</div>${helperCards()}`;
}
$("#q").addEventListener("input", runSearch);
$("#search-form").addEventListener("submit", e => { e.preventDefault(); runSearch(); });

INIT.repair = () => {
  if (!requireLogin()) return;
  clearFile(); $("#note").value = ""; $("#q").value = "";
  selectTab("view-repair", "photo-tab");
  showQuota(); runSearch();
};

/* ---------- Guides library ---------- */
let gCat = "All", gQ = "";
function renderChips() {
  $("#chips").innerHTML = CATEGORIES.map(c => `<button class="chip ${c === gCat ? "active" : ""}" data-cat="${esc(c)}">${esc(c)}</button>`).join("");
}
function renderGrid() {
  if (guidesError) {
    $("#count").textContent = "";
    $("#grid").innerHTML = `<div style="grid-column:1/-1" class="notice warn"><b>Could not load the guides.</b> ${esc(guidesError)} Please reload the page.</div>`;
    return;
  }
  const lost = findUnfixable(gQ);
  const list = lost ? [] : GUIDES.filter(g => {
    if (gCat !== "All" && g.category !== gCat) return false;
    return !gQ.trim() || searchScore(g, gQ) > 0;
  });
  $("#count").textContent = `${list.length} guide${list.length === 1 ? "" : "s"}`;
  $("#grid").innerHTML = list.length ? list.map(guideCard).join("") : `<div style="grid-column:1/-1">${lost ? cannotFix(lost) : '<div class="notice warn">No guides match. Try another word or category.</div>' + helperCards()}</div>`;
}
$("#chips").addEventListener("click", e => { const b = e.target.closest("[data-cat]"); if (!b) return; gCat = b.dataset.cat; renderChips(); renderGrid(); });
$("#filter").addEventListener("input", e => { gQ = e.target.value; renderGrid(); });
INIT.guides = (_, params) => {
  gCat = CATEGORIES.includes(params.get("cat")) ? params.get("cat") : "All";
  gQ = ""; $("#filter").value = "";
  renderChips(); renderGrid();
};

/* ---------- Single guide ---------- */
let curGuide = null;
const progKey = id => "progress_" + id;
/* logged in: saved in Supabase. Guests: kept only for this browser tab. */
const getProgress = () => {
  if (ME) return DATA.progress[curGuide.id] || [];
  try { return JSON.parse(sessionStorage.getItem(progKey(curGuide.id))) || []; } catch (e) { return []; }
};
let saving = Promise.resolve();   // saves are sent one after another, in order
const setProgress = a => {
  const id = curGuide.id;
  if (!ME) { try { sessionStorage.setItem(progKey(id), JSON.stringify(a)); } catch (e) { } return; }
  DATA.progress[id] = a;
  saving = saving
    .then(() => run(sb.from("guide_progress").upsert({ guide_id: id, done_steps: a }, { onConflict: "user_id,guide_id" }), "Save progress"))
    .catch(e => toast("Could not save your progress: " + friendly(e), "warn"));
};

const guideLocked = () => curGuide.premium && !isPremium();
const FREE_STEPS = 2;

function renderGuide() {
  const g = curGuide, root = $("#guide"), locked = guideLocked();
  const done = getProgress();
  const fav = currentUser() && isFav(g.id);
  const steps = locked ? g.steps.slice(0, FREE_STEPS) : g.steps;
  const yt = "https://www.youtube.com/results?search_query=" + encodeURIComponent(g.video);
  const yt2 = "https://www.youtube.com/results?search_query=" + encodeURIComponent(g.title + " step by step");
  root.innerHTML = `
    <a class="back" href="#/guides">← All guides</a>
    <div class="guide-head">
      <div class="gc-icon big">${g.icon}</div>
      <div>
        <div class="tags"><span class="tag">${esc(g.category)}</span><span class="tag tag-${g.difficulty.toLowerCase()}">${g.difficulty}</span>${g.premium ? '<span class="tag tag-premium">⭐ Premium</span>' : ""}</div>
        <h1>${esc(g.title)}</h1>
        <p class="lead">${esc(g.summary)}</p>
        <div class="meta"><span>⏱ ${esc(g.time)}</span><span>🪜 ${g.steps.length} steps</span></div>
      </div>
      <div class="guide-actions">
        <button class="btn btn-ghost" id="fav-btn">${fav ? "♥ Saved" : "♡ Save guide"}</button>
        <button class="btn btn-ghost" id="print-btn">🖨️ Print</button>
      </div>
    </div>
    <div class="notice safety"><b>🦺 Safety reminder:</b> ${esc(g.safety)} <br><small>For anything involving electricity or gas, stop and call a specialist.</small></div>
    <div class="guide-layout">
      <div>
        <section class="card block"><h2>What might be wrong</h2>
          <ul class="check-list">${g.causes.map(c => `<li>${esc(c)}</li>`).join("")}</ul></section>
        <section class="card block">
          <div class="row-between"><h2>Step-by-step guide</h2><span class="muted small" id="prog-text"></span></div>
          <div class="bar"><i id="prog-bar"></i></div>
          <ol class="steps">
            ${steps.map((s, i) => `
              <li class="step ${done.includes(i) ? "done" : ""}">
                <label class="step-check"><input type="checkbox" data-step="${i}" ${done.includes(i) ? "checked" : ""} aria-label="Mark step ${i + 1} done"></label>
                <div class="step-pic" aria-hidden="true">${s.i}</div>
                <div><h3><span class="step-no">Step ${i + 1}</span> ${esc(s.t)}</h3><p>${esc(s.d)}</p></div>
              </li>`).join("")}
          </ol>
          ${locked ? `
            <div class="lock"><div>🔒</div>
              <h3>${g.steps.length - FREE_STEPS} more steps are Premium</h3>
              <p class="muted">Unlock the full guide and every Premium guide with a FixIt Premium plan (test mode).</p>
              <a class="btn btn-primary" href="#/premium">See Premium</a></div>` : ""}
        </section>
      </div>
      <aside>
        <section class="card block"><h2>🧰 Tools needed</h2><ul class="check-list">${g.tools.map(t => `<li>${esc(t)}</li>`).join("")}</ul></section>
        <section class="card block"><h2>📦 Materials</h2><ul class="check-list">${g.materials.map(t => `<li>${esc(t)}</li>`).join("")}</ul></section>
        <section class="card block"><h2>▶️ Watch how to do it</h2>
          <p class="muted small">Opens YouTube with videos for this repair.</p>
          <a class="video-link" href="${yt}" target="_blank" rel="noopener"><span>▶</span><div><b>${esc(g.video)}</b><small>YouTube search</small></div></a>
          <a class="video-link" href="${yt2}" target="_blank" rel="noopener"><span>▶</span><div><b>${esc(g.title)} step by step</b><small>YouTube search</small></div></a>
        </section>
      </aside>
    </div>`;
  updateProgress();
}
function updateProgress() {
  const total = guideLocked() ? FREE_STEPS : curGuide.steps.length;
  const n = getProgress().length;
  const t = $("#prog-text"), b = $("#prog-bar");
  if (t) t.textContent = `${n} of ${total} done`;
  if (b) b.style.width = Math.round(n / total * 100) + "%";
}
$("#guide").addEventListener("change", e => {
  const c = e.target.closest("[data-step]"); if (!c) return;
  const i = +c.dataset.step; let p = getProgress();
  p = c.checked ? [...new Set([...p, i])] : p.filter(x => x !== i);
  setProgress(p); c.closest(".step").classList.toggle("done", c.checked); updateProgress();
  if (!guideLocked() && p.length === curGuide.steps.length) toast("🎉 All steps done. Nice repair!");
});
async function handleFav(btn, id) {
  if (!currentUser()) { toast("Please log in to save guides.", "warn"); return setTimeout(() => go("/login?next=" + encodeURIComponent(curPath())), 900); }
  if (btn.disabled) return;
  btn.disabled = true;
  try {
    const on = await toggleFav(id);
    if (btn.id === "fav-btn") btn.textContent = on ? "♥ Saved" : "♡ Save guide";
    else { btn.classList.toggle("on", on); btn.textContent = on ? "♥" : "♡"; }
    toast(on ? "Saved to your favourites" : "Removed from favourites");
    if (curView === "profile") { renderFavs(); renderProfileHead(); }
  } catch (e) { toast("Could not save: " + friendly(e), "warn"); }
  finally { btn.disabled = false; }
}
$("#guide").addEventListener("click", e => {
  if (e.target.closest("#print-btn")) window.print();
  const fav = e.target.closest("#fav-btn");
  if (fav) handleFav(fav, curGuide.id);
});

INIT.guide = id => {
  curGuide = GUIDES.find(x => x.id === id);
  if (!curGuide) { $("#guide").innerHTML = `<div class="notice warn" style="margin-top:2rem"><b>${guidesError ? "Could not load the guide. " + esc(guidesError) : "Guide not found."}</b> <a href="#/guides">Browse all guides →</a></div>`; return; }
  document.title = curGuide.title + " – FixIt";
  renderGuide();
};

/* ---------- Favourite hearts (all pages) ---------- */
document.addEventListener("click", e => {
  const b = e.target.closest("[data-fav]");
  if (b) handleFav(b, b.dataset.fav);
});

/* ---------- Login / Sign up ---------- */
let nextPath = "/repair";
function showAuthTab(which) {
  selectTab("view-login", which);
  $("#login-form").hidden = which !== "login";
  $("#signup-form").hidden = which !== "signup";
  $("#auth-title").textContent = which === "login" ? "Welcome back" : "Create your account";
  $$("#view-login .err").forEach(e => e.textContent = "");
}
bindTabs("view-login", showAuthTab);
$$(".toggle-pw").forEach(b => b.addEventListener("click", () => {
  const i = b.previousElementSibling; i.type = i.type === "password" ? "text" : "password";
  b.textContent = i.type === "password" ? "Show" : "Hide";
}));
$("#login-form").addEventListener("submit", async e => {
  e.preventDefault();
  const err = $("#login-err"); err.textContent = "";
  const email = $("#login-email").value, pass = $("#login-pass").value;
  if (!email.trim() || !pass) return err.textContent = "Enter your email and password.";
  await busy($("#login-form [type=submit]"), "Logging in…", async () => {
    const r = await login(email, pass);
    if (!r.ok) return err.textContent = r.error;
    e.target.reset(); toast("Welcome back!");
    go(nextPath); route();
  });
});
$("#signup-form").addEventListener("submit", async e => {
  e.preventDefault();
  const err = $("#signup-err"); err.textContent = "";
  const name = $("#su-name").value, email = $("#su-email").value, p1 = $("#su-pass").value, p2 = $("#su-pass2").value;
  if (name.trim().length < 2) return err.textContent = "Please enter your name.";
  if (!/^\S+@\S+\.\S+$/.test(email)) return err.textContent = "Please enter a valid email.";
  if (p1.length < 6) return err.textContent = "Password must be at least 6 characters.";
  if (p1 !== p2) return err.textContent = "Passwords do not match.";
  await busy($("#signup-form [type=submit]"), "Creating account…", async () => {
    const r = await signup(name, email, p1);
    if (!r.ok) return err.textContent = r.error;
    e.target.reset();
    if (r.confirm) { showAuthTab("login"); return toast("Account created. Check your email to confirm it, then log in."); }
    toast("Account created!");
    go(nextPath); route();
  });
});

INIT.login = (_, params) => {
  const n = params.get("next");
  nextPath = n && /^\/[\w\-\/?=&%.]*$/.test(n) ? n : "/repair";
  if (currentUser()) { go(nextPath); return; }
  showAuthTab(params.get("tab") === "signup" ? "signup" : "login");
};

/* ---------- Profile ---------- */
function renderProfileHead() {
  const u = currentUser(); if (!u) return;
  $("#p-name").textContent = u.name;
  $("#p-email").textContent = u.email;
  $("#p-avatar").textContent = u.name.trim()[0].toUpperCase();
  $("#p-plan").innerHTML = u.plan === "premium" ? '<span class="tag tag-premium">⭐ Premium</span>' : '<span class="tag">Free plan</span>';
  $("#p-since").textContent = "Member since " + new Date(u.created).toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
  const d = getData();
  $("#stat-saved").textContent = d.favs.length;
  $("#stat-repairs").textContent = d.history.length;
  $("#stat-scans").textContent = isPremium() ? "∞" : scansLeft();
}
function renderFavs() {
  const list = getData().favs.map(id => GUIDES.find(g => g.id === id)).filter(Boolean);
  $("#favs").innerHTML = list.length ? list.map(guideCard).join("")
    : `<div class="empty"><div>♡</div><p>No saved guides yet.</p><a class="btn btn-primary btn-sm" href="#/guides">Browse guides</a></div>`;
}
function renderHistory() {
  const d = getData();
  $("#history").innerHTML = d.history.length ? d.history.map(h => {
    const g = GUIDES.find(x => x.id === h.guideId); if (!g) return "";
    return `
      <div class="card hist">
        ${h.thumb ? `<img src="${esc(h.thumb)}" alt="Uploaded photo">` : `<div class="gc-icon">${g.icon}</div>`}
        <div class="hist-body">
          <h3><a href="#/guide/${g.id}">${esc(g.title)}</a></h3>
          <p class="muted small">${new Date(h.date).toLocaleString()} · ${h.via === "photo" ? "Photo scan, " + h.confidence + "% match" : "Search"}</p>
          ${h.note ? `<p class="small">“${esc(h.note)}”</p>` : ""}
        </div>
        <button class="icon-btn" data-del="${h.id}" aria-label="Delete this entry" title="Delete">🗑️</button>
      </div>`;
  }).join("") : `<div class="empty"><div>📷</div><p>No repairs yet. Upload a photo to get started.</p><a class="btn btn-primary btn-sm" href="#/repair">Fix something</a></div>`;
}
function renderPlanBox() {
  $("#plan-box").innerHTML = isPremium()
    ? `<p>You are on <b>Premium</b> ⭐ (test mode).</p><button class="btn btn-ghost btn-sm" id="cancel-plan">Cancel Premium</button>`
    : `<p>You are on the <b>Free</b> plan.</p><a class="btn btn-primary btn-sm" href="#/premium">Upgrade to Premium</a>`;
}
bindTabs("view-profile");
$("#history").addEventListener("click", async e => {
  const b = e.target.closest("[data-del]"); if (!b || b.disabled) return;
  b.disabled = true;
  try {
    await run(sb.from("repair_history").delete().eq("id", b.dataset.del), "Delete history entry");
    DATA.history = DATA.history.filter(h => h.id !== b.dataset.del);
    renderHistory(); renderProfileHead(); toast("Entry deleted");
  } catch (ex) { b.disabled = false; toast("Could not delete: " + friendly(ex), "warn"); }
});
$("#clear-history").addEventListener("click", async e => {
  if (!ME || !confirm("Delete your whole repair history?")) return;
  await busy(e.target, "Clearing…", async () => {
    try {
      await run(sb.from("repair_history").delete().eq("user_id", ME.id), "Clear history");
      DATA.history = []; renderHistory(); renderProfileHead(); toast("History cleared");
    } catch (ex) { toast("Could not clear history: " + friendly(ex), "warn"); }
  });
});
$("#name-form").addEventListener("submit", async e => {
  e.preventDefault();
  const n = $("#set-name").value.trim(); if (n.length < 2) return toast("Please enter a name.", "warn");
  await busy($("#name-form [type=submit]"), "Saving…", async () => {
    try { await updateUser({ name: n }); renderProfileHead(); updateChrome("profile"); toast("Name updated"); }
    catch (ex) { toast("Could not save: " + friendly(ex), "warn"); }
  });
});
$("#setting-dark").addEventListener("change", e => chooseTheme(e.target.checked ? "dark" : "light"));
$("#plan-box").addEventListener("click", async e => {
  if (e.target.id !== "cancel-plan" || !confirm("Cancel your Premium plan?")) return;
  await busy(e.target, "Cancelling…", async () => {
    try { await updateUser({ plan: "free" }); renderPlanBox(); renderProfileHead(); updateChrome("profile"); toast("Premium cancelled"); }
    catch (ex) { toast("Could not cancel: " + friendly(ex), "warn"); }
  });
});
$("#logout").addEventListener("click", e => busy(e.target, "Logging out…", logout));
$("#delete-account").addEventListener("click", async e => {
  if (!confirm("Delete your account and all saved data? This cannot be undone.")) return;
  await busy(e.target, "Deleting…", async () => {
    try { await deleteAccount(); go("/"); route(); toast("Your account was deleted"); }
    catch (ex) { toast("Could not delete the account: " + friendly(ex), "warn"); }
  });
});
const paintProfile = () => { renderProfileHead(); renderFavs(); renderHistory(); renderPlanBox(); };
INIT.profile = () => {
  if (!requireLogin()) return;
  $("#set-name").value = currentUser().name;
  $("#setting-dark").checked = getTheme() === "dark";
  selectTab("view-profile", "favs-tab");
  paintProfile();
  // fetch the latest data (it may have changed on another device)
  loadUser().then(() => { if (curView === "profile" && ME) paintProfile(); })
    .catch(e => toast("Could not refresh your profile: " + friendly(e), "warn"));
};

/* ---------- Premium + TEST-MODE payment ----------
   No real money is used and no card data is stored or sent.
   Supabase only records the plan and amount in "payments".
   A real gateway needs server code (e.g. a Supabase Edge
   Function) that confirms payment before upgrading.         */
const PLANS = { monthly: { label: "Monthly", price: "$4.99", note: "per month" }, yearly: { label: "Yearly", price: "$39.99", note: "per year (save 33%)" } };
let chosenPlan = "monthly";
const modal = $("#modal");
const closeModal = () => { modal.hidden = true; };

function openModal(plan) {
  if (!currentUser()) { toast("Please log in first.", "warn"); return setTimeout(() => go("/login?next=" + encodeURIComponent("/premium")), 800); }
  chosenPlan = plan;
  $("#pay-summary").textContent = `${PLANS[plan].label} plan – ${PLANS[plan].price} ${PLANS[plan].note}`;
  $("#pay-err").textContent = "";
  modal.hidden = false; $("#card-name").focus();
}
$$("[data-plan]").forEach(b => b.addEventListener("click", () => openModal(b.dataset.plan)));
$("#modal-close").addEventListener("click", closeModal);
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

$("#card-num").addEventListener("input", e => { e.target.value = e.target.value.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim(); });
$("#card-exp").addEventListener("input", e => { let v = e.target.value.replace(/\D/g, "").slice(0, 4); if (v.length > 2) v = v.slice(0, 2) + "/" + v.slice(2); e.target.value = v; });
$("#card-cvc").addEventListener("input", e => { e.target.value = e.target.value.replace(/\D/g, "").slice(0, 4); });
$("#fill-test").addEventListener("click", () => {
  $("#card-name").value = currentUser()?.name || "Test User";
  $("#card-num").value = "4242 4242 4242 4242"; $("#card-exp").value = "12/34"; $("#card-cvc").value = "123";
});
const luhn = n => { let s = 0, alt = false; for (let i = n.length - 1; i >= 0; i--) { let d = +n[i]; if (alt) { d *= 2; if (d > 9) d -= 9; } s += d; alt = !alt; } return s % 10 === 0; };
const processPayment = card => new Promise((res, rej) => setTimeout(() => {
  if (card.number === "4000000000000002") rej(new Error("Card declined (test card)."));
  else res({ id: "test_" + Date.now() });
}, 1400));

$("#pay-form").addEventListener("submit", async e => {
  e.preventDefault();
  const err = $("#pay-err"); err.textContent = "";
  const number = $("#card-num").value.replace(/\s/g, ""), exp = $("#card-exp").value, cvc = $("#card-cvc").value, name = $("#card-name").value.trim();
  if (name.length < 2) return err.textContent = "Enter the name on the card.";
  if (number.length !== 16 || !luhn(number)) return err.textContent = "That card number is not valid. Use the test card 4242 4242 4242 4242.";
  const m = exp.match(/^(\d\d)\/(\d\d)$/);
  if (!m || +m[1] < 1 || +m[1] > 12) return err.textContent = "Enter expiry as MM/YY.";
  if (new Date(2000 + +m[2], +m[1], 1) < new Date()) return err.textContent = "That card has expired.";
  if (cvc.length < 3) return err.textContent = "Enter the 3-digit CVC.";
  const btn = $("#pay-btn"); btn.disabled = true; btn.innerHTML = '<span class="spinner"></span> Processing (test)…';
  try {
    await processPayment({ number });
    await updateUser({ plan: "premium", premiumSince: new Date().toISOString(), premiumPlan: chosenPlan });
    closeModal(); updateChrome("premium"); INIT.premium();
    toast("🎉 Payment successful (test mode). Premium unlocked!");
  } catch (ex) { err.textContent = friendly(ex); }
  btn.disabled = false; btn.textContent = "Pay now (test mode)";
});
INIT.premium = () => {
  const p = isPremium();
  $("#premium-active").hidden = !p;
  $("#plan-cards").hidden = p;
};

/* ---------- Contacts page (only the first account can add / edit) ---------- */
let editId = "", editPhoto = "";
function renderContacts() {
  const admin = isAdmin(), list = getHelpers();
  $("#contact-form-box").hidden = !admin;
  $("#contact-note").hidden = admin;
  $("#contact-list").innerHTML = list.length ? list.map(h => contactCard(h, admin)).join("")
    : `<div class="empty"><div>📞</div><p>No contacts added yet.</p></div>`;
}
function resetContactForm() {
  editId = ""; editPhoto = ""; $("#contact-form").reset();
  $("#contact-err").textContent = ""; $("#contact-title").textContent = "Add a contact";
}
async function changeHelpers(action, item) {   // action = "save" or "delete"
  const { id, type, name, phone, photo } = item;
  const row = { type, name, phone, photo: photo || "" };
  try {
    if (action === "delete") await run(sb.from("contacts").delete().eq("id", id).select().single(), "Delete contact");
    else if (id) await run(sb.from("contacts").update(row).eq("id", id).select().single(), "Update contact");
    else await run(sb.from("contacts").insert(row).select().single(), "Add contact");
    await loadContacts();
    return { ok: true };
  } catch (e) { return { ok: false, error: friendly(e) }; }
}

$("#contact-type").innerHTML = Object.entries(HELPER_TYPES).map(([k, v]) => `<option value="${k}">${v}</option>`).join("");
$("#contact-photo").addEventListener("change", e => {
  const f = e.target.files[0]; if (!f) return;
  const img = new Image(), url = URL.createObjectURL(f);
  img.onload = () => { editPhoto = makeThumb(img, 300); URL.revokeObjectURL(url); };
  img.onerror = () => { e.target.value = ""; toast("That file is not a picture.", "warn"); };
  img.src = url;
});
$("#contact-form").addEventListener("submit", async e => {
  e.preventDefault();
  const item = { id: editId, type: $("#contact-type").value, name: $("#contact-name").value.trim(), phone: $("#contact-phone").value.trim(), photo: editPhoto };
  const err = $("#contact-err"); err.textContent = "";
  if (item.name.length < 2) return err.textContent = "Please enter the person's name.";
  if (!/^\+?[\d -]{7,20}$/.test(item.phone)) return err.textContent = "Please enter a valid phone number.";
  await busy($("#contact-form [type=submit]"), "Saving…", async () => {
    const r = await changeHelpers("save", item);
    if (!r.ok) return err.textContent = r.error;
    resetContactForm(); renderContacts(); toast("Contact saved");
  });
});
$("#contact-cancel").addEventListener("click", resetContactForm);
$("#contact-list").addEventListener("click", async e => {
  const edit = e.target.closest("[data-edit]"), del = e.target.closest("[data-remove]");
  if (edit) {
    const h = getHelpers().find(x => String(x.id) === edit.dataset.edit); if (!h) return;
    resetContactForm(); editId = h.id; editPhoto = h.photo;
    $("#contact-type").value = h.type; $("#contact-name").value = h.name; $("#contact-phone").value = h.phone;
    $("#contact-title").textContent = "Edit contact"; $("#contact-form-box").scrollIntoView();
  }
  if (del && confirm("Delete this contact?")) {
    const h = getHelpers().find(x => String(x.id) === del.dataset.remove); if (!h) return;
    await busy(del, "Deleting…", async () => {
      const r = await changeHelpers("delete", h);
      if (!r.ok) return toast(r.error, "warn");
      resetContactForm(); renderContacts(); toast("Contact deleted");
    });
  }
});
INIT.contacts = () => {
  resetContactForm(); renderContacts();
  loadContacts().then(() => { if (curView === "contacts") renderContacts(); })
    .catch(e => toast("Could not load contacts: " + friendly(e), "warn"));
};

/* ---------- Header buttons + start-up ---------- */
$("#theme-toggle").addEventListener("click", () => chooseTheme(getTheme() === "dark" ? "light" : "dark"));
$("#menu-toggle").addEventListener("click", () => {
  const o = $("#main-nav").classList.toggle("open"); $("#menu-toggle").setAttribute("aria-expanded", o);
});
$("#year").textContent = new Date().getFullYear();
setTheme(getTheme());
(async () => {
  if (!sb) {
    guidesError = "The database library did not load. Check your internet connection.";
    toast(guidesError, "warn");
  } else {
    toast("Loading FixIt…");
    // logged out in another tab, or the session expired
    sb.auth.onAuthStateChange(event => {
      if (event === "SIGNED_OUT" && ME) { forgetUser(); setTimeout(route, 0); }
    });
    await Promise.all([
      loadGuides(),
      loadContacts().catch(e => toast("Could not load contacts: " + friendly(e), "warn")),
      loadUser().catch(e => toast("Could not load your account: " + friendly(e), "warn"))
    ]);
    if (guidesError) toast(guidesError, "warn");
  }
  window.addEventListener("hashchange", route);
  route();
})();
