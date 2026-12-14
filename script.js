/* =========================================================
   FixIt – repair guide data
   Each guide: id, title, category, icon, difficulty, time,
   keywords (used by search + photo matching), summary,
   causes (possible problems), tools, materials, steps,
   safety (short reminder), video (YouTube search text),
   premium (true = full guide needs the Premium plan)
   ========================================================= */

const GUIDES = [
  {
    id: "leaky-tap", title: "Leaking / Dripping Tap", category: "Plumbing", icon: "🚰",
    difficulty: "Easy", time: "20–30 min",
    keywords: ["tap", "faucet", "drip", "leak", "water jug", "washbasin", "sink", "spout", "water"],
    summary: "A dripping tap wastes water and is usually caused by a worn washer or O-ring.",
    causes: ["Worn rubber washer", "Damaged O-ring", "Loose packing nut", "Corroded valve seat"],
    tools: ["Adjustable spanner", "Screwdriver", "Pliers", "Small bowl or cloth"],
    materials: ["Replacement washer / O-ring set", "Plumber's tape (PTFE)", "Old towel"],
    steps: [
      { i: "🚱", t: "Turn off the water", d: "Close the isolation valve under the sink, then open the tap to drain what is left in the pipe." },
      { i: "🔩", t: "Remove the handle", d: "Pop off the decorative cap, undo the screw underneath and lift the handle away." },
      { i: "🔧", t: "Unscrew the packing nut", d: "Use the adjustable spanner to loosen the nut and pull out the tap's inner stem (cartridge)." },
      { i: "🔍", t: "Inspect and replace", d: "Look at the rubber washer at the bottom of the stem and the O-ring around it. Replace both with matching new ones." },
      { i: "🧵", t: "Wrap the threads", d: "Wind 2–3 turns of plumber's tape clockwise around the threads for a watertight seal." },
      { i: "🔁", t: "Reassemble", d: "Put the stem, nut, handle and screw back in the reverse order. Do not over-tighten." },
      { i: "✅", t: "Test", d: "Turn the water on slowly and check for drips for a few minutes." }
    ],
    safety: "Wear gloves, keep the area dry and make sure the water is switched off before taking anything apart.",
    video: "how to fix a leaking tap washer", premium: false
  },
  {
    id: "clogged-sink", title: "Clogged Sink or Slow Drain", category: "Plumbing", icon: "🪠",
    difficulty: "Easy", time: "15–30 min",
    keywords: ["clog", "blocked", "drain", "sink", "plunger", "slow", "basin", "washbasin", "kitchen sink", "bathtub", "tub"],
    summary: "Water that drains slowly is normally blocked by hair, grease or soap build-up in the trap.",
    causes: ["Hair and soap scum", "Grease build-up", "Food waste", "Blocked P-trap"],
    tools: ["Plunger", "Bucket", "Adjustable pliers", "Old toothbrush", "Rubber gloves"],
    materials: ["Baking soda", "White vinegar", "Hot water", "Old towel"],
    steps: [
      { i: "🧤", t: "Clear the area", d: "Remove standing items under the sink, put a bucket below the pipe and put on gloves." },
      { i: "🪠", t: "Try the plunger first", d: "Cover the drain with the plunger, add a little water for a seal and pump firmly 10–15 times." },
      { i: "🧪", t: "Baking soda + vinegar", d: "Pour half a cup of baking soda, then half a cup of vinegar. Wait 15 minutes and flush with hot (not boiling) water." },
      { i: "🔧", t: "Open the trap", d: "If still blocked, unscrew the U-shaped trap by hand or with pliers and empty it into the bucket." },
      { i: "🧽", t: "Clean and refit", d: "Scrub the trap with the old toothbrush, rinse, then screw it back on firmly." },
      { i: "✅", t: "Test the flow", d: "Run the tap for a minute and check that water drains fast and nothing leaks at the joints." }
    ],
    safety: "Never mix drain-cleaning chemicals, and wear gloves and eye protection when working with them.",
    video: "how to unclog a kitchen sink drain", premium: false
  },
  {
    id: "running-toilet", title: "Running Toilet (Won't Stop Filling)", category: "Plumbing", icon: "🚽",
    difficulty: "Medium", time: "30 min",
    keywords: ["toilet", "flush", "cistern", "running", "toilet seat", "wc", "tank", "float"],
    summary: "A toilet that keeps running usually has a faulty flapper, a bad fill valve or a mis-set float.",
    causes: ["Worn flapper seal", "Float set too high", "Faulty fill valve", "Tangled chain"],
    tools: ["Screwdriver", "Sponge", "Adjustable spanner", "Bucket"],
    materials: ["New flapper", "Fill valve (if needed)", "Towel"],
    steps: [
      { i: "🚱", t: "Shut off the supply", d: "Turn the small valve behind the toilet clockwise, then flush to empty the tank." },
      { i: "👀", t: "Check the chain", d: "Make sure the chain has a little slack and is not caught under the flapper." },
      { i: "🔽", t: "Adjust the float", d: "Lower the float arm or turn the float screw so the water stops about 2 cm below the overflow tube." },
      { i: "🔄", t: "Replace the flapper", d: "Unhook the old flapper from its pegs, clip the new one on and reattach the chain." },
      { i: "🔁", t: "Turn water on and test", d: "Open the supply slowly, let the tank fill and flush twice to confirm it stops by itself." }
    ],
    safety: "Wipe up any spilt water straight away to avoid slipping.",
    video: "how to fix a running toilet", premium: false
  },
  {
    id: "squeaky-door", title: "Squeaky or Loose Door Hinge", category: "Doors & Windows", icon: "🚪",
    difficulty: "Easy", time: "10–15 min",
    keywords: ["door", "hinge", "squeak", "creak", "loose", "sliding door", "latch", "swing"],
    summary: "Noisy or sagging doors are caused by dry hinges or loose screws.",
    causes: ["Dry hinge pin", "Loose screws", "Stripped screw holes", "Dirt in the hinge"],
    tools: ["Screwdriver", "Hammer", "Cloth"],
    materials: ["Lubricant spray or petroleum jelly", "Wooden toothpicks / matchsticks", "Wood glue", "Longer screws"],
    steps: [
      { i: "🔎", t: "Find the noisy hinge", d: "Open and close the door slowly and listen to see which hinge makes the sound." },
      { i: "🔨", t: "Lift the pin", d: "Tap the hinge pin upwards from below with a hammer and screwdriver until you can pull it out." },
      { i: "🧴", t: "Clean and lubricate", d: "Wipe the pin and apply a thin layer of lubricant or petroleum jelly, then put it back." },
      { i: "🪛", t: "Tighten screws", d: "Tighten every hinge screw. If a screw spins freely, the hole is stripped." },
      { i: "🪵", t: "Fix stripped holes", d: "Dip toothpicks in wood glue, push them into the hole, snap off the ends and drive the screw back in." },
      { i: "✅", t: "Test", d: "Swing the door a few times to check that it is quiet and hangs straight." }
    ],
    safety: "Keep fingers clear of the hinge side while the door is moving, and support heavy doors when removing pins.",
    video: "how to fix a squeaky door hinge", premium: false
  },
  {
    id: "sticking-window", title: "Stuck or Hard-to-Open Window", category: "Doors & Windows", icon: "🪟",
    difficulty: "Easy", time: "20 min",
    keywords: ["window", "stuck", "sash", "track", "jammed", "glass", "frame", "slider"],
    summary: "Windows stick because of dirt in the tracks, old paint or swollen frames.",
    causes: ["Dirty tracks", "Paint stuck in the gap", "Dry runners", "Swollen frame"],
    tools: ["Putty knife", "Vacuum or brush", "Soft cloth", "Screwdriver"],
    materials: ["Silicone lubricant spray", "Candle wax", "Warm soapy water"],
    steps: [
      { i: "🧹", t: "Clean the tracks", d: "Vacuum or brush out dust and dead insects, then wipe with warm soapy water." },
      { i: "🔪", t: "Break the paint seal", d: "Run a putty knife around the edge of the window to cut through any dried paint." },
      { i: "🕯️", t: "Wax the runners", d: "Rub candle wax along the sides of the frame and the sliding track." },
      { i: "🧴", t: "Lubricate", d: "Spray silicone lubricant on the tracks and hinges. Avoid oil-based sprays that attract dust." },
      { i: "✅", t: "Test", d: "Open and close the window several times to spread the lubricant." }
    ],
    safety: "Do not lean out of upper-floor windows while working, and wear gloves around old glass.",
    video: "how to fix a stuck window", premium: false
  },
  {
    id: "torn-screen", title: "Torn Window or Door Screen", category: "Doors & Windows", icon: "🦟",
    difficulty: "Easy", time: "20 min",
    keywords: ["screen", "mesh", "window screen", "mosquito", "net", "torn", "hole"],
    summary: "Small tears in an insect screen can be patched, while large tears need a new mesh.",
    causes: ["Pet or child damage", "Age and sun", "Sharp objects"],
    tools: ["Scissors", "Spline roller (or a spoon)", "Flat screwdriver", "Tape measure"],
    materials: ["Screen patch kit or new mesh", "Replacement spline"],
    steps: [
      { i: "📏", t: "Measure the damage", d: "Small holes under 5 cm can take a patch; larger ones need new mesh for the whole frame." },
      { i: "🩹", t: "Patch small holes", d: "Trim the hole square, place a slightly bigger patch over it and press the adhesive firmly." },
      { i: "🧰", t: "Remove old spline", d: "For big tears, lift the rubber spline from the frame groove with the screwdriver and peel away the old mesh." },
      { i: "📐", t: "Lay new mesh", d: "Cut the new mesh 5 cm bigger than the frame and lay it flat over the groove." },
      { i: "🎞️", t: "Press in the spline", d: "Roll the spline into the groove, working from corner to corner while keeping the mesh tight." },
      { i: "✂️", t: "Trim", d: "Cut off the extra mesh with scissors along the outside of the spline." }
    ],
    safety: "Be careful with scissors and sharp frame edges, and keep the frame flat on a table while working.",
    video: "how to repair a window screen", premium: true
  },
  {
    id: "wall-hole", title: "Hole or Crack in the Wall", category: "Walls & Paint", icon: "🧱",
    difficulty: "Medium", time: "1–2 hours (plus drying)",
    keywords: ["wall", "hole", "crack", "plaster", "drywall", "putty", "nail hole", "ceiling"],
    summary: "Small holes and cracks in plaster or drywall can be filled, sanded and painted so they disappear.",
    causes: ["Nails or screws removed", "Door handle impact", "Settling cracks", "Moisture"],
    tools: ["Putty knife", "Sandpaper (fine)", "Paintbrush or roller", "Dust sheet"],
    materials: ["Wall filler / putty", "Primer", "Matching paint", "Mesh patch (for bigger holes)"],
    steps: [
      { i: "🧹", t: "Prepare the surface", d: "Remove loose bits and dust around the hole, and lay a sheet on the floor." },
      { i: "🩹", t: "Add a patch (big holes)", d: "For holes larger than a coin, stick a self-adhesive mesh patch over the hole first." },
      { i: "🔪", t: "Apply filler", d: "Spread filler with the putty knife, pressing it in and leaving it slightly raised." },
      { i: "⏳", t: "Let it dry", d: "Wait until completely dry — usually a few hours or as the tub says." },
      { i: "🪵", t: "Sand smooth", d: "Rub gently with fine sandpaper until it is flush with the wall." },
      { i: "🎨", t: "Prime and paint", d: "Apply primer, let it dry, then paint with two thin coats." }
    ],
    safety: "Wear a dust mask while sanding and avoid areas where wires or pipes could be inside the wall.",
    video: "how to repair a hole in the wall", premium: false
  },
  {
    id: "peeling-paint", title: "Peeling or Bubbling Paint", category: "Walls & Paint", icon: "🎨",
    difficulty: "Medium", time: "Half a day",
    keywords: ["paint", "peeling", "bubble", "flaking", "damp", "wall paint", "blister"],
    summary: "Paint peels when it was applied over dust, grease or damp. Fix the cause before repainting.",
    causes: ["Damp or moisture", "Poor surface prep", "Cheap paint", "Humidity in bathrooms"],
    tools: ["Scraper", "Sandpaper", "Brush / roller", "Dust mask"],
    materials: ["Primer", "Paint", "Filler", "Masking tape"],
    steps: [
      { i: "🔍", t: "Find the cause", d: "Check for leaks or damp patches. If the wall is wet, fix the source before painting." },
      { i: "🔪", t: "Scrape loose paint", d: "Scrape away all the flaking paint until the edges are firmly attached." },
      { i: "🪵", t: "Sand the edges", d: "Sand the border between old and bare areas so it feels smooth to the touch." },
      { i: "🩹", t: "Fill uneven spots", d: "Fill any dents with filler, let dry and sand again." },
      { i: "🧴", t: "Prime", d: "Apply a stain-blocking primer on the bare areas." },
      { i: "🎨", t: "Repaint", d: "Apply two thin coats of paint, letting each dry fully." }
    ],
    safety: "Wear a mask and gloves; paint in houses built before the 1980s may contain lead, so test before sanding.",
    video: "how to fix peeling paint on wall", premium: true
  },
  {
    id: "wobbly-chair", title: "Wobbly or Loose Chair", category: "Furniture", icon: "🪑",
    difficulty: "Easy", time: "20 min",
    keywords: ["chair", "wobbly", "loose", "folding chair", "rocking chair", "barber chair", "throne", "stool", "table", "leg", "bench", "park bench", "dining table"],
    summary: "Most wobbles come from loose screws or joints, or one leg being slightly shorter.",
    causes: ["Loose screws or bolts", "Dried-out glue in joints", "Uneven legs", "Uneven floor"],
    tools: ["Screwdriver or Allen key", "Rubber mallet", "Clamps (or strong rope)", "Sandpaper"],
    materials: ["Wood glue", "Felt pads / furniture glides", "Cardboard shims"],
    steps: [
      { i: "🪑", t: "Find the wobble", d: "Turn the chair upside down and see which joint moves or which leg is shorter." },
      { i: "🪛", t: "Tighten hardware", d: "Tighten all screws and bolts. Replace any that are stripped." },
      { i: "🧴", t: "Re-glue loose joints", d: "Pull the joint apart gently, scrape off old glue, add fresh wood glue and press back together." },
      { i: "🗜️", t: "Clamp and wait", d: "Clamp or tie the joint tightly and leave for the time on the glue bottle (usually 12–24 h)." },
      { i: "📏", t: "Level the legs", d: "If one leg is short, glue a felt pad or sand the other legs a little to match." }
    ],
    safety: "Do not sit on the chair until the glue has fully cured, and wear gloves when sanding.",
    video: "how to fix a wobbly chair", premium: false
  },
  {
    id: "loose-handle", title: "Loose Cabinet / Drawer Handle", category: "Furniture", icon: "🗄️",
    difficulty: "Easy", time: "10 min",
    keywords: ["handle", "knob", "drawer", "cabinet", "cupboard", "wardrobe", "chiffonier", "file cabinet", "loose screw"],
    summary: "Handles loosen with daily use as the screw slowly works free or the hole widens.",
    causes: ["Loose screw", "Stripped hole", "Handle too long for the screw"],
    tools: ["Screwdriver"],
    materials: ["Wooden toothpicks", "Wood glue", "Replacement screw", "Washer"],
    steps: [
      { i: "🪛", t: "Tighten the screw", d: "From inside the drawer, tighten the screw by hand. This fixes most cases." },
      { i: "🪵", t: "Check the hole", d: "If the screw keeps spinning, the hole is stripped." },
      { i: "🧴", t: "Fill the hole", d: "Dip 2–3 toothpicks in glue, push them into the hole and break off the extra." },
      { i: "⏳", t: "Wait", d: "Let the glue dry for about 30 minutes." },
      { i: "✅", t: "Refit the handle", d: "Drive the screw in again. Add a washer if it is still loose." }
    ],
    safety: "Keep your fingers away from the drawer edges while tightening.",
    video: "how to fix a loose cabinet handle", premium: false
  },
  {
    id: "flat-bike-tyre", title: "Flat Bicycle Tyre", category: "Bicycle", icon: "🚲",
    difficulty: "Medium", time: "30 min",
    keywords: ["bicycle", "bike", "tyre", "tire", "flat", "puncture", "mountain bike", "bicycle-built-for-two", "wheel", "tube"],
    summary: "Most flat tyres are a small puncture in the inner tube, which can be patched or replaced.",
    causes: ["Nail or thorn puncture", "Valve problem", "Pinched tube", "Worn tyre"],
    tools: ["Tyre levers", "Pump", "Bucket of water", "Wrench (if bolted wheel)"],
    materials: ["Patch kit or new inner tube", "Chalk or pen"],
    steps: [
      { i: "🛞", t: "Remove the wheel", d: "Flip the bike over or lift the end, open the quick-release or undo the nuts and take the wheel off." },
      { i: "🔧", t: "Lever the tyre off", d: "Let out any air, slide levers under the tyre edge and pop one side off the rim." },
      { i: "🫧", t: "Find the hole", d: "Pump the tube up a little and hold it in water — bubbles show the puncture. Mark it." },
      { i: "🔍", t: "Check the tyre", d: "Run your fingers inside the tyre to find the thorn or nail and remove it." },
      { i: "🩹", t: "Patch or replace", d: "Roughen the area, apply glue, wait until tacky, then press on the patch. Or fit a new tube." },
      { i: "🔁", t: "Refit and inflate", d: "Tuck the tube in, push the tyre back on the rim, inflate to the pressure printed on the tyre side." }
    ],
    safety: "Wear gloves, work somewhere flat and make sure the bike is stable before taking the wheel off.",
    video: "how to fix a flat bike tire", premium: false
  },
  {
    id: "shower-head", title: "Low Pressure Shower Head", category: "Plumbing", icon: "🚿",
    difficulty: "Easy", time: "30 min (+ soak)",
    keywords: ["shower", "shower head", "shower curtain", "limescale", "pressure", "nozzle", "spray"],
    summary: "Weak or uneven spray is nearly always mineral build-up blocking the nozzles.",
    causes: ["Limescale in nozzles", "Blocked filter screen", "Kinked hose"],
    tools: ["Adjustable spanner", "Old toothbrush", "Plastic bag + rubber band"],
    materials: ["White vinegar", "PTFE tape", "Soft cloth"],
    steps: [
      { i: "🔧", t: "Unscrew the head", d: "Turn it anticlockwise by hand, or with a cloth-wrapped spanner if tight." },
      { i: "🫙", t: "Soak in vinegar", d: "Place the head in a bowl of vinegar (or tie a bag of vinegar around a fixed head) for 1–2 hours." },
      { i: "🪥", t: "Scrub the nozzles", d: "Use the toothbrush to scrub the rubber nozzles and a pin to clear stubborn holes." },
      { i: "🧼", t: "Rinse and check the filter", d: "Rinse well and clean the small mesh filter in the neck." },
      { i: "🧵", t: "Refit with tape", d: "Wrap fresh PTFE tape on the shower arm threads and screw the head back on." }
    ],
    safety: "Make sure the floor is not slippery and never use the shower while the head is removed and the water is hot.",
    video: "how to clean a clogged shower head", premium: true
  },
  {
    id: "stuck-zipper", title: "Stuck or Broken Zipper", category: "Clothing", icon: "🧥",
    difficulty: "Easy", time: "10–15 min",
    keywords: ["zipper", "zip", "jacket", "bag", "backpack", "stuck", "teeth", "clothing", "jeans", "safety pin", "buckle"],
    summary: "A zipper usually jams on fabric or loses teeth alignment — often fixable in minutes.",
    causes: ["Fabric caught in teeth", "Dirt or dryness", "Spread-out slider", "Missing teeth"],
    tools: ["Pliers", "Needle", "Pencil"],
    materials: ["Candle wax, soap or graphite pencil", "Replacement zipper slider"],
    steps: [
      { i: "🧶", t: "Free the fabric", d: "Gently pull the fabric away from the teeth with a needle while wiggling the slider backwards." },
      { i: "✏️", t: "Lubricate", d: "Rub a graphite pencil, soap or candle wax along the teeth." },
      { i: "🔧", t: "Squeeze a loose slider", d: "If the zip splits behind the slider, gently squeeze the sides of the slider together with pliers." },
      { i: "🧵", t: "Replace the slider", d: "If it is worn out, remove the bottom stop and fit a new slider of the same size." },
      { i: "✅", t: "Test", d: "Move the zipper up and down slowly a few times." }
    ],
    safety: "Be careful with needles, and do not force a jammed zipper which can tear the cloth.",
    video: "how to fix a stuck zipper", premium: false
  },
  {
    id: "loose-button", title: "Missing or Loose Button", category: "Clothing", icon: "🧵",
    difficulty: "Easy", time: "10 min",
    keywords: ["button", "sew", "shirt", "thread", "needle", "loose button", "clothes", "cloth"],
    summary: "A basic sewing job that every student should learn.",
    causes: ["Worn thread", "Heavy use", "Snagged fabric"],
    tools: ["Needle", "Scissors"],
    materials: ["Matching thread", "Button", "Toothpick (spacer)"],
    steps: [
      { i: "🧵", t: "Thread the needle", d: "Use about 50 cm of doubled thread and tie a knot at the end." },
      { i: "📍", t: "Mark the spot", d: "Hold the button where the old stitches were." },
      { i: "🪡", t: "Sew through the holes", d: "Pass the needle up and down through each hole 6–8 times, placing a toothpick on top to leave space." },
      { i: "🌀", t: "Make the shank", d: "Remove the toothpick, pull the button up and wrap thread around the stitches under it." },
      { i: "🔒", t: "Finish", d: "Knot the thread at the back, cut the extra and check that the button is firm." }
    ],
    safety: "Keep the needle away from children and store it in a safe place.",
    video: "how to sew a button by hand", premium: false
  }
];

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

const CATEGORIES = ["All", ...Array.from(new Set(GUIDES.map(g => g.category)))];


/* =========================================================
   FixIt – script.js  (single-page app, no framework)
   Sections: 1) Core  2) Router  3) Views
   DATABASE: run "python server.py" to store data in SQLite.
   If index.html is opened without the server, data is kept in the
   browser (localStorage) so the demo still works.
   ========================================================= */

/* ===================== 1) CORE ===================== */
const PREFIX = "fixit_";
const FREE_DAILY_SCANS = 3;

const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const today = () => new Date().toLocaleDateString("en-CA");   // local YYYY-MM-DD

/* ---------- DB: SQLite through server.py, else localStorage ---------- */
let SERVER = false, ME = null, STRIPE_ON = false, HELPER_LIST = [];
async function api(path, body) {
  try {
    const r = await fetch("/api/" + path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body || {}) });
    const out = await r.json();
    return r.ok ? { ok: true, ...out } : { ok: false, error: out.error };
  } catch (e) { return { ok: false, error: "Cannot reach the server." }; }
}
const setMe = s => { if (s.helpers) HELPER_LIST = s.helpers; ME = s.user ? { user: s.user, data: s.data } : null; };
async function connectServer() {
  if (!location.protocol.startsWith("http")) return;
  try {
    const r = await fetch("/api/me"); if (!r.ok) return;
    const s = await r.json(); SERVER = true; STRIPE_ON = s.stripe; setMe(s);
  } catch (e) { }
}
let saving = Promise.resolve();   // saves are sent one after another, in order
const read = (k, d) => { try { const v = localStorage.getItem(PREFIX + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
const write = (k, v) => { try { localStorage.setItem(PREFIX + k, JSON.stringify(v)); return true; } catch (e) { return false; } };
const users = () => read("users", {});
const currentUser = () => { if (SERVER) return ME?.user || null; const e = read("session", null); return e ? users()[e] || null : null; };
const defaultData = () => ({ favs: [], history: [], scans: { date: today(), count: 0 } });
const getData = () => { if (SERVER) return structuredClone(ME?.data || defaultData()); const u = currentUser(); return u ? { ...defaultData(), ...read("data_" + u.email, {}) } : defaultData(); };
const saveData = d => {
  if (SERVER) { if (!ME) return false; ME.data = d; saving = saving.then(() => api("data", d)).then(r => { if (!r.ok) toast("Could not save: " + r.error, "warn"); }); return true; }
  const u = currentUser(); return u ? write("data_" + u.email, d) : false;
};

/* ---------- accounts (password = SHA-256 + salt) ---------- */
async function hashPw(password, salt) {
  const text = salt + password;
  try {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
    return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("");
  } catch (e) { let h = 5381; for (const ch of text) h = ((h << 5) + h + ch.charCodeAt(0)) | 0; return "f" + h; }
}
const newSalt = () => Math.random().toString(36).slice(2) + Date.now().toString(36);

async function signup(name, email, password) {
  if (SERVER) { const r = await api("signup", { name, email, password }); if (r.ok) setMe(r); return r; }
  email = email.trim().toLowerCase();
  const all = users();
  if (all[email]) return { ok: false, error: "An account with this email already exists." };
  const salt = newSalt();
  all[email] = { name: name.trim(), email, salt, hash: await hashPw(password, salt), plan: "free", created: new Date().toISOString() };
  write("users", all); write("session", email);
  return { ok: true };
}
async function login(email, password) {
  if (SERVER) { const r = await api("login", { email, password }); if (r.ok) setMe(r); return r; }
  email = email.trim().toLowerCase();
  const u = users()[email];
  if (!u || u.hash !== await hashPw(password, u.salt)) return { ok: false, error: "Wrong email or password." };
  write("session", email);
  return { ok: true };
}
async function logout() { if (SERVER) { await saving; await api("logout"); ME = null; } try { localStorage.removeItem(PREFIX + "session"); } catch (e) { } go("/"); route(); }
async function updateUser(patch) {
  const u = currentUser(); if (!u) return;
  if (SERVER) {
    await saving;
    const r = patch.name ? await api("name", { name: patch.name }) : await api(patch.plan === "premium" ? "pay" : "cancel", { plan: patch.premiumPlan });
    if (!r.ok) throw new Error(r.error);
    if (r.user) setMe(r);
    return;
  } const all = users(); all[u.email] = { ...u, ...patch }; write("users", all); }
async function deleteAccount() {
  const u = currentUser(); if (!u) return;
  if (SERVER) { await saving; await api("delete"); ME = null; return; }
  const all = users(); delete all[u.email]; write("users", all);
  try { localStorage.removeItem(PREFIX + "data_" + u.email); localStorage.removeItem(PREFIX + "session"); } catch (e) { }
}

/* ---------- plan, scans, favourites, history ---------- */
const isPremium = () => currentUser()?.plan === "premium";
function scansLeft() {
  if (isPremium()) return Infinity;
  const d = getData();
  return d.scans.date !== today() ? FREE_DAILY_SCANS : Math.max(0, FREE_DAILY_SCANS - d.scans.count);
}
function useScan() { const d = getData(); if (d.scans.date !== today()) d.scans = { date: today(), count: 0 }; d.scans.count++; saveData(d); }
const isFav = id => getData().favs.includes(id);
function toggleFav(id) {
  const d = getData();
  d.favs = d.favs.includes(id) ? d.favs.filter(x => x !== id) : [...d.favs, id];
  saveData(d); return d.favs.includes(id);
}
function addHistory(entry) {
  const d = getData();
  d.history = [entry, ...d.history].slice(0, 30);
  if (!saveData(d)) { d.history = d.history.map(h => ({ ...h, thumb: "" })); saveData(d); }
}

/* ---------- theme (dark mode) ---------- */
const getTheme = () => document.documentElement.dataset.theme || "light";
function setTheme(t) {
  document.documentElement.dataset.theme = t;
  try { localStorage.setItem(PREFIX + "theme", t); } catch (e) { }
  const b = $("#theme-toggle"); if (b) { b.textContent = t === "dark" ? "☀️" : "🌙"; b.setAttribute("aria-label", t === "dark" ? "Switch to light mode" : "Switch to dark mode"); }
  const s = $("#setting-dark"); if (s) s.checked = t === "dark";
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
const getHelpers = () => SERVER ? HELPER_LIST : read("helpers", []);
const isAdmin = () => !!currentUser() && (SERVER ? !!currentUser().admin : Object.keys(users())[0] === currentUser().email);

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
  btn.disabled = false; btn.textContent = "🔍 Analyse photo";
  useScan(); showQuota();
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

document.addEventListener("click", e => {
  const pick = e.target.closest("[data-pick]");
  if (pick) {
    addHistory({ id: Date.now().toString(36), guideId: pick.dataset.pick, date: new Date().toISOString(), note: $("#note").value.trim(), thumb: photoThumb, confidence: +pick.dataset.conf, via: "photo" });
    go("/guide/" + pick.dataset.pick);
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
const getProgress = () => { try { return JSON.parse(sessionStorage.getItem(progKey(curGuide.id))) || []; } catch (e) { return []; } };
const setProgress = a => { try { sessionStorage.setItem(progKey(curGuide.id), JSON.stringify(a)); } catch (e) { } };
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
$("#guide").addEventListener("click", e => {
  if (e.target.closest("#print-btn")) window.print();
  if (e.target.closest("#fav-btn")) {
    if (!currentUser()) { toast("Please log in to save guides.", "warn"); return setTimeout(() => go("/login?next=" + encodeURIComponent(curPath())), 900); }
    const on = toggleFav(curGuide.id);
    $("#fav-btn").textContent = on ? "♥ Saved" : "♡ Save guide";
    toast(on ? "Saved to your favourites" : "Removed from favourites");
  }
});
INIT.guide = id => {
  curGuide = GUIDES.find(x => x.id === id);
  if (!curGuide) { $("#guide").innerHTML = `<div class="notice warn" style="margin-top:2rem"><b>Guide not found.</b> <a href="#/guides">Browse all guides →</a></div>`; return; }
  document.title = curGuide.title + " – FixIt";
  renderGuide();
};

/* ---------- Favourite hearts (all pages) ---------- */
document.addEventListener("click", e => {
  const b = e.target.closest("[data-fav]"); if (!b) return;
  if (!currentUser()) { toast("Please log in to save guides.", "warn"); return setTimeout(() => go("/login?next=" + encodeURIComponent(curPath())), 900); }
  const on = toggleFav(b.dataset.fav);
  b.classList.toggle("on", on); b.textContent = on ? "♥" : "♡";
  toast(on ? "Saved to your favourites" : "Removed from favourites");
  if (curView === "profile") setTimeout(() => { renderFavs(); renderProfileHead(); }, 50);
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
  const r = await login($("#login-email").value, $("#login-pass").value);
  if (!r.ok) return err.textContent = r.error;
  go(nextPath); route();
});
$("#signup-form").addEventListener("submit", async e => {
  e.preventDefault();
  const err = $("#signup-err"); err.textContent = "";
  const name = $("#su-name").value, email = $("#su-email").value, p1 = $("#su-pass").value, p2 = $("#su-pass2").value;
  if (name.trim().length < 2) return err.textContent = "Please enter your name.";
  if (!/^\S+@\S+\.\S+$/.test(email)) return err.textContent = "Please enter a valid email.";
  if (p1.length < 6) return err.textContent = "Password must be at least 6 characters.";
  if (p1 !== p2) return err.textContent = "Passwords do not match.";
  const r = await signup(name, email, p1);
  if (!r.ok) return err.textContent = r.error;
  go(nextPath); route();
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
        ${h.thumb ? `<img src="${h.thumb}" alt="Uploaded photo">` : `<div class="gc-icon">${g.icon}</div>`}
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
$("#history").addEventListener("click", e => {
  const b = e.target.closest("[data-del]"); if (!b) return;
  const d = getData(); d.history = d.history.filter(h => h.id !== b.dataset.del); saveData(d);
  renderHistory(); renderProfileHead();
});
$("#clear-history").addEventListener("click", () => {
  if (!confirm("Delete your whole repair history?")) return;
  const d = getData(); d.history = []; saveData(d); renderHistory(); renderProfileHead(); toast("History cleared");
});
$("#name-form").addEventListener("submit", async e => {
  e.preventDefault();
  const n = $("#set-name").value.trim(); if (n.length < 2) return toast("Please enter a name.", "warn");
  await updateUser({ name: n }); renderProfileHead(); updateChrome("profile"); toast("Name updated");
});
$("#setting-dark").addEventListener("change", e => setTheme(e.target.checked ? "dark" : "light"));
$("#plan-box").addEventListener("click", async e => {
  if (e.target.id === "cancel-plan" && confirm("Cancel your Premium plan?")) { await updateUser({ plan: "free" }); renderPlanBox(); renderProfileHead(); updateChrome("profile"); toast("Premium cancelled"); }
});
$("#logout").addEventListener("click", logout);
$("#delete-account").addEventListener("click", async () => {
  if (confirm("Delete your account and all saved data? This cannot be undone.")) { await deleteAccount(); go("/"); route(); }
});
INIT.profile = () => {
  if (!requireLogin()) return;
  $("#set-name").value = currentUser().name;
  $("#setting-dark").checked = getTheme() === "dark";
  selectTab("view-profile", "favs-tab");
  renderProfileHead(); renderFavs(); renderHistory(); renderPlanBox();
};

/* ---------- Premium + TEST-MODE payment ----------
   No real money is used and no card data is stored or sent.
   To use a real gateway (e.g. Stripe test mode) replace
   processPayment() with a call to your back end.            */
const PLANS = { monthly: { label: "Monthly", price: "$4.99", note: "per month" }, yearly: { label: "Yearly", price: "$39.99", note: "per year (save 33%)" } };
let chosenPlan = "monthly";
const modal = $("#modal");
const closeModal = () => { modal.hidden = true; };

function openModal(plan) {
  if (!currentUser()) { toast("Please log in first.", "warn"); return setTimeout(() => go("/login?next=" + encodeURIComponent("/premium")), 800); }
  chosenPlan = plan;
  if (STRIPE_ON) {      // real Stripe test checkout; card details go to Stripe, not to FixIt
    return api("pay", { plan }).then(r => r.ok ? location.assign(r.url) : toast(r.error, "warn"));
  }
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
  } catch (ex) { err.textContent = ex.message; }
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
  if (SERVER) {
    const r = await api("helper/" + action, item);
    if (r.ok) HELPER_LIST = r.helpers;
    return r;
  }
  const rest = getHelpers().filter(h => h.id !== item.id);
  const list = action === "delete" ? rest
    : item.id ? getHelpers().map(h => h.id === item.id ? item : h)
    : [...rest, { ...item, id: Date.now().toString(36) }];
  return write("helpers", list) ? { ok: true } : { ok: false, error: "Browser storage is full. Use a smaller photo." };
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
  const err = $("#contact-err");
  if (item.name.length < 2) return err.textContent = "Please enter the person's name.";
  if (!/^\+?[\d\s-]{7,20}$/.test(item.phone)) return err.textContent = "Please enter a valid phone number.";
  const r = await changeHelpers("save", item);
  if (!r.ok) return err.textContent = r.error;
  resetContactForm(); renderContacts(); toast("Contact saved");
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
    const r = await changeHelpers("delete", h);
    if (!r.ok) return toast(r.error, "warn");
    resetContactForm(); renderContacts();
  }
});
INIT.contacts = () => { resetContactForm(); renderContacts(); };

/* ---------- Header buttons + start-up ---------- */
$("#theme-toggle").addEventListener("click", () => setTheme(getTheme() === "dark" ? "light" : "dark"));
$("#menu-toggle").addEventListener("click", () => {
  const o = $("#main-nav").classList.toggle("open"); $("#menu-toggle").setAttribute("aria-expanded", o);
});
$("#year").textContent = new Date().getFullYear();
setTheme(getTheme());
(async () => {
  await connectServer();
  const sid = new URLSearchParams(location.search).get("session_id");   // back from Stripe
  if (SERVER && sid) {
    const r = await api("confirm", { session_id: sid });
    if (r.ok) setMe(r);
    toast(r.ok ? "🎉 Payment successful (test mode). Premium unlocked!" : r.error, r.ok ? "ok" : "warn");
    history.replaceState(null, "", location.pathname + location.hash);
  }
  window.addEventListener("hashchange", route);
  route();
})();
