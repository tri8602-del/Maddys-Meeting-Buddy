/* MIDWEEK week pack — loaded by index.html before the app engine (see README "Weekly update").
   Week of December 28, 2026–January 3, 2027 · Ezekiel 9–10. Source: Life and Ministry Meeting Workbook,
   November–December 2026 (wol.jw.org / jw.org), and Walk Courageously With God (wcg) chapter 23.
   Image paths are relative to index.html. */

/* Song titles and lead sheets used by this week's parts (pages from songs/, the "Sing Out Joyfully" book). */
const SONG_TITLES = {
  119: "Song 119 — We Must Have Faith",
  60: "Song 60 — It Means Their Life",
  135: "Song 135 — Jehovah’s Warm Appeal: “Be Wise, My Son”"
};
const SONG_SHEETS = {
  119: ["songs/119-1.png"],
  60: ["songs/060-1.png", "songs/060-2.png"],
  135: ["songs/135-1.png", "songs/135-2.png"]
};
const SONG_LYRICS = {};


/* ============================================================
   WEEK PACK — edit this block when the meeting changes.
   Required: id, heading, range, start [Y,M,D,h,m,s] (month 0-11),
   secretWord, secretChoices, secretHint, secretFoundBlurb,
   meetingParts[], PART_CHECKS[] (one per part), PART_GAMES[] (one per part).
   Songs: set part.song to a number that exists in SONG_SHEETS.
   ============================================================ */
const WEEK = {
  id: "2026-12-28",
  heading: "Ezekiel 9–10",
  range: "December 28, 2026–January 3, 2027",
  start: [2026, 11, 29, 19, 0, 0],
  secretKind: "word",
  secretWord: "Sling",
  secretChoices: ["Sling","Crown","Sword","Basket"],
  secretHint: "Listen in the Congregation Bible Study. David took off Saul’s armor and chose his own weapons: his shepherd’s staff and this!",
  secretFoundBlurb: "David chose his own weapons — his shepherd’s staff and his sling. He prevailed over the giant Goliath with a sling and a stone!",
  chestCode: "sling",
  prizeText: "Congratulations — you had a perfect meeting! Mommy and Daddy will take you to get one thing from Sheetz!"
};

const meetingParts = [
  {section:"Opening",title:"Song 119 and Opening Comments",minutes:1,kind:"normal",song:119,
    listen:"Stand ready for song 119, then listen to the opening comments.",
    buddy:"This meeting is Ezekiel 9 and 10. Listen for the mark that kept people safe, and for young David, who bravely stood up to the giant Goliath!",
    html:`<div class="material-block"><strong>Song 119 and Prayer</strong> — We Must Have Faith</div>
<div class="material-block">Opening Comments <em>(1 min.)</em></div>`},
  {section:"Treasures From God’s Word",title:"Help Others to Survive Armageddon",minutes:10,kind:"answer",
    listen:"In Ezekiel’s vision, who received a mark to keep them safe?",
    buddy:"In Ezekiel’s vision, the Israelites who showed they hated wickedness received a mark on their foreheads to keep them safe. We can help others turn to Jehovah right up until Armageddon begins.",
    html:`<div class="material-block"><ul>
<li>Israelites who showed their heartfelt rejection of wickedness received a symbolic mark to keep them safe from destruction <strong>(Eze 9:4; rr 173 ¶6)</strong></li>
<li>Those without the mark lost their lives when Jerusalem was destroyed <strong>(Eze 9:5, 6)</strong></li>
<li>We can help others turn to Jehovah right up until Armageddon begins <strong>(w25.08 31 ¶1-2, 6)</strong></li>
</ul></div>
<div class="source-pic"><img src="weeks/2026-12-28/midweek/mwb-armageddon.jpg" alt="Collage: A couple stay zealous in the ministry while awaiting prophecies leading up to Armageddon."><p>A couple stay busy in the ministry while they wait for the events that lead up to Armageddon.</p></div>
<div class="material-block">The mark was put on the foreheads of those who were “sighing and groaning” over the detestable things being done in the city. They were deeply grieved over the bad things in Jerusalem, and they showed their devotion to pure worship. In his mercy, Jehovah would spare these deserving ones. <em>(rr 173 ¶6)</em></div>
<div class="material-block">Jesus said the good news of the Kingdom would be preached in all the inhabited earth, “and then the end will come.” We will continue to preach the good news until just before that final end. <em>(w25.08 31 ¶1-2)</em></div>`},
  {section:"Treasures From God’s Word",title:"Spiritual Gems",minutes:10,kind:"questions",
    listen:"Why did Jehovah include “the house of Israel” in this judgment message?",
    buddy:"Jehovah kept the Israelites of the northern kingdom in view, even long after their capital Samaria fell. Jerusalem was the capital of the whole nation, so its fall was Jehovah’s judgment against not just Judah but the nation of Israel as a whole.",
    questions:["Eze 9:9—Why did Jehovah include “the house of Israel” in this judgment message?","What spiritual gems from this week’s Bible reading would you like to share?"],
    html:`<div class="material-block review-question"><p><strong>Eze 9:9</strong> — Why did Jehovah include “the house of Israel” in this judgment message? <strong>(it “Chronology” ¶104)</strong></p></div>
<div class="material-block">Jehovah continued to keep the Israelites of the exiled northern kingdom in view, and the messages of his prophets continued to include them long beyond the fall of Samaria. Their interests were still represented in the capital city of Jerusalem, and its fall in 607 B.C.E. was an expression of Jehovah’s judgment against not Judah alone but the nation of Israel as a whole. <em>(it “Chronology” ¶104)</em></div>
<div class="material-block"><p class="review-question">What spiritual gems from this week’s Bible reading would you like to share?</p></div>`},
  {section:"Treasures From God’s Word",title:"Bible Reading",minutes:4,kind:"answer",
    listen:"Follow Ezekiel 9:1-11. What did Jehovah tell the man clothed in linen to do?",
    buddy:"This reading is Ezekiel 9:1-11. Jehovah told a man clothed in linen, who had a secretary’s inkhorn, to go through Jerusalem and put a mark on the foreheads of the people who were sighing and groaning over the bad things done in the city.",
    html:`<div class="material-block"><strong>Ezekiel 9:1-11</strong> <em>(th study 5)</em></div>
<div class="material-block">In a vision, Ezekiel saw six men coming, each with a weapon, and one man among them clothed in linen, with a secretary’s inkhorn at his waist. Jehovah said to the man in linen: “Go through the city, through Jerusalem, and put a mark on the foreheads of the men who are sighing and groaning over all the detestable things that are being done in the city.” The others were told not to go near any man who had the mark. At the end, the man clothed in linen brought back word: “I have done just as you have commanded me.”</div>
<div class="material-block">The reader works on <em>Study 5</em>, Accurate Reading, from the <em>Apply Yourself to Reading and Teaching</em> brochure.</div>`},
  {section:"Apply Yourself to the Field Ministry",title:"Starting a Conversation",minutes:3,kind:"answer",
    listen:"House to house. How can being helpful help us start a conversation?",
    buddy:"We can look for good chances to help the person in practical ways. Acts of kindness can open the door to a conversation!",
    html:`<div class="material-block"><strong>HOUSE TO HOUSE.</strong> Feature a video from the Teaching Toolbox. <em>(lmd lesson 3 point 5)</em></div>
<div class="material-block">Be helpful. Look for appropriate opportunities to help the person in practical ways. Acts of kindness can open the door to a conversation.</div>`},
  {section:"Apply Yourself to the Field Ministry",title:"Following Up",minutes:4,kind:"answer",
    listen:"House to house. The householder asks a question. How can a video help?",
    buddy:"When the householder asks a question, we can introduce and discuss a video. We share information that answers his questions and helps him in practical ways.",
    html:`<div class="material-block"><strong>HOUSE TO HOUSE.</strong> Introduce and discuss a video to answer a question that the householder raises. <em>(lmd lesson 9 point 5)</em></div>
<div class="material-block">Share information that addresses his needs. As soon as possible, demonstrate how a Bible study can answer his questions and can help him in practical ways.</div>`},
  {section:"Apply Yourself to the Field Ministry",title:"Explaining Your Beliefs",minutes:5,kind:"answer",
    listen:"A demonstration. How can a video help a relative understand why we believe in creation?",
    buddy:"In the demonstration, a video from the series Was It Designed? helps a relative understand why we believe in creation. We speak in a natural, sincere way, from the heart.",
    html:`<div class="material-block"><strong>Demonstration.</strong> Introduce and discuss a video from the series <em>Was It Designed?</em> to help a relative understand why you believe in creation. <em>(th study 2)</em></div>
<div class="material-block"><em>Study 2</em>, Conversational Manner: Speak in a natural, sincere way that conveys how you feel about the topic and your listeners. Speak from the heart. Think about why your listeners need to hear the message, and focus on them.</div>`},
  {section:"Living as Christians",title:"Song 60 — It Means Their Life",minutes:0,kind:"song",song:60,
    listen:"Follow the words. This song is about telling people the good news.",
    buddy:"“It means their life, but not just theirs; it means our own life as well.” We tell people the good news because it means life!",
    html:`<div class="material-block"><strong>Song 60</strong> — It Means Their Life</div>`},
  {section:"Living as Christians",title:"Save Yourself and Those Who Listen to You",minutes:15,kind:"normal",
    listen:"How can we save ourselves and those who listen to us?",
    buddy:"We pay constant attention to ourselves and to our teaching. We keep spiritually strong, and we keep working to improve our teaching skills. Our videos can help us do both!",
    html:`<div class="material-block"><strong>Discussion</strong> <em>(15 min.)</em></div>
<div class="material-block">How can we save ourselves and those who listen to us? By paying constant attention to ourselves and to our teaching. <strong>(1Ti 4:16)</strong> We can pay constant attention to ourselves by keeping spiritually strong in order to reject the world’s wicked conduct. We can pay constant attention to our teaching by always working to improve our teaching skills. Our videos can help us do both.</div>
<div class="source-pic"><img src="weeks/2026-12-28/midweek/mwb-videos.jpg" alt="A collage of various forms of videos produced by the organization over time."><p>Videos the organization has made over the years to teach.</p></div>
<div class="review-list">
<div class="review-question">Play the VIDEO <em>Our History in Motion — Teaching Through Film and Video.</em> Then: <strong>How has our modern-day organization used film and video to teach?</strong></div>
<div class="review-question"><strong>Which videos have touched your heart or helped your family?</strong></div>
<div class="review-question"><strong>What are some ways to use videos in our ministry, and how can we prepare to use them?</strong></div>
</div>`},
  {section:"Congregation Bible Study",title:"David — He Stood Up to a Giant",minutes:30,kind:"cbs",
    listen:"Listen for how young David showed courage, and for the weapons he chose.",
    buddy:"Young David stood up to the giant Goliath, who was about 9.5 feet tall! David chose his own weapons, his shepherd’s staff and his sling, and he came in the name of Jehovah. David trusted Jehovah, and Jehovah helped him win!",
    html:`<div class="cbs-reference"><strong>Walk Courageously With God</strong> — chapter 23<br>Read: 1 Samuel 16:13, 18, 19; 17:1-54</div>
<div class="source-pic"><img src="weeks/2026-12-28/midweek/wcg-david-goliath.jpg" alt="David whirling a stone in a sling over his head and running toward Goliath. Goliath, with his armor-bearer at his side, advances toward David while taunting him."><p>David whirls a stone in his sling and runs toward Goliath.</p></div>
<div class="story-text">
<p>David looked across the floor of the valley of Elah, and there stood the man — Goliath! The armor-bearer at his side was likely a normal-sized man. So, even from a distance, Goliath surely looked immense. He loomed some 2.9 meters (9.5 ft) tall, and his strength matched his size. Most people must have felt tiny and weak when they saw him. But as David looked at Goliath, he had a different view, one that gave him courage.</p>
<p>David had been anointed by the prophet Samuel, and the prophet had said that David would eventually serve as Israel’s next king. Jehovah’s spirit then began to work on the boy in powerful ways. David was known as “a courageous, mighty warrior,” although he was still too young to join the army. He had come to this battlefield at the request of his father, Jesse, who wanted him to see how his brothers were faring in the army of Israel. Likely, David was still in his teens.</p>
<p>When he arrived at the Valley of Elah, David saw that the two armies, the Israelite and the Philistine, had been locked in a stalemate for weeks. They faced each other across the valley. Then the Philistine champion Goliath came out and loudly taunted the Israelites. David could hardly believe his ears — this pagan warrior was, in effect, ridiculing Jehovah God! David began asking the soldiers about Goliath and about how King Saul might reward a man who defeated this Philistine who dared to taunt Jehovah’s army. David’s older brother Eliab rebuked David and questioned his motives. But David kept right on trying to encourage the soldiers.</p>
<p>David’s words were reported to King Saul, who summoned him. David tried to encourage the king, saying: “Let no one lose heart [or, “courage”] because of [Goliath].” He volunteered to “go and fight with this Philistine” himself. Saul objected at first, for he was sure that David would be slaughtered. But David told the king about how Jehovah had already enabled him to do remarkable things, such as killing a lion and a bear that attacked his father’s flocks. Saul finally relented, and he had David put on the king’s own armor and take up his sword. David was not used to such equipment, so he removed it all and chose his own weapons instead — his shepherd’s staff and his sling.</p>
<p>As David emerged onto the valley floor, he stopped at a streambed and picked up five smooth stones. Then he approached his huge foe on the battlefield. As soon as Goliath caught sight of the youth, the giant’s voice boomed, ridiculing David for coming against him “with sticks,” likely meaning his shepherd’s staff. Goliath might not have noticed the sling, which was well-known as a powerful weapon in skilled hands.</p>
<p>David answered: “You are coming against me with sword and spear and javelin, but I am coming against you in the name of Jehovah of armies, the God of the battle line of Israel, whom you have taunted.” David thus revealed the source of his courage. He did not compare himself to Goliath. He compared Goliath to Jehovah God! So David was sure that he could bring that giant down and that the Philistines would suffer a great defeat.</p>
<p>David ran toward his foe. The youth reached into his bag, selected a stone, put it in his sling, and began to whirl it. If Goliath only now noticed the sling, it was too late. David released the stone, which hurtled to its target and sank into Goliath’s forehead. The giant fell “facedown on the ground,” and David made sure that he was dead. Now the army of Israel found its courage. The men broke into shouting and attacked the Philistines. God’s people won a great victory that day. The courage of young David inspired them, as it has inspired people of faith ever since.</p>
</div>
<div class="material-block"><em>As a youth, David faced a colossal foe in order to defend Jehovah’s name.</em></div>
<div class="review-question"><strong>For discussion:</strong> In what ways did young David show courage?</div>`},
  {section:"Congregation Bible Study",title:"Dig Deeper",minutes:0,kind:"cbs",
    listen:"Pick one Dig Deeper question and try to answer it.",
    buddy:"David’s courageous ancestors included Ruth and Boaz. An ancient stone fragment mentions the “House of David,” which shows David was a real person. As a shepherd, David looked after his father’s sheep and even rescued them from a lion and a bear.",
    html:`<div class="review-list">
<div class="review-question"><strong>1. Who were some of David’s courageous ancestors? (Matt. 1:5, 6; Luke 3:31-38; w12 10/1 24 ¶3)</strong></div>
<div class="review-question"><strong>2. What supports the authenticity of this account? (wp16.5 13) A</strong></div>
<div class="source-pic"><img src="weeks/2026-12-28/midweek/wcg-house-david.jpg" alt="Picture A: Fragment from the ninth century B.C.E. referring to the “House of David”"><p>Picture A: Fragment from the ninth century B.C.E. referring to the “House of David.” <em>(Collection the Israel Antiquities Authority. Photo © The Israel Museum, by Meidad Suchowolski)</em></p></div>
<div class="review-question"><strong>3. Describe young David’s life as a shepherd. (w11 9/1 27 ¶1–28 ¶1) B</strong></div>
<div class="source-pic"><img src="weeks/2026-12-28/midweek/wcg-shepherd.jpg" alt="Picture B: A shepherd with his flock of sheep on a sprawling green slope in the countryside."><p>Picture B: A shepherd with his flock of sheep. <em>(Todd Bolen/BiblePlaces.com)</em></p></div>
<div class="review-question"><strong>4. How do we know that David was often underestimated by others? (w21.03 3 ¶6; it “Eliab” No. 4 ¶1)</strong></div>
</div>`},
  {section:"Congregation Bible Study",title:"Reflect on the Lessons",minutes:0,kind:"cbs",
    listen:"How might David’s example help you to battle your fears?",
    buddy:"David trusted Jehovah, his close Friend. When we face something scary, we can pray and look to Jehovah for strength, just like David did.",
    html:`<div class="review-list">
<div class="review-question"><strong>How might David’s example help you to battle . . .</strong>
<ul><li>your fears? C</li><li>sinful desires?</li></ul></div>
<div class="source-pic"><img src="weeks/2026-12-28/midweek/wcg-classroom.jpg" alt="Picture C: A teenage boy in a classroom listening respectfully as a science teacher gestures toward a skull and addresses the boy directly."><p>Picture C: A boy listens respectfully as his teacher talks to him in class.</p></div>
<div class="review-question"><strong>What effect may your courage have on others? (1 Sam. 17:50-53)</strong></div>
<div class="review-question"><strong>In what other ways might you imitate the courage of David in this account?</strong></div>
</div>`},
  {section:"Congregation Bible Study",title:"Meditate on the Bigger Picture",minutes:0,kind:"cbs",
    listen:"What does the story of David teach you about Jehovah?",
    buddy:"David said Jehovah rescued him from the lion and the bear, and Jehovah would rescue him from Goliath. “The battle belongs to Jehovah!”",
    html:`<div class="review-list">
<div class="review-question"><strong>What does this account teach me about Jehovah?</strong></div>
<div class="review-question"><strong>How does the account tie in with Jehovah’s purposes?</strong></div>
<div class="review-question"><strong>In the resurrection, what would I like to ask David about this part of his life?</strong></div>
</div>
<div class="material-block"><strong>Learn More:</strong> In this song for children, learn what made David so courageous. <em>David — An Example for Youths</em> (2:35)</div>`},
  {section:"Closing",title:"Concluding Comments",minutes:3,kind:"normal",song:135,
    listen:"Listen for the concluding comments, then sing song 135.",
    buddy:"You did it. Song 135 — Jehovah’s Warm Appeal: “Be Wise, My Son.” “Beloved son and precious daughter, be wise and make my heart rejoice!”",
    html:`<div class="material-block"><strong>Concluding Comments</strong> <em>(3 min.)</em></div>
<div class="material-block"><strong>Song 135 and Prayer</strong> — Jehovah’s Warm Appeal: “Be Wise, My Son”</div>`}
];

/* WEEK PACK — listening checks, one per meetingParts index */
const PART_CHECKS = [
  {q:"What is the opening song tonight?", opts:["Song 119 — We Must Have Faith","Song 7","Song 1"], a:0, hint:"Look at the song button."},
  {q:"In Ezekiel’s vision, people who hated wickedness received a… to keep them safe.", opts:["Mark","Hat","Sticker book"], a:0, hint:"Treasures, Ezekiel 9:4."},
  {q:"Ezekiel 9:9 mentions “the house of…”.", opts:["Israel","Cards","Bricks"], a:0, hint:"Spiritual Gems."},
  {q:"Jehovah told the man clothed in linen to put a mark on people’s…", opts:["Foreheads","Shoes","Hands"], a:0, hint:"Ezekiel 9:4."},
  {q:"Acts of… can open the door to a conversation.", opts:["Kindness","Thunder","Sleeping"], a:0, hint:"Starting a Conversation."},
  {q:"On a follow-up, we can use a… to answer the householder’s question.", opts:["Video","Trampoline","Sandwich"], a:0, hint:"Following Up."},
  {q:"A video from the series Was It Designed? helps a relative understand why we believe in…", opts:["Creation","Magic tricks","Video games"], a:0, hint:"Explaining Your Beliefs."},
  {q:"Song 60 is…", opts:["It Means Their Life","A song about fishing","A birthday song"], a:0, hint:"Look at the song button."},
  {q:"We save ourselves and those who listen to us by paying constant attention to ourselves and to our…", opts:["Teaching","Toys","Snacks"], a:0, hint:"1 Timothy 4:16."},
  {q:"Who did young David stand up to?", opts:["Goliath","Jonathan","A puppy"], a:0, hint:"Congregation Bible Study."},
  {q:"Picture A is a stone fragment that mentions the “House of…”.", opts:["David","Goliath","Saul"], a:0, hint:"Dig Deeper."},
  {q:"David’s example can help us battle our…", opts:["Fears","Pancakes","Socks"], a:0, hint:"Reflect on the Lessons."},
  {q:"David said: “The battle belongs to…”.", opts:["Jehovah","Goliath","The king"], a:0, hint:"1 Samuel 17:47."},
  {q:"The closing song is…", opts:["Song 135 — Jehovah’s Warm Appeal: “Be Wise, My Son”","Song 119","Song 10"], a:0, hint:"Stay for the last song."}
];

/* WEEK PACK — portraits for this week's games (new pictures made for this week, kept in this week's folder) */
const WHO_PORTRAITS = {
  david:"weeks/2026-12-28/midweek/who-david.jpg",
  goliath:"weeks/2026-12-28/midweek/who-goliath.jpg",
  saul:"weeks/2026-12-28/midweek/who-saul.jpg"
};
const WISE_PORTRAITS = {
  wise:"weeks/2026-12-28/midweek/wise-marked.jpg",
  unwise:"weeks/2026-12-28/midweek/unwise-ignore.jpg"
};
/* WEEK PACK — little games, one per meetingParts index, different from the check */
const PART_GAMES = [
  null,
  {kind:"wise", title:"Show we hate wickedness?",
    prompts:[
      {q:"I feel sad when I see people do bad things.", a:"wise"},
      {q:"I copy the bad things people around me do.", a:"unwise"},
      {q:"I help others turn to Jehovah.", a:"wise"},
      {q:"I don’t care when people are mean.", a:"unwise"},
      {q:"I stay busy telling others the good news.", a:"wise"},
      {q:"I say Jehovah is not seeing what I do.", a:"unwise"}
    ]
  },
  {kind:"quiz", title:"The house of Israel", done:"Jehovah kept all of his people in view — the whole nation of Israel!",
    qs:[
      {q:"The capital of the northern kingdom was…", opts:[{t:"Samaria",a:true},{t:"The moon",a:false}]},
      {q:"Jerusalem was the capital city of…", opts:[{t:"The whole nation",a:true},{t:"The Philistines",a:false}]},
      {q:"Jehovah’s prophets kept sending messages that included the…", opts:[{t:"Northern kingdom",a:true},{t:"Penguins",a:false}]},
      {q:"The fall of Jerusalem was Jehovah’s judgment against…", opts:[{t:"The nation of Israel as a whole",a:true},{t:"Nobody",a:false}]}
    ]
  },
  {kind:"order", title:"The man with the inkhorn",
    feed:"Ezekiel 9:1-11",
    done:"Jehovah saw the ones who hated wickedness, and he cared for them!",
    steps:[
      "Ezekiel sees six men with weapons and a man clothed in linen with an inkhorn.",
      "Jehovah tells the man in linen to put a mark on the foreheads of those sighing and groaning.",
      "The others are told not to go near anyone who has the mark.",
      "Ezekiel falls facedown and cries out to Jehovah.",
      "Jehovah says the error of Israel and Judah is very, very great.",
      "The man in linen brings back word: “I have done just as you have commanded me.”"
    ]
  },
  {kind:"trace", title:"Trace while you listen", stars:0,
    designs:[{name:"Coil",color:"#6f4b96",ghost:"#ddd0ee",d:"M 18.0 18.0 L 262.0 18.0 Q 282.0 18.0 282.0 38.0 L 282.0 380.0 Q 282.0 400.0 262.0 400.0 L 90.0 400.0 Q 70.0 400.0 70.0 380.0 L 70.0 90.0 Q 70.0 70.0 90.0 70.0 L 210.0 70.0 Q 230.0 70.0 230.0 90.0 L 230.0 328.0 Q 230.0 348.0 210.0 348.0 L 142.0 348.0 Q 122.0 348.0 122.0 328.0 L 122.0 142.0 Q 122.0 122.0 142.0 122.0 L 158.0 122.0 Q 178.0 122.0 178.0 142.0 L 178.0 296.0"},{name:"Snake",color:"#2a8aa0",ghost:"#c5e6ec",d:"M 18.0 18.0 L 18.0 378.0 Q 18.0 400.0 40.0 400.0 L 48.0 400.0 Q 70.0 400.0 70.0 378.0 L 70.0 40.0 Q 70.0 18.0 92.0 18.0 L 100.0 18.0 Q 122.0 18.0 122.0 40.0 L 122.0 378.0 Q 122.0 400.0 144.0 400.0 L 152.0 400.0 Q 174.0 400.0 174.0 378.0 L 174.0 40.0 Q 174.0 18.0 196.0 18.0 L 204.0 18.0 Q 226.0 18.0 226.0 40.0 L 226.0 378.0 Q 226.0 400.0 248.0 400.0 L 256.0 400.0 Q 278.0 400.0 278.0 378.0 L 278.0 18.0"},{name:"Waves",color:"#c45b8c",ghost:"#f3c4d8",d:"M 18.0 18.0 L 260.0 18.0 Q 282.0 18.0 282.0 40.0 L 282.0 50.0 Q 282.0 72.0 260.0 72.0 L 40.0 72.0 Q 18.0 72.0 18.0 94.0 L 18.0 104.0 Q 18.0 126.0 40.0 126.0 L 260.0 126.0 Q 282.0 126.0 282.0 148.0 L 282.0 158.0 Q 282.0 180.0 260.0 180.0 L 40.0 180.0 Q 18.0 180.0 18.0 202.0 L 18.0 212.0 Q 18.0 234.0 40.0 234.0 L 260.0 234.0 Q 282.0 234.0 282.0 256.0 L 282.0 266.0 Q 282.0 288.0 260.0 288.0 L 40.0 288.0 Q 18.0 288.0 18.0 310.0 L 18.0 320.0 Q 18.0 342.0 40.0 342.0 L 260.0 342.0 Q 282.0 342.0 282.0 364.0 L 282.0 374.0 Q 282.0 396.0 260.0 396.0 L 18.0 396.0"},{name:"Spiral",color:"#d45b7a",ghost:"#f4c9d4",d:"M 150.0 22.0 L 161.8 23.5 L 173.3 26.4 L 184.5 30.8 L 195.4 36.7 L 205.7 43.8 L 215.5 52.3 L 224.6 61.9 L 233.1 72.7 L 240.8 84.5 L 247.6 97.2 L 253.6 110.8 L 258.7 125.0 L 262.8 139.8 L 266.0 155.0 L 268.2 170.6 L 269.5 186.3 L 269.7 202.1 L 269.0 217.9 L 267.4 233.4 L 264.8 248.7 L 261.3 263.5 L 256.9 277.7 L 251.8 291.3 L 245.9 304.1 L 239.2 316.1 L 232.0 327.1 L 224.2 337.1 L 215.8 345.9 L 207.1 353.6 L 198.0 360.1 L 188.6 365.3 L 179.0 369.2 L 169.4 371.8 L 159.7 373.1 L 150.0 373.0 L 140.5 371.6 L 131.1 369.0 L 122.1 365.1 L 113.4 359.9 L 105.1 353.6 L 97.3 346.2 L 90.0 337.8 L 83.4 328.4 L 77.3 318.2 L 71.9 307.2 L 67.3 295.5 L 63.3 283.2 L 60.1 270.4 L 57.7 257.3 L 56.1 243.9 L 55.3 230.3 L 55.2 216.8 L 56.0 203.3 L 57.4 189.9 L 59.6 176.9 L 62.5 164.3 L 66.1 152.1 L 70.2 140.5 L 75.0 129.6 L 80.3 119.5 L 86.1 110.2 L 92.3 101.8 L 98.9 94.3 L 105.7 87.9 L 112.9 82.4 L 120.2 78.1 L 127.6 74.9 L 135.1 72.8 L 142.6 71.8 L 150.0 72.0 L 157.3 73.3 L 164.4 75.6 L 171.2 79.0 L 177.8 83.5 L 184.0 88.9 L 189.9 95.2 L 195.3 102.4 L 200.2 110.4 L 204.6 119.1 L 208.5 128.4 L 211.9 138.3 L 214.7 148.7 L 216.9 159.4 L 218.5 170.4 L 219.5 181.7 L 219.9 193.0 L 219.8 204.4 L 219.1 215.6 L 217.8 226.7 L 216.0 237.5 L 213.7 248.0 L 211.0 258.1 L 207.7 267.6 L 204.1 276.6 L 200.1 284.9 L 195.8 292.5 L 191.3 299.4 L 186.4 305.5 L 181.4 310.7 L 176.3 315.0 L 171.0 318.5 L 165.7 321.0 L 160.4 322.6 L 155.2 323.3 L 150.0 323.0 L 145.0 321.8 L 140.1 319.8 L 135.4 316.9 L 131.0 313.1 L 126.8 308.6 L 123.0 303.3 L 119.4 297.4 L 116.3 290.8 L 113.4 283.6 L 111.0 276.0 L 109.0 267.9 L 107.4 259.5 L 106.1 250.8 L 105.3 241.8 L 104.9 232.8 L 104.8 223.6 L 105.2 214.5 L 105.9 205.5 L 107.0 196.7 L 108.4 188.0 L 110.1 179.7 L 112.0 171.8 L 114.3 164.2 L 116.7 157.2 L 119.4 150.7 L 122.2 144.7 L 125.2 139.4 L 128.3 134.8 L 131.4 130.8 L 134.6 127.5 L 137.8 124.9 L 140.9 123.1 L 144.0 122.0 L 147.1 121.6 L 150.0 122.0"}]
  },
  {kind:"quiz", title:"Answering with a video", done:"A good video can answer questions and help people!",
    qs:[
      {q:"The householder raises a…", opts:[{t:"Question",a:true},{t:"Kite",a:false}]},
      {q:"We introduce and discuss a…", opts:[{t:"Video",a:true},{t:"Pizza",a:false}]},
      {q:"We share information that addresses his…", opts:[{t:"Needs",a:true},{t:"Shoelaces",a:false}]},
      {q:"A Bible study can help him in… ways.", opts:[{t:"Practical",a:true},{t:"Silly",a:false}]}
    ]
  },
  {kind:"quiz", title:"Why I believe in creation", done:"Speak in a natural, sincere way — from the heart!",
    qs:[
      {q:"The video series is called…", opts:[{t:"Was It Designed?",a:true},{t:"Was It a Banana?",a:false}]},
      {q:"The video helps a relative understand why we believe in…", opts:[{t:"Creation",a:true},{t:"Dragons",a:false}]},
      {q:"We speak in a…, sincere way.", opts:[{t:"Natural",a:true},{t:"Robot",a:false}]},
      {q:"We speak from the…", opts:[{t:"Heart",a:true},{t:"Freezer",a:false}]}
    ]
  },
  null,
  {kind:"trace", title:"Trace while you listen", stars:0,
    designs:[{name:"Coil",color:"#6f4b96",ghost:"#ddd0ee",d:"M 18.0 18.0 L 262.0 18.0 Q 282.0 18.0 282.0 38.0 L 282.0 380.0 Q 282.0 400.0 262.0 400.0 L 90.0 400.0 Q 70.0 400.0 70.0 380.0 L 70.0 90.0 Q 70.0 70.0 90.0 70.0 L 210.0 70.0 Q 230.0 70.0 230.0 90.0 L 230.0 328.0 Q 230.0 348.0 210.0 348.0 L 142.0 348.0 Q 122.0 348.0 122.0 328.0 L 122.0 142.0 Q 122.0 122.0 142.0 122.0 L 158.0 122.0 Q 178.0 122.0 178.0 142.0 L 178.0 296.0"},{name:"Snake",color:"#2a8aa0",ghost:"#c5e6ec",d:"M 18.0 18.0 L 18.0 378.0 Q 18.0 400.0 40.0 400.0 L 48.0 400.0 Q 70.0 400.0 70.0 378.0 L 70.0 40.0 Q 70.0 18.0 92.0 18.0 L 100.0 18.0 Q 122.0 18.0 122.0 40.0 L 122.0 378.0 Q 122.0 400.0 144.0 400.0 L 152.0 400.0 Q 174.0 400.0 174.0 378.0 L 174.0 40.0 Q 174.0 18.0 196.0 18.0 L 204.0 18.0 Q 226.0 18.0 226.0 40.0 L 226.0 378.0 Q 226.0 400.0 248.0 400.0 L 256.0 400.0 Q 278.0 400.0 278.0 378.0 L 278.0 18.0"},{name:"Waves",color:"#c45b8c",ghost:"#f3c4d8",d:"M 18.0 18.0 L 260.0 18.0 Q 282.0 18.0 282.0 40.0 L 282.0 50.0 Q 282.0 72.0 260.0 72.0 L 40.0 72.0 Q 18.0 72.0 18.0 94.0 L 18.0 104.0 Q 18.0 126.0 40.0 126.0 L 260.0 126.0 Q 282.0 126.0 282.0 148.0 L 282.0 158.0 Q 282.0 180.0 260.0 180.0 L 40.0 180.0 Q 18.0 180.0 18.0 202.0 L 18.0 212.0 Q 18.0 234.0 40.0 234.0 L 260.0 234.0 Q 282.0 234.0 282.0 256.0 L 282.0 266.0 Q 282.0 288.0 260.0 288.0 L 40.0 288.0 Q 18.0 288.0 18.0 310.0 L 18.0 320.0 Q 18.0 342.0 40.0 342.0 L 260.0 342.0 Q 282.0 342.0 282.0 364.0 L 282.0 374.0 Q 282.0 396.0 260.0 396.0 L 18.0 396.0"},{name:"Spiral",color:"#d45b7a",ghost:"#f4c9d4",d:"M 150.0 22.0 L 161.8 23.5 L 173.3 26.4 L 184.5 30.8 L 195.4 36.7 L 205.7 43.8 L 215.5 52.3 L 224.6 61.9 L 233.1 72.7 L 240.8 84.5 L 247.6 97.2 L 253.6 110.8 L 258.7 125.0 L 262.8 139.8 L 266.0 155.0 L 268.2 170.6 L 269.5 186.3 L 269.7 202.1 L 269.0 217.9 L 267.4 233.4 L 264.8 248.7 L 261.3 263.5 L 256.9 277.7 L 251.8 291.3 L 245.9 304.1 L 239.2 316.1 L 232.0 327.1 L 224.2 337.1 L 215.8 345.9 L 207.1 353.6 L 198.0 360.1 L 188.6 365.3 L 179.0 369.2 L 169.4 371.8 L 159.7 373.1 L 150.0 373.0 L 140.5 371.6 L 131.1 369.0 L 122.1 365.1 L 113.4 359.9 L 105.1 353.6 L 97.3 346.2 L 90.0 337.8 L 83.4 328.4 L 77.3 318.2 L 71.9 307.2 L 67.3 295.5 L 63.3 283.2 L 60.1 270.4 L 57.7 257.3 L 56.1 243.9 L 55.3 230.3 L 55.2 216.8 L 56.0 203.3 L 57.4 189.9 L 59.6 176.9 L 62.5 164.3 L 66.1 152.1 L 70.2 140.5 L 75.0 129.6 L 80.3 119.5 L 86.1 110.2 L 92.3 101.8 L 98.9 94.3 L 105.7 87.9 L 112.9 82.4 L 120.2 78.1 L 127.6 74.9 L 135.1 72.8 L 142.6 71.8 L 150.0 72.0 L 157.3 73.3 L 164.4 75.6 L 171.2 79.0 L 177.8 83.5 L 184.0 88.9 L 189.9 95.2 L 195.3 102.4 L 200.2 110.4 L 204.6 119.1 L 208.5 128.4 L 211.9 138.3 L 214.7 148.7 L 216.9 159.4 L 218.5 170.4 L 219.5 181.7 L 219.9 193.0 L 219.8 204.4 L 219.1 215.6 L 217.8 226.7 L 216.0 237.5 L 213.7 248.0 L 211.0 258.1 L 207.7 267.6 L 204.1 276.6 L 200.1 284.9 L 195.8 292.5 L 191.3 299.4 L 186.4 305.5 L 181.4 310.7 L 176.3 315.0 L 171.0 318.5 L 165.7 321.0 L 160.4 322.6 L 155.2 323.3 L 150.0 323.0 L 145.0 321.8 L 140.1 319.8 L 135.4 316.9 L 131.0 313.1 L 126.8 308.6 L 123.0 303.3 L 119.4 297.4 L 116.3 290.8 L 113.4 283.6 L 111.0 276.0 L 109.0 267.9 L 107.4 259.5 L 106.1 250.8 L 105.3 241.8 L 104.9 232.8 L 104.8 223.6 L 105.2 214.5 L 105.9 205.5 L 107.0 196.7 L 108.4 188.0 L 110.1 179.7 L 112.0 171.8 L 114.3 164.2 L 116.7 157.2 L 119.4 150.7 L 122.2 144.7 L 125.2 139.4 L 128.3 134.8 L 131.4 130.8 L 134.6 127.5 L 137.8 124.9 L 140.9 123.1 L 144.0 122.0 L 147.1 121.6 L 150.0 122.0"}]
  },
  {kind:"who", title:"Who is talking?",
    people:[
      {id:"david", name:"David"},
      {id:"goliath", name:"Goliath"},
      {id:"saul", name:"Saul"}
    ],
    prompts:[
      {q:"Let no one lose heart because of him. Your servant will go and fight with this Philistine.", a:"david"},
      {q:"You are not able to go fight against this Philistine, for you are but a boy.", a:"saul"},
      {q:"Am I a dog, so that you are coming against me with sticks?", a:"goliath"},
      {q:"I am coming against you in the name of Jehovah of armies.", a:"david"},
      {q:"Go, and may Jehovah be with you.", a:"saul"},
      {q:"Jehovah, who rescued me from the claws of the lion and the bear, he is the one who will rescue me.", a:"david"}
    ]
  },
  {kind:"order", title:"David and Goliath",
    done:"David trusted Jehovah and stood up to the giant!",
    feed:"Walk Courageously With God · chapter 23",
    steps:[
      "David comes to the Valley of Elah to see how his brothers are doing.",
      "Goliath comes out and loudly taunts the Israelites.",
      "David tells King Saul: “Let no one lose heart because of him.”",
      "David takes off Saul’s armor and chooses his staff and his sling.",
      "David picks up five smooth stones from the streambed.",
      "David slings a stone, and Goliath falls facedown."
    ]
  },
  {kind:"quiz", title:"Be like David", done:"Brave, trusting Jehovah, and courageous — just like David!",
    qs:[
      {q:"David did not compare himself to Goliath. He compared Goliath to…", opts:[{t:"Jehovah God",a:true},{t:"A mountain goat",a:false}]},
      {q:"David chose his own weapons: his shepherd’s staff and his…", opts:[{t:"Sling",a:true},{t:"Skateboard",a:false}]},
      {q:"When David won, the army of Israel found its…", opts:[{t:"Courage",a:true},{t:"Lunch",a:false}]},
      {q:"David faced the giant in order to defend…", opts:[{t:"Jehovah’s name",a:true},{t:"A pile of gold",a:false}]}
    ]
  },
  {kind:"search", title:"Word hunt while you listen",
    feed:"Slide across letters. Words from tonight’s meeting.",
    done:"You found them all. The battle belongs to Jehovah!",
    words:["DAVID", "GOLIATH", "SLING", "STONE", "COURAGE", "BRAVE", "SHEPHERD", "EZEKIEL", "MARK", "JEHOVAH", "FAITH", "VIDEO", "LION", "BEAR", "GIANT", "ELAH"],
    grid:[
      ["M", "A", "R", "K", "R", "D", "H", "J", "F", "B", "G", "B"],
      ["W", "A", "G", "B", "R", "T", "S", "E", "W", "D", "I", "S"],
      ["P", "L", "I", "D", "A", "W", "F", "H", "D", "A", "A", "H"],
      ["H", "N", "H", "I", "R", "C", "P", "O", "B", "V", "N", "E"],
      ["N", "F", "L", "H", "B", "O", "H", "V", "E", "I", "T", "P"],
      ["K", "O", "P", "F", "R", "U", "E", "A", "A", "D", "E", "H"],
      ["G", "V", "T", "A", "A", "R", "L", "H", "R", "L", "Z", "E"],
      ["U", "I", "N", "I", "V", "A", "A", "G", "G", "I", "E", "R"],
      ["P", "D", "I", "T", "E", "G", "H", "N", "L", "O", "K", "D"],
      ["R", "E", "U", "H", "D", "E", "I", "G", "C", "N", "I", "B"],
      ["A", "O", "A", "R", "L", "L", "S", "T", "O", "N", "E", "N"],
      ["U", "K", "G", "N", "S", "F", "Y", "E", "A", "A", "L", "N"]
    ]
  },
  null
];

const BUDDY_FACTS = [
  {keys:["mark","forehead","sighing","groaning"], ans:"In Ezekiel’s vision, the people who were sighing and groaning over the bad things in the city received a mark on their foreheads to keep them safe."},
  {keys:["armageddon","preach","good news"], ans:"We can help others turn to Jehovah right up until Armageddon begins."},
  {keys:["house of israel","samaria","northern kingdom"], ans:"Jehovah kept the northern kingdom in view. The fall of Jerusalem was his judgment against the nation of Israel as a whole."},
  {keys:["inkhorn","linen","ezekiel 9"], ans:"The man clothed in linen had a secretary’s inkhorn. He put a mark on the foreheads of those who hated wickedness."},
  {keys:["helpful","kindness","acts of kindness"], ans:"Acts of kindness can open the door to a conversation."},
  {keys:["video","videos","follow up"], ans:"On a follow-up, we can introduce and discuss a video to answer a question the householder raises."},
  {keys:["creation","designed","relative"], ans:"A video from the series Was It Designed? can help a relative understand why we believe in creation."},
  {keys:["constant attention","teaching","save yourself"], ans:"We save ourselves and those who listen to us by paying constant attention to ourselves and to our teaching."},
  {keys:["david","who was david"], ans:"David was a young shepherd who stood up to the giant Goliath. He trusted Jehovah."},
  {keys:["goliath","giant"], ans:"Goliath was a Philistine giant, about 9.5 feet tall. Young David stood up to him in Jehovah’s name."},
  {keys:["sling","staff","stones","smooth stones"], ans:"David chose his shepherd’s staff and his sling, and he picked up five smooth stones from the streambed."},
  {keys:["lion","bear"], ans:"As a shepherd, David went after a lion and a bear that carried off sheep, and he rescued his sheep."},
  {keys:["saul","but a boy"], ans:"King Saul said to David, “You are but a boy.” But Jehovah knew David, and David trusted Jehovah."},
  {keys:["eliab","brother"], ans:"David’s older brother Eliab rebuked David, but David kept right on trying to encourage the soldiers."},
  {keys:["house of david","fragment"], ans:"Archaeologists found an ancient inscription that mentions “the house of David.” It shows David was a real person."},
  {keys:["courage","brave","courageous"], ans:"David’s courage came from Jehovah. The courage of young David inspired the army of Israel."},
  {keys:["song 119","119","faith"], ans:"Song 119 is We Must Have Faith. It is the opening song."},
  {keys:["song 60","60","means their life"], ans:"Song 60 is It Means Their Life. We tell people the good news because it means life."},
  {keys:["song 135","135","be wise"], ans:"Song 135 is the closing song — Jehovah’s Warm Appeal: “Be Wise, My Son.”"}
];
