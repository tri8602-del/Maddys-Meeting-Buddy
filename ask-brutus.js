/* ASK BRUTUS — Maddy's questions, answered in this order:
     1. this week's lesson bank   weeks/<Monday>/<midweek|sunday>/ask-brutus.json  (answer + 📖 source)
        (no bank -> the midweek week pack's BUDDY_FACTS, matched on whole words)
     2. built-in app + meeting bank   ask-brutus-builtin.js  (how to use the app; bored, hungry, bathroom…)
     3. built-in general bank          ask-brutus-builtin.js  (animals, colors, weather, numbers, Brutus…)
        2 and 3 are one pool; app/meeting answers get a small head start so they win close calls.
     4. a small AI (optional, online only) for SIMPLE everyday questions — labeled "Brutus thinks".
        Anything about the meeting, this week's lesson, the Bible, religion, death, scary/adult topics or
        personal info never leaves the iPad: it gets the Mom-or-Dad line. The AI URL is MMB_ASK_AI_URL below.
   Banks 1-3 work offline. No match anywhere = "Great question! Let's ask Mom or Dad after the meeting!"
   Schema of a week bank: {week, mode, title, source, noMatch, suggested:[qa ids], qa:[{id, q, keys:[...], a, src}]} */
(function(root){
  /* AI endpoint (a Cloudflare worker, see ai-worker/README.md). Empty = AI off; banks still work.
     localStorage "mmb_ask_ai_url" overrides it (for testing). */
  const MMB_ASK_AI_URL = "";
  const NO_MATCH = "Great question! Let’s ask Mom or Dad after the meeting!";

  const STOP = new Set(("a an the is are was were be been am i me my you your he him his she her it its we us our they them their " +
    "what whats who whos why how when where which do does did can could would should will shall to of in on at for with from by " +
    "and or but so if about tell please brutus buddy that this there here have has had get got any some just really very " +
    "im ive dont doesnt cant wont isnt thats theres lets oh ok okay um uh hey").split(" "));
  function norm(s){
    return String(s||"").toLowerCase().replace(/[’‘`]/g,"'").replace(/'s\b/g,"").replace(/'/g,"")
      .replace(/(\d),(\d)/g,"$1$2").replace(/[^a-z0-9]+/g," ").trim();
  }
  function stem(w){ return w.length>4 ? w.replace(/(ing|ed|es|s)$/,"") : w; }
  function words(s){ return norm(s).split(" ").filter(w => w && !STOP.has(w)).map(stem); }
  /* Real words that are one letter away from a bank word ("story"/"store", "house"/"horse") never count as typos. */
  const REAL = new Set(("story stories store stare share short sport shore snake snack there where three those these house horse mouse moose " +
    "funny sunny bunny money honey phone price prize white write while whale smile small smell spell shell still steal steel " +
    "fight light night right might sight eight weight tight bright plane plant place plate space spice slice twice voice " +
    "sheep sleep steep sweep cheap cheek check chick thick trick track truck stuck stick stack black block clock flock " +
    "brown crown drown frown clown cloud proud round sound found pound mound wound world words worms sword board beard bread " +
    "dream cream green great treat tread trees three threw throw grow glow blow flow show snow know knew") .split(" "));
  // a typo'd single word or vocabulary word: one typo allowed on longer words (kids spell creatively)
  function near(a,b,exact){
    if(a===b) return true;
    if(exact || REAL.has(a)) return false;
    if(a.length<5 || b.length<5 || Math.abs(a.length-b.length)>1) return false;
    let i=0,j=0,e=0;
    while(i<a.length && j<b.length){
      if(a[i]===b[j]){i++;j++;continue}
      if(++e>1) return false;
      if(a.length>b.length) i++; else if(b.length>a.length) j++;
      else if(a[i]===b[j+1] && a[i+1]===b[j]){ i+=2; j+=2; }     // swapped letters ("frist")
      else {i++;j++}
    }
    return e + (a.length-i) + (b.length-j) <= 1;
  }
  function entryWords(entry){
    if(!entry._w) entry._w = [...new Set(words(entry.q).concat(...(entry.keys||[]).map(words)))];
    return entry._w;
  }
  function score(entry, q, exact){
    const nq = " "+norm(q)+" ", qw = words(q);
    if(!qw.length) return 0;
    let s = 0;
    for(const k of entry.keys||[]){
      const nk = norm(k); if(!nk || !words(nk).length) continue;    // a key made only of little words ("where", "how") never counts
      if(nq.includes(" "+nk+" ")) s += 2 + nk.split(" ").length;     // whole key phrase found
      else if(nk.indexOf(" ")<0 && qw.some(w => near(w, stem(nk), exact))) s += 2;   // typo'd single-word key
    }
    const ew = entryWords(entry);
    let hit = 0;
    for(const w of qw) if(ew.some(e => near(w,e,exact))) hit++;
    s += hit * 1.5 + (hit/qw.length);
    return s;
  }
  // Best entry. raw = its own score (must reach 3 to count); bonus only breaks close calls between banks.
  function best(list, q, bonus, exact){
    let top=null, topS=0, topRaw=0; const nq = norm(q);
    for(const e of list||[]){
      // the exact question (a tapped chip, or "Who are you?" which is all little words) always wins
      const raw = norm(e.q)===nq ? 100 : score(e,q,exact), s = raw + ((bonus && bonus(e)) || 0);
      if(s>topS){ topS=s; top=e; topRaw=raw; }
    }
    return {entry:top, score:topS, raw:topRaw};
  }
  function answer(bank, q){
    if(!bank || !bank.qa || !norm(q)) return null;
    const b = best(bank.qa, q);
    return b.score >= 3 ? b.entry : null;
  }
  function suggestions(bank, asked, n){
    if(!bank || !bank.qa) return [];
    const byId = {}; bank.qa.forEach(e => byId[e.id]=e);
    const order = (bank.suggested||[]).map(id => byId[id]).filter(Boolean).concat(bank.qa);
    const out = [], seen = new Set();
    for(const e of order){ if(seen.has(e.id) || (asked && asked.has(e.id))) continue; seen.add(e.id); out.push(e); if(out.length>=(n||5)) break; }
    return out;
  }
  const BUILTIN_CHIPS = ["over","stars","bored","bathroom","you-dog","chest-word","draw","joke","hungry","song"];
  function builtinSuggestions(asked, n){
    const all = root.ASK_BRUTUS_BUILTIN || [];
    return suggestions({qa: all, suggested: BUILTIN_CHIPS.filter(id => all.some(e => e.id===id))}, asked, n)
      .filter(e => BUILTIN_CHIPS.includes(e.id));
  }
  const cache = {};
  function load(folder){          // folder relative to the page, e.g. "weeks/2026-11-23/sunday"
    if(!folder) return Promise.resolve(null);
    if(!cache[folder]) cache[folder] = fetch(folder.replace(/\/$/,"") + "/ask-brutus.json")
      .then(r => r.ok ? r.json() : null).then(b => (b && Array.isArray(b.qa) && b.qa.length) ? b : null).catch(() => null);
    return cache[folder];
  }

  /* ---------- GUARD: what may never go to the AI (keep in sync with ai-worker/worker.js) ---------- */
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
  const GENERIC_KEYS = new Set(["about","today","this week","theme","article","lesson","study","help","feel","like","what","who","why","good","happy","new"]);
  function lessonTerms(bank, facts){
    const terms = new Set();
    const add = s => { const n = norm(s); if(n && !GENERIC_KEYS.has(n) && n.length>2 && words(n).length) terms.add(n); };
    (bank && bank.qa || []).forEach(e => {
      (e.keys||[]).forEach(add);
      // proper nouns in questions/answers (Gideon, Ezekiel, Gloria…), not the first word of a sentence
      String(e.q+" "+e.a).replace(/(?:^|[^.!?“"]\s)([A-Z][a-z]{2,})/g, (m,w) => { const l=w.toLowerCase(); if(!STOP.has(l) && !/^(mom|dad|maddy|brutus|yes|no|then|she|him|did|they|when|what|the|this|that|now|one|great)$/.test(l)) add(w); return m; });
    });
    if(bank && bank.title) words(bank.title).forEach(w => w.length>3 && add(w));
    (facts||[]).forEach(f => (f.keys||[]).forEach(add));
    return terms;
  }
  function hasTerm(text, terms){
    const nq = " "+norm(text)+" ";
    for(const t of terms) if(nq.includes(" "+t+" ")) return true;
    return false;
  }
  function blocked(text, terms){
    const raw = String(text||""), n = norm(raw);
    if(!n) return true;
    if(/@|https?:|www\.|\d[\d\s().-]{5,}\d/.test(raw)) return true;            // emails, links, phone-ish numbers
    const toks = n.split(" ");
    if(toks.some(w => BLOCK_SET.has(w) || BLOCK_SET.has(w.replace(/s$/,"")))) return true;
    const nq = " "+n+" ";
    if(BLOCK_PHRASES.some(p => nq.includes(" "+p+" "))) return true;
    if(terms && hasTerm(raw, terms)) return true;
    return false;
  }
  function outputOk(t){
    if(!t || typeof t!=="string") return false;
    if(t.length > 260) return false;
    if(/https?:|www\.|\.com\b|@/.test(t)) return false;
    if(blocked(t.replace(/\d[\d\s().-]{5,}\d/g,""))) return false;
    return true;
  }
  function tidy(t){
    t = String(t||"").replace(/\s+/g," ").trim();
    const parts = t.match(/[^.!?]+[.!?]+/g) || [t];
    return parts.map(p => p.trim()).slice(0,2).join(" ");
  }

  /* ---------- AI (optional) ---------- */
  const RL_KEY = "mmb_ask_ai_times", PER_MIN = 3, PER_HOUR = 20, TIMEOUT_MS = 8000;
  function aiUrl(){ try{ return localStorage.getItem("mmb_ask_ai_url") || MMB_ASK_AI_URL; }catch(e){ return MMB_ASK_AI_URL; } }
  function deviceId(){
    try{ let id = localStorage.getItem("mmb_ask_device"); if(!id){ id = Math.random().toString(36).slice(2)+Date.now().toString(36); localStorage.setItem("mmb_ask_device", id); } return id; }
    catch(e){ return "anon"; }
  }
  function rateOk(){
    try{
      const now = Date.now(), t = JSON.parse(localStorage.getItem(RL_KEY)||"[]").filter(x => now-x < 3600000);
      if(t.filter(x => now-x < 60000).length >= PER_MIN || t.length >= PER_HOUR) return false;
      t.push(now); localStorage.setItem(RL_KEY, JSON.stringify(t)); return true;
    }catch(e){ return true; }
  }
  async function askAI(text){
    const url = aiUrl();
    if(!url || (typeof navigator!=="undefined" && navigator.onLine===false) || !rateOk()) return null;
    const ctl = typeof AbortController!=="undefined" ? new AbortController() : null;
    const timer = setTimeout(() => ctl && ctl.abort(), TIMEOUT_MS);
    try{
      const r = await fetch(url, {method:"POST", headers:{"Content-Type":"application/json"},
        body: JSON.stringify({q: String(text).slice(0,200), device: deviceId()}), signal: ctl ? ctl.signal : undefined});
      if(!r.ok) return null;
      const j = await r.json();
      const t = tidy(j && j.answer);
      return outputOk(t) && t !== NO_MATCH ? t : null;
    }catch(e){ return null; }
    finally{ clearTimeout(timer); }
  }

  /* ---------- live answers (@progress etc.) ---------- */
  const NUM = {zero:0,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,thirteen:13,fourteen:14,fifteen:15,sixteen:16,seventeen:17,eighteen:18,nineteen:19,twenty:20};
  function mathAnswer(text){
    const n = norm(text).replace(/\b(zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty)\b/g, w => NUM[w]);
    const m = n.match(/(\d{1,4}) (plus|add|and|minus|take away|times|x|multiplied by) (\d{1,4})/) ||
              String(text).match(/(\d{1,4})\s*([+\-*x×])\s*(\d{1,4})/);
    if(!m) return null;
    const a = +m[1], b = +m[3], op = m[2];
    let r, w;
    if(/plus|add|and|\+/.test(op)){ r = a+b; w = "plus"; }
    else if(/minus|take|-/.test(op)){ r = a-b; w = "minus"; }
    else { r = a*b; w = "times"; }
    return a+" "+w+" "+b+" is "+r+"!";
  }
  function fill(a, text, ctx){
    const c = (typeof ctx==="function" ? ctx() : ctx) || {};
    if(a === "@math") return mathAnswer(text) || "I love numbers! Try asking like this: what is 3 plus 4?";
    if(a === "@progress"){
      if(c.progress) return c.progress;
      if(c.total){
        const left = c.total - c.part;
        let s = "We're on part "+c.part+" of "+c.total+(c.title ? ": "+c.title : "")+".";
        s += left<=0 ? " This is the last part — almost done!" : " "+left+" more part"+(left===1?"":"s")+" after this.";
        if(c.minutesLeft>0) s += " About "+c.minutesLeft+" minutes left.";
        return s;
      }
      return "Look at the top of the screen to see which part we're on. You're doing great — keep listening!";
    }
    if(a === "@time"){ const d = new Date(), h = d.getHours(); return "It's "+(h%12||12)+":"+String(d.getMinutes()).padStart(2,"0")+" "+(h<12?"AM":"PM")+". Look at the little clock at the top too!"; }
    return a.replace("@parttitle", c.title ? "Right now it's: "+c.title+"." : "Look at the part title on your screen.")
            .replace("@today", "Today is "+["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"][new Date().getDay()]+".");
  }

  /* ---------- the pipeline ---------- */
  function factsAnswer(facts, text){          // old week packs: BUDDY_FACTS, matched on whole words/phrases only
    const nq = " "+norm(text)+" ";
    for(const f of facts||[]) if((f.keys||[]).some(k => { const nk = norm(k); return nk && nq.includes(" "+nk+" "); })) return f;
    return null;
  }
  function localReply(text, o){
    o = o || {};
    const q = String(text||"").trim();
    if(!norm(q)) return {kind:"none", t:""};
    const noMatch = (o.bank && o.bank.noMatch) || NO_MATCH;
    // 1. lesson bank. A built-in app/meeting answer wins only when it fits at least as well
    //    (so "I need the bathroom", "I am scared" or "where do secret words come from" are never answered with a lesson line);
    //    a general answer only when it fits far better ("what kind of dog are you" vs a lesson key "kind").
    const pool = root.ASK_BRUTUS_BUILTIN || [];
    const sensitive = blocked(q);                       // static guard: religion, death, scary, adult, personal…
    // sensitive questions: no typo-matching, so "scary story" can't turn into "store"
    const b = best(pool.filter(e => e.kind!=="general" || !sensitive), q, e => e.kind==="general" ? 0 : 0.5, sensitive);
    const builtinHit = b.entry && b.raw >= 3 ? b.entry : null;
    if(o.bank){
      const w = best(o.bank.qa, q);
      const builtinWins = builtinHit && (builtinHit.kind!=="general" ? b.score >= w.score : (b.score >= w.score*1.5 && b.score >= w.score+3));
      if(w.entry && w.score >= 3 && !builtinWins)
        return {kind:"week", t:w.entry.a, src:w.entry.src||"", qid:w.entry.id};
    } else if(o.facts){ const f = factsAnswer(o.facts, q); if(f) return {kind:"week", t:f.ans, src:""}; }
    // 2 + 3. built-in pool (general answers are skipped for sensitive questions)
    if(builtinHit) return {kind:builtinHit.kind, t:fill(builtinHit.a, q, o.ctx), src:"", qid:builtinHit.id};
    const terms = lessonTerms(o.bank, o.facts);
    const lesson = hasTerm(q, terms);
    const m = !lesson && !sensitive && mathAnswer(q); if(m) return {kind:"general", t:m, src:"", qid:"math"};
    if(lesson || sensitive || blocked(q, terms)) return {kind:"blocked", t:noMatch, src:""};
    return {kind:"ai-candidate", t:noMatch, src:""};
  }
  async function reply(text, o){
    const r = localReply(text, o);
    if(r.kind !== "ai-candidate") return r;
    if(o && o.allowAI === false) return {kind:"nomatch", t:r.t, src:""};
    const t = await askAI(text);
    return t ? {kind:"ai", t, src:""} : {kind:"nomatch", t:r.t, src:""};
  }

  root.AskBrutus = {load, answer, suggestions, builtinSuggestions, norm, score, reply, localReply, blocked, outputOk, lessonTerms,
    aiUrl, NO_MATCH, AI_LABEL: "🐾 Brutus thinks", BLOCK_WORDS, BLOCK_PHRASES};
})(typeof self !== "undefined" ? self : this);
