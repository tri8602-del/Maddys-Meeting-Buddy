/* MIDWEEK week pack — loaded by index.html before the app engine (see README "Weekly update").
   Week of November 30–December 6, 2026 · Ezekiel 1–2. Source: Life and Ministry Meeting Workbook,
   November–December 2026 (wol.jw.org / jw.org), and Walk Courageously With God (wcg) chapter 19.
   Image paths are relative to index.html. */

/* Song titles and lead sheets used by this week's parts (pages from songs/, the "Sing Out Joyfully" book). */
const SONG_TITLES = {
  65: "Song 65 — Move Ahead!",
  63: "Song 63 — We’re Jehovah’s Witnesses!",
  134: "Song 134 — Children Are a Trust From God"
};
const SONG_SHEETS = {
  65: ["songs/065-1.png", "songs/065-2.png"],
  63: ["songs/063-1.png", "songs/063-2.png"],
  134: ["songs/134-1.png", "songs/134-2.png"]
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
  id: "2026-11-30",
  heading: "Ezekiel 1–2",
  range: "November 30–December 6, 2026",
  start: [2026, 11, 1, 19, 0, 0],
  secretKind: "word",
  secretWord: "Tambourine",
  secretChoices: ["Tambourine","Trumpet","Harp","Drum"],
  secretHint: "Listen in the Congregation Bible Study. Jephthah’s daughter came out dancing and playing this.",
  secretFoundBlurb: "Jephthah’s daughter came out to meet her dad, dancing and playing a tambourine! She was brave and loyal to Jehovah.",
  chestCode: "wheel",
  prizeText: "Congratulations — you had a perfect meeting! Mommy and Daddy will take you to get one thing from Sheetz!"
};

const meetingParts = [
  {section:"Opening",title:"Song 65 and Opening Comments",minutes:1,kind:"normal",song:65,
    listen:"Stand ready for song 65, then listen to the opening comments.",
    buddy:"This meeting is Ezekiel 1 and 2. Listen for Jehovah’s giant heavenly chariot, and for brave Jephthah and his daughter.",
    html:`<div class="material-block"><strong>Song 65 and Prayer</strong> — Move Ahead!</div>
<div class="material-block">Opening Comments <em>(1 min.)</em></div>`},
  {section:"Treasures From God’s Word",title:"Keep Pace With Jehovah’s Celestial Chariot",minutes:10,kind:"answer",
    listen:"Ezekiel saw a giant chariot with wheels inside wheels. Who is in control of it?",
    buddy:"The heavenly part of Jehovah’s organization is like a giant chariot. It is super fast and can go any direction without turning. Jehovah is the one in control! We keep up with it by going to the meetings and conventions and by watching JW Broadcasting.",
    html:`<div class="material-block"><em>Play the VIDEO</em> Introduction to Ezekiel.</div>
<div class="source-pic"><img src="weeks/2026-11-30/midweek/mwb-chariot.jpg" alt="Jehovah’s gigantic celestial chariot hovers in front of Ezekiel."><p>Ezekiel saw a giant, glowing chariot with huge wheels. It is a picture of the heavenly part of Jehovah’s organization.</p></div>
<div class="material-block"><ul>
<li>The heavenly part of Jehovah’s organization is represented by an immense chariot that is supremely fast and maneuverable <strong>(Eze 1:16-18; rr 37-38 ¶18-19)</strong></li>
<li>Jehovah controls the chariot’s movement <strong>(Eze 1:20, 26-28; rr 38-39 ¶21-24)</strong></li>
</ul></div>
<div class="source-pic"><img src="weeks/2026-11-30/midweek/mwb-keep-pace.jpg" alt="Collage: A couple watches JW Broadcasting. A brother conducts the Watchtower Study at the Kingdom Hall. Many brothers and sisters attend a large convention."><p>We keep pace with Jehovah’s chariot when we watch JW Broadcasting, go to the meetings, and go to the conventions.</p></div>
<div class="material-block review-question"><strong>FOR MEDITATION:</strong> What must I do to keep pace with the celestial chariot?</div>`},
  {section:"Treasures From God’s Word",title:"Spiritual Gems",minutes:10,kind:"questions",
    listen:"Each cherub had four faces. Listen for what the four faces teach us about Jehovah.",
    buddy:"Each cherub had four faces: a man, a lion, a bull, and an eagle. The lion pictures justice, the eagle pictures wisdom, the bull pictures power, and the man pictures love. Those are Jehovah’s qualities!",
    questions:["Eze 1:6, 10—What do the four faces of each cherub in Ezekiel’s vision illustrate?","What spiritual gems from this week’s Bible reading would you like to share?"],
    html:`<div class="material-block review-question"><p><strong>Eze 1:6, 10</strong> — What do the four faces of each cherub in Ezekiel’s vision illustrate? <strong>(rr 43 ¶5; 45 ¶13; 48 ¶14)</strong></p></div>
<div class="material-block"><p class="review-question">What spiritual gems from this week’s Bible reading would you like to share?</p></div>`},
  {section:"Treasures From God’s Word",title:"Bible Reading",minutes:4,kind:"answer",
    listen:"Follow Ezekiel 2:1-10. What does Jehovah tell Ezekiel not to be?",
    buddy:"This reading is Ezekiel 2:1-10. Jehovah told Ezekiel to stand up, and He sent him to talk to the people of Israel. Jehovah said: “Do not be afraid.” Then a hand held out a scroll with writing on the front and the back.",
    html:`<div class="material-block"><strong>Ezekiel 2:1-10</strong> <em>(th study 2)</em></div>
<div class="material-block">Jehovah said: “Son of man, stand up on your feet.” He sent Ezekiel to the people of Israel and told him: “Do not be afraid.” Then Ezekiel saw a hand holding a scroll with writing on both sides.</div>`},
  {section:"Apply Yourself to the Field Ministry",title:"Starting a Conversation",minutes:3,kind:"answer",
    listen:"House to house. What do they offer?",
    buddy:"House to house. They kindly offer a Bible study. Being kind means trying to imagine how the other person feels.",
    html:`<div class="material-block"><strong>HOUSE TO HOUSE.</strong> Offer a Bible study. <em>(lmd lesson 3 point 3)</em></div>`},
  {section:"Apply Yourself to the Field Ministry",title:"Making Disciples",minutes:5,kind:"answer",
    listen:"A Bible student’s family does not like her studying. How do they encourage her?",
    buddy:"Sometimes a Bible student’s family does not like it when they study the Bible. The sister encourages the student. She teaches in a simple way, with an illustration that is easy to understand.",
    html:`<div class="material-block">Encourage a Bible student who is dealing with family opposition. <em>(lmd lesson 11 point 5)</em></div>`},
  {section:"Apply Yourself to the Field Ministry",title:"Talk",minutes:4,kind:"answer",
    listen:"Listen for what God’s Kingdom will do to human governments.",
    buddy:"God’s Kingdom is a real government in heaven. Daniel 2:44 says it will put an end to human governments, and it will last forever!",
    html:`<div class="material-block"><strong>lmd appendix A point 22</strong> — Theme: <strong>God’s Kingdom Will Replace Human Governments.</strong> <em>(th study 6)</em></div>
<div class="material-block">Psalm 2:7-9 and Daniel 2:44. God’s Kingdom will put an end to all human governments, and it alone will stand forever.</div>`},
  {section:"Living as Christians",title:"Song 63 — We’re Jehovah’s Witnesses!",minutes:0,kind:"song",song:63,
    listen:"Follow the words. This song is about being Jehovah’s Witnesses and speaking without fear.",
    buddy:"We’re Jehovah’s Witnesses! We tell people about Jehovah without being afraid.",
    html:`<div class="material-block"><strong>Song 63</strong> — We’re Jehovah’s Witnesses!</div>`},
  {section:"Living as Christians",title:"Local Needs",minutes:15,kind:"normal",
    listen:"This part is about our own congregation. Listen for one thing the brother asks us to do.",
    buddy:"Local Needs is just for our congregation. Listen and you can tell Mommy one thing you heard.",
    html:`<div class="material-block"><strong>Local Needs</strong> <em>(15 min.)</em></div>
<div class="material-block">The elders choose this part for our own congregation. Listen for one thing we can do.</div>`},
  {section:"Congregation Bible Study",title:"Jephthah and His Daughter — They Fulfilled a Difficult Vow",minutes:30,kind:"cbs",
    listen:"Listen for how Jephthah and his daughter were brave and kept their promise to Jehovah.",
    buddy:"Jephthah made a promise to Jehovah. It was hard to keep, but he and his daughter were brave. They kept their promise together!",
    html:`<div class="cbs-reference"><strong>Walk Courageously With God, chapter 19</strong><br>Read: Judges 10:15, 16; 11:1-40</div>
<div class="source-pic"><img src="weeks/2026-11-30/midweek/wcg-daughter.jpg" alt="Jephthah ripping his garments and falling to his knees as his daughter approaches him and places a reassuring hand on his shoulder."><p>Jephthah was very sad. His daughter gently put her hand on his shoulder. She bravely helped her dad keep his promise to Jehovah.</p></div>
<div class="story-text">
<p>The Israelites had stopped serving Jehovah, and enemies called the Ammonites troubled them for 18 years. Then the people threw away their false gods and came back to Jehovah.</p>
<p>The elders of Gilead asked Jephthah to lead them. His half brothers had been mean to him, but Jephthah did not stay angry. He agreed to help. First he tried to make peace with the Ammonite king, but the king would not listen.</p>
<p>Jephthah made a promise, called a vow, to Jehovah. If Jehovah helped him win, the first one to come out of his house to meet him would become Jehovah’s. That person would serve Jehovah, likely at the tabernacle.</p>
<p>Jehovah helped Jephthah win! When he came home, the first one out was his only child, his daughter. She was dancing and playing the tambourine! Jephthah was very sad, because now she would serve at the tabernacle and would never get married or have children.</p>
<p>But his daughter was brave. She said: “If you have opened your mouth to Jehovah, do to me as you have promised.” Every year, the young women of Israel went to praise her. Together, Jephthah and his daughter kept a hard promise to Jehovah!</p>
</div>
<div class="review-question"><strong>For discussion:</strong> In what ways did Jephthah and his daughter show courage?</div>`},
  {section:"Congregation Bible Study",title:"Dig Deeper",minutes:0,kind:"cbs",
    listen:"Pick one Dig Deeper question and try to answer it.",
    buddy:"Before Jehovah helped them, the Israelites took away their false gods and served Jehovah again. Jephthah’s promise cost him a lot, because his daughter was his only child.",
    html:`<div class="review-list">
<div class="review-question"><strong>1. What indicates that the Ammonites were warring against not only the Israelites but also true worship? (it “Jephthah” ¶6)</strong></div>
<div class="source-pic"><img src="weeks/2026-11-30/midweek/wcg-idols.jpg" alt="Israelite men pulling down a sacred pole before onlookers. Inset: A woman smashes a small idol to pieces."><p>“They removed the foreign gods from their midst and served Jehovah.” — Judges 10:16</p></div>
<div class="review-question"><strong>2. How was Jephthah’s attitude similar to that of Jacob when he made a vow to Jehovah? (it “Jephthah” ¶11)</strong></div>
<div class="review-question"><strong>3. Why was it a real sacrifice for Jephthah to fulfill his vow? (w17.04 4 ¶6)</strong></div>
<div class="review-question"><strong>4. The prophet Samuel was born about the year 1180 B.C.E. What suggests that he and Jephthah’s daughter may have served at the tabernacle at the same time? (it “Jephthah” ¶2)</strong></div>
</div>`},
  {section:"Congregation Bible Study",title:"Reflect on the Lessons",minutes:0,kind:"cbs",
    listen:"The young women of Israel praised Jephthah’s daughter. How can we encourage others?",
    buddy:"When parents are brave like Jephthah, it helps their children be brave too. We can encourage our friends, like the friends in the picture who sent a box of gifts and a card.",
    html:`<div class="review-list">
<div class="review-question"><strong>When parents show courage like Jephthah, what effect does it have on their children?</strong></div>
<div class="review-question"><strong>How can Christians today imitate the young women who commended Jephthah’s daughter and helped her remain courageous?</strong></div>
<div class="source-pic"><img src="weeks/2026-11-30/midweek/wcg-care-package.jpg" alt="A sister in a foreign land happily opens a care package while on a video call with friends. The package contains food, vitamins, and other gifts, as well as a card."><p>Friends sent this sister a box with food, gifts, and a card. Kind friends help us stay brave!</p></div>
<div class="review-question"><strong>How might you imitate the courage of Jephthah and his daughter in your life?</strong></div>
</div>`},
  {section:"Congregation Bible Study",title:"Meditate on the Bigger Picture",minutes:0,kind:"cbs",
    listen:"What does the story of Jephthah teach you about Jehovah?",
    buddy:"Jehovah helped his people when they came back to him. He blessed Jephthah, and the Bible lists Jephthah with people of great faith.",
    html:`<div class="review-list">
<div class="review-question"><strong>What does this account teach me about Jehovah?</strong></div>
<div class="review-question"><strong>How does the account tie in with Jehovah’s purposes?</strong></div>
<div class="review-question"><strong>What would I like to ask Jephthah and his daughter in the resurrection?</strong></div>
</div>`},
  {section:"Closing",title:"Concluding Comments",minutes:3,kind:"normal",song:134,
    listen:"Listen for the concluding comments, then sing song 134.",
    buddy:"You did it. Song 134 — Children Are a Trust From God. You are a precious gift from Jehovah!",
    html:`<div class="material-block"><strong>Concluding Comments</strong> <em>(3 min.)</em></div>
<div class="material-block"><strong>Song 134 and Prayer</strong> — Children Are a Trust From God</div>`}
];

/* WEEK PACK — listening checks, one per meetingParts index */
const PART_CHECKS = [
  {q:"What is the opening song tonight?", opts:["Song 65 — Move Ahead!","Song 63","Song 1"], a:0, hint:"Look at the song button."},
  {q:"In Ezekiel’s vision, the heavenly part of Jehovah’s organization is like…", opts:["A giant, fast chariot","A slow little boat","A tired donkey"], a:0, hint:"Treasures, Ezekiel 1."},
  {q:"How many faces did each cherub have?", opts:["Four","Two","Ten"], a:0, hint:"Spiritual Gems, Ezekiel 1:6, 10."},
  {q:"In the Bible reading, Jehovah told Ezekiel…", opts:["“Do not be afraid.”","“Go back to sleep.”","“Run away.”"], a:0, hint:"Ezekiel 2:6."},
  {q:"In the house-to-house part, they offer…", opts:["A Bible study","A cookie","A ride in a car"], a:0, hint:"Starting a Conversation."},
  {q:"The Bible student’s family does not like her studying. The sister…", opts:["Encourages her","Tells her to stop","Ignores her"], a:0, hint:"Making Disciples."},
  {q:"The talk says God’s Kingdom will…", opts:["Replace human governments","Go on vacation","Never come"], a:0, hint:"Daniel 2:44."},
  {q:"Song 63 is…", opts:["We’re Jehovah’s Witnesses!","A song about fishing","A birthday song"], a:0, hint:"Look at the song button."},
  {q:"Local Needs is a part for…", opts:["Our own congregation","A different country","Only the children"], a:0, hint:"The elders choose it."},
  {q:"Who came out of Jephthah’s house first?", opts:["His daughter","A lion","A king"], a:0, hint:"Walk Courageously With God, chapter 19."},
  {q:"In picture A, the Israelites…", opts:["Threw away their false gods","Built a big boat","Planted a garden"], a:0, hint:"Judges 10:16."},
  {q:"Jephthah’s daughter was…", opts:["Brave and loyal","Grumpy","Lazy"], a:0, hint:"Reflect on the Lessons."},
  {q:"What does Jephthah’s story teach us about Jehovah?", opts:["He helps and blesses people who are loyal to him","He only helps big armies","He forgets about his people"], a:0, hint:"Jehovah blessed Jephthah."},
  {q:"The closing song is…", opts:["Song 134 — Children Are a Trust From God","Song 65","Song 10"], a:0, hint:"Stay for the last song."}
];

/* WEEK PACK — portraits for this week's games (new pictures made for this week, kept in this week's folder) */
const WHO_PORTRAITS = {
  lion:"weeks/2026-11-30/midweek/who-lion.jpg",
  bull:"weeks/2026-11-30/midweek/who-bull.jpg",
  eagle:"weeks/2026-11-30/midweek/who-eagle.jpg",
  man:"weeks/2026-11-30/midweek/who-man.jpg",
  jephthah:"weeks/2026-11-30/midweek/who-jephthah.jpg",
  daughter:"weeks/2026-11-30/midweek/who-daughter.jpg",
  elders:"weeks/2026-11-30/midweek/who-elders.jpg"
};
const WISE_PORTRAITS = {
  wise:"weeks/2026-11-30/midweek/wise-keep-pace.jpg",
  unwise:"weeks/2026-11-30/midweek/unwise-fall-behind.jpg"
};
/* WEEK PACK — little games, one per meetingParts index, different from the check */
const PART_GAMES = [
  null,
  {kind:"wise", title:"Keep pace with Jehovah’s chariot?",
    prompts:[
      {q:"We go to the meetings and listen.", a:"wise"},
      {q:"I say I am too busy for the meetings.", a:"unwise"},
      {q:"We watch JW Broadcasting together as a family.", a:"wise"},
      {q:"I don’t want to learn anything new from Jehovah.", a:"unwise"},
      {q:"We go to the convention with our brothers and sisters.", a:"wise"},
      {q:"I trust that Jehovah is in control.", a:"wise"}
    ]
  },
  {kind:"who", title:"Which face is it?",
    people:[
      {id:"lion", name:"Lion"},
      {id:"bull", name:"Bull"},
      {id:"eagle", name:"Eagle"},
      {id:"man", name:"Man"}
    ],
    prompts:[
      {q:"My face pictures courage and justice.", a:"lion"},
      {q:"My face pictures wisdom. I can see far away!", a:"eagle"},
      {q:"My face pictures great power.", a:"bull"},
      {q:"My face pictures love.", a:"man"}
    ]
  },
  {kind:"order", title:"Jehovah sends Ezekiel",
    feed:"Ezekiel 1:28–2:10",
    done:"Jehovah told Ezekiel: “Do not be afraid!”",
    steps:[
      "Ezekiel sees Jehovah’s glory and falls facedown.",
      "Jehovah says, “Son of man, stand up on your feet.”",
      "Jehovah sends Ezekiel to the people of Israel.",
      "Jehovah tells him, “Do not be afraid.”",
      "A hand holds out a scroll with writing on both sides."
    ]
  },
  {kind:"trace", title:"Trace while you listen", stars:0,
    designs:[{name:"Coil",color:"#6f4b96",ghost:"#ddd0ee",d:"M 18.0 18.0 L 262.0 18.0 Q 282.0 18.0 282.0 38.0 L 282.0 380.0 Q 282.0 400.0 262.0 400.0 L 90.0 400.0 Q 70.0 400.0 70.0 380.0 L 70.0 90.0 Q 70.0 70.0 90.0 70.0 L 210.0 70.0 Q 230.0 70.0 230.0 90.0 L 230.0 328.0 Q 230.0 348.0 210.0 348.0 L 142.0 348.0 Q 122.0 348.0 122.0 328.0 L 122.0 142.0 Q 122.0 122.0 142.0 122.0 L 158.0 122.0 Q 178.0 122.0 178.0 142.0 L 178.0 296.0"},{name:"Snake",color:"#2a8aa0",ghost:"#c5e6ec",d:"M 18.0 18.0 L 18.0 378.0 Q 18.0 400.0 40.0 400.0 L 48.0 400.0 Q 70.0 400.0 70.0 378.0 L 70.0 40.0 Q 70.0 18.0 92.0 18.0 L 100.0 18.0 Q 122.0 18.0 122.0 40.0 L 122.0 378.0 Q 122.0 400.0 144.0 400.0 L 152.0 400.0 Q 174.0 400.0 174.0 378.0 L 174.0 40.0 Q 174.0 18.0 196.0 18.0 L 204.0 18.0 Q 226.0 18.0 226.0 40.0 L 226.0 378.0 Q 226.0 400.0 248.0 400.0 L 256.0 400.0 Q 278.0 400.0 278.0 378.0 L 278.0 18.0"},{name:"Waves",color:"#c45b8c",ghost:"#f3c4d8",d:"M 18.0 18.0 L 260.0 18.0 Q 282.0 18.0 282.0 40.0 L 282.0 50.0 Q 282.0 72.0 260.0 72.0 L 40.0 72.0 Q 18.0 72.0 18.0 94.0 L 18.0 104.0 Q 18.0 126.0 40.0 126.0 L 260.0 126.0 Q 282.0 126.0 282.0 148.0 L 282.0 158.0 Q 282.0 180.0 260.0 180.0 L 40.0 180.0 Q 18.0 180.0 18.0 202.0 L 18.0 212.0 Q 18.0 234.0 40.0 234.0 L 260.0 234.0 Q 282.0 234.0 282.0 256.0 L 282.0 266.0 Q 282.0 288.0 260.0 288.0 L 40.0 288.0 Q 18.0 288.0 18.0 310.0 L 18.0 320.0 Q 18.0 342.0 40.0 342.0 L 260.0 342.0 Q 282.0 342.0 282.0 364.0 L 282.0 374.0 Q 282.0 396.0 260.0 396.0 L 18.0 396.0"},{name:"Spiral",color:"#d45b7a",ghost:"#f4c9d4",d:"M 150.0 22.0 L 161.8 23.5 L 173.3 26.4 L 184.5 30.8 L 195.4 36.7 L 205.7 43.8 L 215.5 52.3 L 224.6 61.9 L 233.1 72.7 L 240.8 84.5 L 247.6 97.2 L 253.6 110.8 L 258.7 125.0 L 262.8 139.8 L 266.0 155.0 L 268.2 170.6 L 269.5 186.3 L 269.7 202.1 L 269.0 217.9 L 267.4 233.4 L 264.8 248.7 L 261.3 263.5 L 256.9 277.7 L 251.8 291.3 L 245.9 304.1 L 239.2 316.1 L 232.0 327.1 L 224.2 337.1 L 215.8 345.9 L 207.1 353.6 L 198.0 360.1 L 188.6 365.3 L 179.0 369.2 L 169.4 371.8 L 159.7 373.1 L 150.0 373.0 L 140.5 371.6 L 131.1 369.0 L 122.1 365.1 L 113.4 359.9 L 105.1 353.6 L 97.3 346.2 L 90.0 337.8 L 83.4 328.4 L 77.3 318.2 L 71.9 307.2 L 67.3 295.5 L 63.3 283.2 L 60.1 270.4 L 57.7 257.3 L 56.1 243.9 L 55.3 230.3 L 55.2 216.8 L 56.0 203.3 L 57.4 189.9 L 59.6 176.9 L 62.5 164.3 L 66.1 152.1 L 70.2 140.5 L 75.0 129.6 L 80.3 119.5 L 86.1 110.2 L 92.3 101.8 L 98.9 94.3 L 105.7 87.9 L 112.9 82.4 L 120.2 78.1 L 127.6 74.9 L 135.1 72.8 L 142.6 71.8 L 150.0 72.0 L 157.3 73.3 L 164.4 75.6 L 171.2 79.0 L 177.8 83.5 L 184.0 88.9 L 189.9 95.2 L 195.3 102.4 L 200.2 110.4 L 204.6 119.1 L 208.5 128.4 L 211.9 138.3 L 214.7 148.7 L 216.9 159.4 L 218.5 170.4 L 219.5 181.7 L 219.9 193.0 L 219.8 204.4 L 219.1 215.6 L 217.8 226.7 L 216.0 237.5 L 213.7 248.0 L 211.0 258.1 L 207.7 267.6 L 204.1 276.6 L 200.1 284.9 L 195.8 292.5 L 191.3 299.4 L 186.4 305.5 L 181.4 310.7 L 176.3 315.0 L 171.0 318.5 L 165.7 321.0 L 160.4 322.6 L 155.2 323.3 L 150.0 323.0 L 145.0 321.8 L 140.1 319.8 L 135.4 316.9 L 131.0 313.1 L 126.8 308.6 L 123.0 303.3 L 119.4 297.4 L 116.3 290.8 L 113.4 283.6 L 111.0 276.0 L 109.0 267.9 L 107.4 259.5 L 106.1 250.8 L 105.3 241.8 L 104.9 232.8 L 104.8 223.6 L 105.2 214.5 L 105.9 205.5 L 107.0 196.7 L 108.4 188.0 L 110.1 179.7 L 112.0 171.8 L 114.3 164.2 L 116.7 157.2 L 119.4 150.7 L 122.2 144.7 L 125.2 139.4 L 128.3 134.8 L 131.4 130.8 L 134.6 127.5 L 137.8 124.9 L 140.9 123.1 L 144.0 122.0 L 147.1 121.6 L 150.0 122.0"}]
  },
  {kind:"quiz", title:"Helping a Bible student", done:"A kind friend helps a Bible student stay strong!",
    qs:[
      {q:"A Bible student’s family does not like her studying. What can we do?", opts:[{t:"Encourage her kindly",a:true},{t:"Tell her to give up",a:false}]},
      {q:"When we teach, an illustration should be…", opts:[{t:"Simple and easy to understand",a:true},{t:"Long and confusing",a:false}]},
      {q:"A good illustration helps the student remember…", opts:[{t:"The main point",a:true},{t:"Nothing at all",a:false}]}
    ]
  },
  {kind:"quiz", title:"God’s Kingdom", done:"God’s Kingdom will last forever!",
    qs:[
      {q:"God’s Kingdom is…", opts:[{t:"A real government in heaven",a:true},{t:"A playground",a:false}]},
      {q:"Daniel 2:44 says God’s Kingdom will…", opts:[{t:"Stand forever",a:true},{t:"Stop after a while",a:false}]},
      {q:"God’s Kingdom will take the place of…", opts:[{t:"Human governments",a:true},{t:"Rainbows",a:false}]}
    ]
  },
  null,
  {kind:"trace", title:"Trace while you listen", stars:0,
    designs:[{name:"Coil",color:"#6f4b96",ghost:"#ddd0ee",d:"M 18.0 18.0 L 262.0 18.0 Q 282.0 18.0 282.0 38.0 L 282.0 380.0 Q 282.0 400.0 262.0 400.0 L 90.0 400.0 Q 70.0 400.0 70.0 380.0 L 70.0 90.0 Q 70.0 70.0 90.0 70.0 L 210.0 70.0 Q 230.0 70.0 230.0 90.0 L 230.0 328.0 Q 230.0 348.0 210.0 348.0 L 142.0 348.0 Q 122.0 348.0 122.0 328.0 L 122.0 142.0 Q 122.0 122.0 142.0 122.0 L 158.0 122.0 Q 178.0 122.0 178.0 142.0 L 178.0 296.0"},{name:"Snake",color:"#2a8aa0",ghost:"#c5e6ec",d:"M 18.0 18.0 L 18.0 378.0 Q 18.0 400.0 40.0 400.0 L 48.0 400.0 Q 70.0 400.0 70.0 378.0 L 70.0 40.0 Q 70.0 18.0 92.0 18.0 L 100.0 18.0 Q 122.0 18.0 122.0 40.0 L 122.0 378.0 Q 122.0 400.0 144.0 400.0 L 152.0 400.0 Q 174.0 400.0 174.0 378.0 L 174.0 40.0 Q 174.0 18.0 196.0 18.0 L 204.0 18.0 Q 226.0 18.0 226.0 40.0 L 226.0 378.0 Q 226.0 400.0 248.0 400.0 L 256.0 400.0 Q 278.0 400.0 278.0 378.0 L 278.0 18.0"},{name:"Waves",color:"#c45b8c",ghost:"#f3c4d8",d:"M 18.0 18.0 L 260.0 18.0 Q 282.0 18.0 282.0 40.0 L 282.0 50.0 Q 282.0 72.0 260.0 72.0 L 40.0 72.0 Q 18.0 72.0 18.0 94.0 L 18.0 104.0 Q 18.0 126.0 40.0 126.0 L 260.0 126.0 Q 282.0 126.0 282.0 148.0 L 282.0 158.0 Q 282.0 180.0 260.0 180.0 L 40.0 180.0 Q 18.0 180.0 18.0 202.0 L 18.0 212.0 Q 18.0 234.0 40.0 234.0 L 260.0 234.0 Q 282.0 234.0 282.0 256.0 L 282.0 266.0 Q 282.0 288.0 260.0 288.0 L 40.0 288.0 Q 18.0 288.0 18.0 310.0 L 18.0 320.0 Q 18.0 342.0 40.0 342.0 L 260.0 342.0 Q 282.0 342.0 282.0 364.0 L 282.0 374.0 Q 282.0 396.0 260.0 396.0 L 18.0 396.0"},{name:"Spiral",color:"#d45b7a",ghost:"#f4c9d4",d:"M 150.0 22.0 L 161.8 23.5 L 173.3 26.4 L 184.5 30.8 L 195.4 36.7 L 205.7 43.8 L 215.5 52.3 L 224.6 61.9 L 233.1 72.7 L 240.8 84.5 L 247.6 97.2 L 253.6 110.8 L 258.7 125.0 L 262.8 139.8 L 266.0 155.0 L 268.2 170.6 L 269.5 186.3 L 269.7 202.1 L 269.0 217.9 L 267.4 233.4 L 264.8 248.7 L 261.3 263.5 L 256.9 277.7 L 251.8 291.3 L 245.9 304.1 L 239.2 316.1 L 232.0 327.1 L 224.2 337.1 L 215.8 345.9 L 207.1 353.6 L 198.0 360.1 L 188.6 365.3 L 179.0 369.2 L 169.4 371.8 L 159.7 373.1 L 150.0 373.0 L 140.5 371.6 L 131.1 369.0 L 122.1 365.1 L 113.4 359.9 L 105.1 353.6 L 97.3 346.2 L 90.0 337.8 L 83.4 328.4 L 77.3 318.2 L 71.9 307.2 L 67.3 295.5 L 63.3 283.2 L 60.1 270.4 L 57.7 257.3 L 56.1 243.9 L 55.3 230.3 L 55.2 216.8 L 56.0 203.3 L 57.4 189.9 L 59.6 176.9 L 62.5 164.3 L 66.1 152.1 L 70.2 140.5 L 75.0 129.6 L 80.3 119.5 L 86.1 110.2 L 92.3 101.8 L 98.9 94.3 L 105.7 87.9 L 112.9 82.4 L 120.2 78.1 L 127.6 74.9 L 135.1 72.8 L 142.6 71.8 L 150.0 72.0 L 157.3 73.3 L 164.4 75.6 L 171.2 79.0 L 177.8 83.5 L 184.0 88.9 L 189.9 95.2 L 195.3 102.4 L 200.2 110.4 L 204.6 119.1 L 208.5 128.4 L 211.9 138.3 L 214.7 148.7 L 216.9 159.4 L 218.5 170.4 L 219.5 181.7 L 219.9 193.0 L 219.8 204.4 L 219.1 215.6 L 217.8 226.7 L 216.0 237.5 L 213.7 248.0 L 211.0 258.1 L 207.7 267.6 L 204.1 276.6 L 200.1 284.9 L 195.8 292.5 L 191.3 299.4 L 186.4 305.5 L 181.4 310.7 L 176.3 315.0 L 171.0 318.5 L 165.7 321.0 L 160.4 322.6 L 155.2 323.3 L 150.0 323.0 L 145.0 321.8 L 140.1 319.8 L 135.4 316.9 L 131.0 313.1 L 126.8 308.6 L 123.0 303.3 L 119.4 297.4 L 116.3 290.8 L 113.4 283.6 L 111.0 276.0 L 109.0 267.9 L 107.4 259.5 L 106.1 250.8 L 105.3 241.8 L 104.9 232.8 L 104.8 223.6 L 105.2 214.5 L 105.9 205.5 L 107.0 196.7 L 108.4 188.0 L 110.1 179.7 L 112.0 171.8 L 114.3 164.2 L 116.7 157.2 L 119.4 150.7 L 122.2 144.7 L 125.2 139.4 L 128.3 134.8 L 131.4 130.8 L 134.6 127.5 L 137.8 124.9 L 140.9 123.1 L 144.0 122.0 L 147.1 121.6 L 150.0 122.0"}]
  },
  {kind:"who", title:"Who is talking?",
    people:[
      {id:"jephthah", name:"Jephthah"},
      {id:"daughter", name:"His daughter"},
      {id:"elders", name:"Elders of Gilead"}
    ],
    prompts:[
      {q:"Come and be our commander, so that we can fight against the Ammonites.", a:"elders"},
      {q:"Let Jehovah be the witness between us.", a:"elders"},
      {q:"Let Jehovah the Judge be judge today.", a:"jephthah"},
      {q:"If you give the Ammonites into my hand, whoever comes out of my house to meet me will become Jehovah’s.", a:"jephthah"},
      {q:"My father, if you have opened your mouth to Jehovah, do to me as you have promised.", a:"daughter"}
    ]
  },
  {kind:"order", title:"Jephthah keeps his promise",
    done:"Jephthah and his daughter kept a hard promise to Jehovah!",
    feed:"Walk Courageously With God · chapter 19",
    steps:[
      "The Israelites throw away their false gods.",
      "The elders ask Jephthah to lead them.",
      "Jephthah makes a promise to Jehovah.",
      "Jehovah helps Jephthah win.",
      "His daughter comes out dancing with a tambourine.",
      "She bravely serves Jehovah at the tabernacle."
    ]
  },
  {kind:"quiz", title:"Brave like Jephthah’s daughter", done:"You can be brave and loyal, like Jephthah’s daughter!",
    qs:[
      {q:"Jephthah’s daughter said, “Do to me as you have promised.” She was…", opts:[{t:"Brave and loyal to Jehovah",a:true},{t:"Grumpy and mean",a:false}]},
      {q:"Every year, the young women of Israel…", opts:[{t:"Went to praise her",a:true},{t:"Forgot all about her",a:false}]},
      {q:"In picture B, the friends sent a sister…", opts:[{t:"A box of gifts and a card",a:true},{t:"A big bill",a:false}]},
      {q:"How can you be brave like them?", opts:[{t:"Keep my promises to Jehovah",a:true},{t:"Forget what I promised",a:false}]}
    ]
  },
  {kind:"search", title:"Word hunt while you listen",
    feed:"Slide across letters. Words from tonight’s meeting.",
    done:"You found them all. Jehovah blesses people who are brave and loyal!",
    words:["JEPHTHAH", "DAUGHTER", "EZEKIEL", "PROMISE", "KINGDOM", "JEHOVAH", "SCROLL", "WHEEL", "EAGLE", "FACES", "BRAVE", "LOYAL", "PEACE", "LION", "BULL", "VOW"],
    grid:[
      ["D", "K", "I", "N", "G", "D", "O", "M", "D", "E", "B", "G"],
      ["O", "A", "B", "B", "U", "L", "L", "B", "Y", "J", "C", "S"],
      ["S", "R", "U", "S", "V", "O", "W", "M", "D", "E", "L", "C"],
      ["B", "E", "E", "G", "B", "T", "B", "P", "P", "P", "J", "R"],
      ["E", "N", "P", "A", "H", "R", "A", "S", "E", "H", "E", "O"],
      ["I", "C", "I", "L", "G", "T", "A", "C", "A", "T", "H", "L"],
      ["K", "F", "B", "N", "B", "L", "E", "V", "C", "H", "O", "L"],
      ["I", "A", "L", "E", "I", "N", "E", "R", "E", "A", "V", "D"],
      ["K", "C", "P", "R", "O", "M", "I", "S", "E", "H", "A", "D"],
      ["O", "E", "H", "S", "T", "W", "H", "E", "E", "L", "H", "G"],
      ["L", "S", "E", "Z", "E", "K", "I", "E", "L", "L", "S", "N"],
      ["U", "L", "I", "O", "N", "R", "D", "L", "O", "Y", "A", "L"]
    ]
  },
  null
];

/* WEEK PACK — buddy answers for this week’s material */
const BUDDY_FACTS = [
  {keys:["chariot","vehicle","wheel","fast","organization"], ans:"Ezekiel saw a giant chariot with wheels inside wheels. It is a picture of the heavenly part of Jehovah’s organization. It is super fast, and Jehovah is in control!"},
  {keys:["eyes","rims"], ans:"The rims of the wheels were full of eyes. That shows Jehovah’s organization sees everything around it."},
  {keys:["throne","rainbow","sapphire","glory"], ans:"Above the chariot, Ezekiel saw Jehovah on a throne like a blue sapphire stone, with a bright light all around him like a rainbow."},
  {keys:["keep pace","keep up","meetings","convention","broadcasting"], ans:"We keep pace with Jehovah’s chariot by going to the meetings and conventions and by watching JW Broadcasting."},
  {keys:["face","faces","cherub","cherubs","lion","bull","eagle","gems"], ans:"Each cherub had four faces: a man, a lion, a bull, and an eagle. They picture Jehovah’s love, justice, power, and wisdom."},
  {keys:["reading","ezekiel","scroll","afraid","stand up"], ans:"In Ezekiel 2, Jehovah told Ezekiel to stand up and go talk to the people of Israel. He said, “Do not be afraid.” Then a hand held out a scroll."},
  {keys:["bible study","house","offer","kind"], ans:"House to house. They kindly offer a Bible study. Being kind means thinking about how the other person feels."},
  {keys:["student","family","opposition","illustration"], ans:"Sometimes a Bible student’s family does not like them studying. We can encourage them and teach in a simple way."},
  {keys:["kingdom","government","daniel","talk"], ans:"God’s Kingdom is a real government in heaven. Daniel 2:44 says it will replace human governments and last forever."},
  {keys:["local needs","local"], ans:"Local Needs is a part just for our congregation. Listen for one thing we can do."},
  {keys:["jephthah","vow","promise"], ans:"Jephthah promised Jehovah that the first one to come out of his house would serve Jehovah. It was hard, but he kept his promise."},
  {keys:["daughter","tambourine","dancing","brave"], ans:"Jephthah’s daughter came out dancing with a tambourine. She bravely said, “Do to me as you have promised.” She served Jehovah at the tabernacle."},
  {keys:["elders","gilead","ammonites","leader"], ans:"The elders of Gilead asked Jephthah to lead them against the Ammonites. Jephthah first tried to make peace."},
  {keys:["idols","false gods","pole"], ans:"The Israelites threw away their false gods and served Jehovah again. Then Jehovah helped them."},
  {keys:["care package","box","gift","encourage"], ans:"The young women of Israel praised Jephthah’s daughter every year. We can encourage our friends too, like sending a box of gifts and a card."},
  {keys:["song 65","65","move ahead"], ans:"Song 65 is Move Ahead! It is the opening song."},
  {keys:["song 63","63","witnesses"], ans:"Song 63 is We’re Jehovah’s Witnesses! We speak about Jehovah without fear."},
  {keys:["song 134","134","children","trust"], ans:"Song 134 is the closing song — Children Are a Trust From God. Children are a precious gift from Jehovah!"},
  {keys:["bored","tired","long"], ans:"Meetings can feel long. Try this: answer the Check, then play the little game. I’m staying with you."},
  {keys:["who are you","your name","buddy"], ans:"I’m Brutus. I know this week’s meeting."},
  {keys:["hello","hi","hey"], ans:"Hi. Look at the purple Check card if you want a hint."}
];
