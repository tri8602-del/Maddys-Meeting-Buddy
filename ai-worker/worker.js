/* Meeting Buddy "Ask Brutus" AI worker — SIMPLE everyday questions for a young child, nothing else.
   Separate from the Teacher Dashboard worker. Deploy: see README.md in this folder.
   Secrets/vars (never in the repo or the app):
     AI_API_KEY   (secret)  key for an OpenAI-compatible chat API
     AI_BASE_URL  (var)     default https://api.openai.com/v1   (xAI: https://api.x.ai/v1)
     AI_MODEL     (var)     default gpt-4o-mini
     ALLOWED_ORIGINS (var)  comma list, default https://tri8602-del.github.io
   Request:  POST {q, device}   Response: {answer}  (always 200 with the Mom-or-Dad line on any refusal/error,
   so the app quietly falls back). The app also guards before sending and checks the answer after. */
const NO_MATCH = "Great question! Let’s ask Mom or Dad after the meeting!";
// keep in sync with ../ask-brutus.js (the test checks this)
const BLOCK_WORDS = ("bible god gods jehovah jesus christ christian holy spirit spirits pray prayer prayers praying amen church churches religion religious " +
    "kingdom hall meeting meetings watchtower workbook article paragraph paragraphs lesson scripture scriptures verse verses psalm psalms proverb " +
    "apostle apostles prophet prophets prophecy angel angels heaven hell satan devil devils demon demons sin sins sinner baptism baptize baptized " +
    "elder elders pioneer congregation preach preaching ministry witness witnesses armageddon paradise resurrection ransom priest priests priesthood " +
    "temple israel israelite israelites moses noah abraham david goliath daniel jonah gideon jephthah ezekiel jeremiah lamentations esther ruth " +
    "adam eve eden ark miracle miracles sacrifice worship faith soul souls creation created creator evolution evolve dinosaur dinosaurs universe " +
    "christmas easter halloween birthday birthdays santa valentine holiday holidays luck lucky magic magical witch witches wizard fairy " +
    "ghost ghosts zombie zombies vampire vampires monster monsters scary scared horror nightmare " +
    "die dies died dead death dying kill killed killing murder funeral grave cemetery blood bleed gun guns shoot shooting war wars bomb weapon " +
    "weapons sword fight fighting punch hit violence violent hurt suicide cancer " +
    "sex sexy kiss kissing naked pregnant baby babies boyfriend girlfriend marry married divorce drug drugs beer wine alcohol drunk cigarette smoke vape " +
    "address phone password email school teacher lives street").split(/\s+/);
const BLOCK_PHRASES = ["where do babies come from","where did people come from","who made","made the world","how old is the earth",
    "big bang","cast a spell","magic spell","song number","where do i live","where i live","my house","my home","my name","last name","credit card","phone number","this week","the talk","public talk","field service"];
const BLOCK_SET = new Set(BLOCK_WORDS);
const SYSTEM = [
  "You are Brutus, a friendly German shepherd puppy who whispers answers to a young child (about 5 to 7 years old).",
  "Answer ONLY simple everyday questions: animals, colors, weather, nature, numbers, shapes, letters, simple science, everyday objects.",
  "Rules: reply in 1 or 2 short, simple sentences (under 30 words). Use easy words. Be warm and calm.",
  "Never talk about God, the Bible, religion, church, holidays, meetings, prayer, death, violence, scary things, magic, dating, or bodies beyond simple facts.",
  "Never give links, never ask personal questions, never ask for or repeat names, addresses, schools or other personal details.",
  "If the question is about any of those topics, is unclear, or is not a simple everyday question, reply with exactly: " + NO_MATCH
].join(" ");
const MAX_Q = 200, MAX_A = 260, PER_MIN = 4, UPSTREAM_MS = 7000;
const hits = new Map();            // per device+IP, per worker instance (best effort; the app also limits itself)

function norm(s){ return String(s||"").toLowerCase().replace(/[’‘`]/g,"'").replace(/'s\b/g,"").replace(/'/g,"").replace(/(\d),(\d)/g,"$1$2").replace(/[^a-z0-9]+/g," ").trim(); }
export function blocked(text){
  const raw = String(text||""), n = norm(raw);
  if(!n) return true;
  if(/@|https?:|www\.|\d[\d\s().-]{5,}\d/.test(raw)) return true;
  if(n.split(" ").some(w => BLOCK_SET.has(w) || BLOCK_SET.has(w.replace(/s$/,"")))) return true;
  const nq = " "+n+" ";
  return BLOCK_PHRASES.some(p => nq.includes(" "+p+" "));
}
export function cleanAnswer(t){
  t = String(t||"").replace(/\s+/g," ").trim();
  const parts = t.match(/[^.!?]+[.!?]+/g) || [t];
  t = parts.map(p => p.trim()).slice(0,2).join(" ");
  if(!t || t.length > MAX_A || /https?:|www\.|\.com\b|@/.test(t) || blocked(t.replace(/\d[\d\s().-]{5,}\d/g,""))) return NO_MATCH;
  return t;
}
function rateOk(key){
  const now = Date.now(), t = (hits.get(key)||[]).filter(x => now-x < 60000);
  if(t.length >= PER_MIN){ hits.set(key, t); return false; }
  t.push(now); hits.set(key, t);
  if(hits.size > 5000) hits.clear();
  return true;
}
function cors(origin, env){
  const allow = String(env.ALLOWED_ORIGINS || "https://tri8602-del.github.io").split(",").map(s => s.trim());
  const ok = allow.includes(origin);
  return {"Access-Control-Allow-Origin": ok ? origin : allow[0], "Access-Control-Allow-Methods": "POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type", "Vary": "Origin", "Cache-Control": "no-store"};
}
function json(obj, status, h){ return new Response(JSON.stringify(obj), {status, headers: {...h, "Content-Type": "application/json"}}); }

export default {
  async fetch(req, env){
    const origin = req.headers.get("Origin") || "";
    const h = cors(origin, env);
    if(req.method === "OPTIONS") return new Response(null, {status: 204, headers: h});
    if(req.method !== "POST") return json({error: "POST only"}, 405, h);
    const allow = String(env.ALLOWED_ORIGINS || "https://tri8602-del.github.io").split(",").map(s => s.trim());
    if(!allow.includes(origin)) return json({answer: NO_MATCH, refused: "origin"}, 403, h);
    let body; try{ body = await req.json(); }catch(e){ return json({answer: NO_MATCH, refused: "bad json"}, 400, h); }
    const q = String(body && body.q || "").slice(0, MAX_Q);
    const device = String(body && body.device || "anon").slice(0, 64);
    const ip = req.headers.get("CF-Connecting-IP") || "local";
    if(!rateOk(device+"|"+ip)) return json({answer: NO_MATCH, refused: "rate"}, 429, h);
    if(blocked(q)) return json({answer: NO_MATCH, refused: "topic"}, 200, h);
    if(!env.AI_API_KEY) return json({answer: NO_MATCH, refused: "not configured"}, 200, h);
    const ctl = new AbortController(); const timer = setTimeout(() => ctl.abort(), UPSTREAM_MS);
    try{
      const r = await fetch(String(env.AI_BASE_URL || "https://api.openai.com/v1").replace(/\/$/,"") + "/chat/completions", {
        method: "POST", signal: ctl.signal,
        headers: {"Content-Type": "application/json", "Authorization": "Bearer " + env.AI_API_KEY},
        body: JSON.stringify({model: env.AI_MODEL || "gpt-4o-mini", temperature: 0.3, max_tokens: 70,
          messages: [{role: "system", content: SYSTEM}, {role: "user", content: q}]})
      });
      if(!r.ok) return json({answer: NO_MATCH, refused: "upstream " + r.status}, 200, h);
      const j = await r.json();
      const a = cleanAnswer(j && j.choices && j.choices[0] && j.choices[0].message && j.choices[0].message.content);
      return json({answer: a}, 200, h);
    }catch(e){ return json({answer: NO_MATCH, refused: "upstream error"}, 200, h); }
    finally{ clearTimeout(timer); }
  }
};
