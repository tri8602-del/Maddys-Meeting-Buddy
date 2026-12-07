/* MIDWEEK week pack — loaded by index.html before the app engine (see README "Weekly update").
   Week of December 7–13, 2026 · Ezekiel 3–4. Source: Life and Ministry Meeting Workbook,
   November–December 2026 (wol.jw.org / jw.org), and Walk Courageously With God (wcg) chapter 20.
   Image paths are relative to index.html. */

/* Song titles and lead sheets used by this week's parts (pages from songs/, the "Sing Out Joyfully" book).
   Song 161 is one of the new songs, so its lead sheet (jw.org original-song lead sheet) lives in this week's folder. */
const SONG_TITLES = {
  71: "Song 71 — We Are Jehovah’s Army!",
  161: "Song 161 — To Do Your Will Is My Delight",
  7: "Song 7 — Jehovah, Our Strength"
};
const SONG_SHEETS = {
  71: ["songs/071-1.png", "songs/071-2.png"],
  161: ["weeks/2026-12-07/midweek/song-161-1.png", "weeks/2026-12-07/midweek/song-161-2.png"],
  7: ["songs/007-1.png"]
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
  id: "2026-12-07",
  heading: "Ezekiel 3–4",
  range: "December 7–13, 2026",
  start: [2026, 11, 8, 19, 0, 0],
  secretKind: "word",
  secretWord: "Gate",
  secretChoices: ["Gate","Boat","Tent","Ladder"],
  secretHint: "Listen in the Congregation Bible Study. Samson carried this on his shoulders all the way up a mountain!",
  secretFoundBlurb: "Samson pulled up the doors of the city gate and carried them up a mountain near Hebron! Jehovah gave him that strength.",
  chestCode: "honey",
  prizeText: "Congratulations — you had a perfect meeting! Mommy and Daddy will take you to get one thing from Sheetz!"
};

const meetingParts = [
  {section:"Opening",title:"Song 71 and Opening Comments",minutes:1,kind:"normal",song:71,
    listen:"Stand ready for song 71, then listen to the opening comments.",
    buddy:"This meeting is Ezekiel 3 and 4. Listen for why we can preach without fear, and for strong Samson.",
    html:`<div class="material-block"><strong>Song 71 and Prayer</strong> — We Are Jehovah’s Army!</div>
<div class="material-block">Opening Comments <em>(1 min.)</em></div>`},
  {section:"Treasures From God’s Word",title:"Why We Preach Fearlessly",minutes:10,kind:"answer",
    listen:"Jehovah made Ezekiel’s forehead hard like a diamond. Why don’t we need to be afraid when we preach?",
    buddy:"Jehovah made Ezekiel’s forehead “like a diamond,” so he would not be afraid. Jehovah gives us strength too. Our message comes from Jehovah, and it can save people’s lives!",
    html:`<div class="source-pic"><img src="weeks/2026-12-07/midweek/mwb-fearless.jpg" alt="Two brothers in the door-to-door ministry calmly walk away from an angry householder."><p>The man at the door is angry, but the brothers stay calm. Jehovah gives them strength.</p></div>
<div class="material-block"><ul>
<li>Our strength and support come from Jehovah <strong>(Eze 3:8, 9; w22.11 5 ¶10-11)</strong></li>
<li>Our message is from Jehovah <strong>(Eze 3:10, 11; bt 134 ¶7)</strong></li>
<li>Our efforts are lifesaving <strong>(Eze 3:18, 19; 1Ti 4:16; w18.05 19 ¶8-9)</strong></li>
</ul></div>
<div class="material-block">Jehovah told Ezekiel: “I have made your forehead like a diamond, harder than flint. Do not be afraid of them.” We keep asking Jehovah for his holy spirit, and he gives it to us.</div>`},
  {section:"Treasures From God’s Word",title:"Spiritual Gems",minutes:10,kind:"questions",
    listen:"Ezekiel told Jehovah something he did not want to do. Did Jehovah listen to him?",
    buddy:"Jehovah told Ezekiel to bake his bread in a way that Ezekiel thought was really yucky. Ezekiel said, “Not that, Sovereign Lord Jehovah!” Jehovah listened and let him do it a different way. Jehovah is humble and listens to us!",
    questions:["Eze 4:12-15—What do we learn from Jehovah’s willingness to listen to Ezekiel?","What spiritual gems from this week’s Bible reading would you like to share?"],
    html:`<div class="material-block review-question"><p><strong>Eze 4:12-15</strong> — What do we learn from Jehovah’s willingness to listen to Ezekiel? <strong>(w94 8/1 13 ¶14-15)</strong></p></div>
<div class="material-block">Ezekiel said: “Not that, Sovereign Lord Jehovah!” Jehovah said: “All right,” and let him do it another way. Jehovah listens patiently, and we can be ready to listen to others too.</div>
<div class="material-block"><p class="review-question">What spiritual gems from this week’s Bible reading would you like to share?</p></div>`},
  {section:"Treasures From God’s Word",title:"Bible Reading",minutes:4,kind:"answer",
    listen:"Follow Ezekiel 3:16-27. What job did Jehovah give Ezekiel?",
    buddy:"This reading is Ezekiel 3:16-27. Jehovah made Ezekiel a watchman. A watchman warns people so they can stay safe. Ezekiel had to warn the people from Jehovah.",
    html:`<div class="material-block"><strong>Ezekiel 3:16-27</strong> <em>(th study 2)</em></div>
<div class="material-block">Jehovah said: “Son of man, I have appointed you as a watchman to the house of Israel.” Ezekiel had to warn the people. Then Ezekiel saw Jehovah’s glory in the valley plain, and he fell facedown. Jehovah said: “When I speak with you I will open your mouth.”</div>`},
  {section:"Apply Yourself to the Field Ministry",title:"Starting a Conversation",minutes:3,kind:"answer",
    listen:"House to house. Listen for the Bible truth they share.",
    buddy:"House to house. They share a simple Bible truth, like “Did you know that God has a name?” They also listen and let the other person talk.",
    html:`<div class="material-block"><strong>HOUSE TO HOUSE.</strong> Share a Bible truth, such as one from appendix A of the <em>Love People</em> brochure. <em>(lmd lesson 1 point 5)</em></div>
<div class="material-block">A good way to start: “Did you know that . . . ?” Then show the scripture. And listen! Don’t talk too much.</div>`},
  {section:"Apply Yourself to the Field Ministry",title:"Starting a Conversation",minutes:4,kind:"answer",
    listen:"Public witnessing. The person heard something wrong about us. How does the publisher answer?",
    buddy:"The person heard something wrong about Jehovah’s Witnesses. The publisher stays calm and humble, shows what the Bible says, and does not argue.",
    html:`<div class="material-block"><strong>PUBLIC WITNESSING.</strong> The person has heard that Jehovah’s Witnesses are a cult. <em>(lmd lesson 4 point 4)</em></div>
<div class="material-block">Make clear that the Bible is the source of the truths we share. Stay mild and calm. We do not want to argue.</div>`},
  {section:"Apply Yourself to the Field Ministry",title:"Making Disciples",minutes:5,kind:"answer",
    listen:"Listen for what the teacher talks about with her Bible student.",
    buddy:"The teacher talks with her Bible student about being clean. It takes courage to kindly talk about something the student needs to work on.",
    html:`<div class="material-block">Talk to your student about cleanliness. <em>(lmd lesson 12 point 4)</em></div>
<div class="material-block">Ask: “What practical help can I offer?” Pray for the courage to talk lovingly about what the student needs to do.</div>`},
  {section:"Living as Christians",title:"Song 161 — To Do Your Will Is My Delight",minutes:0,kind:"song",song:161,
    listen:"Follow the words. This song is about loving to do what Jehovah wants.",
    buddy:"To do your will is my delight! That means we are happy to do what Jehovah wants, like Jesus was.",
    html:`<div class="material-block"><strong>Song 161</strong> — To Do Your Will Is My Delight</div>`},
  {section:"Living as Christians",title:"Local Needs",minutes:15,kind:"normal",
    listen:"This part is about our own congregation. Listen for one thing the brother asks us to do.",
    buddy:"Local Needs is just for our congregation. Listen and you can tell Mommy one thing you heard.",
    html:`<div class="material-block"><strong>Local Needs</strong> <em>(15 min.)</em></div>
<div class="material-block">The elders choose this part for our own congregation. Listen for one thing we can do.</div>`},
  {section:"Congregation Bible Study",title:"Samson — He Found Courage in a Time of Weakness",minutes:30,kind:"cbs",
    listen:"Listen for who gave Samson his strength, and what Samson did when he was weak.",
    buddy:"Jehovah gave Samson his great strength. Samson made a big mistake, but he did not give up. He prayed to Jehovah, and Jehovah made him strong one more time!",
    html:`<div class="cbs-reference"><strong>Walk Courageously With God, chapter 20</strong><br>Read: Judges 13:1–16:31</div>
<div class="source-pic"><img src="weeks/2026-12-07/midweek/wcg-pillars.jpg" alt="Samson standing between two pillars and praying while a large crowd of revelers mock him."><p>Samson stood between two big pillars and prayed: “Remember me, please, and strengthen me, please.”</p></div>
<div class="story-text">
<p>Samson was a judge in Israel for 20 years. Before he was born, Jehovah’s angel said that no razor should touch his head. Samson was a Nazirite, so he never cut his hair.</p>
<p>As long as Samson stayed true to that promise, Jehovah gave him amazing strength. Once he even beat a lion with his bare hands! Another time, he pulled up the big doors of a city gate and carried them all the way up a mountain near Hebron.</p>
<p>The Philistines were the enemies of God’s people. They paid a woman named Delilah to find out Samson’s secret. She kept asking him, again and again. At last Samson told her. While he slept, his hair was cut, and Jehovah left him. Samson’s strength was gone, and the Philistines took him to their prison.</p>
<p>But Samson’s hair grew back. The Philistines had a big party for their false god Dagon, and they brought Samson out to laugh at him. Samson stood between two great pillars and prayed: “Remember me, please, and strengthen me, please, just this once, O God.”</p>
<p>Jehovah answered! Samson pushed with all his might, and the whole temple came crashing down. Samson made a big mistake, but he did not give up. The Bible lists him with people of great faith, who “from a weak state were made powerful.” — Hebrews 11:32-34</p>
</div>
<div class="review-question"><strong>For discussion:</strong> In what ways did Samson show courage?</div>`},
  {section:"Congregation Bible Study",title:"Dig Deeper",minutes:0,kind:"cbs",
    listen:"Pick one Dig Deeper question and try to answer it.",
    buddy:"Samson carried the heavy city doors about 60 kilometers (37 miles), up a mountain 900 meters (3,000 feet) high! He needed Jehovah’s holy spirit to do that.",
    html:`<div class="review-list">
<div class="review-question"><strong>1. Why could Samson touch dead bodies and still remain a Nazirite? (w05 1/15 30 ¶1–31 ¶1)</strong></div>
<div class="review-question"><strong>2. What shows that Samson needed God’s holy spirit to carry the doors and the side posts from Gaza to Hebron? (w04 10/15 15 ¶7-8)</strong></div>
<div class="source-pic"><img src="weeks/2026-12-07/midweek/wcg-gate.jpg" alt="Samson trekking up rocky terrain while carrying a set of city doors and side posts on his shoulders. A map in the background shows the distance and elevation gain from Gaza to Hebron."><p>From Gaza to Hebron: 60 km (37 mi) and 900 m (3,000 ft) uphill, carrying the city doors!</p></div>
<div class="review-question"><strong>3. What indicates that Delilah might have been an Israelite? (w05 3/15 28 ¶3)</strong></div>
<div class="review-question"><strong>4. Why did Samson pray to take revenge for only “one of [his] two eyes”? (Judg. 16:28; it “Samson” ¶10)</strong></div>
</div>`},
  {section:"Congregation Bible Study",title:"Reflect on the Lessons",minutes:0,kind:"cbs",
    listen:"Samson told a secret he should have kept. What can we learn? And what if we make a mistake?",
    buddy:"Elders keep private things private, even at home. And if we make a mistake, we don’t give up! Jehovah still used Samson after his mistake.",
    html:`<div class="review-list">
<div class="review-question"><strong>Under pressure, Samson revealed confidential information to Delilah. What can elders and their wives learn from this?</strong></div>
<div class="source-pic"><img src="weeks/2026-12-07/midweek/wcg-elders.jpg" alt="Collage: 1. Three elders meet with a sister. 2. Later, one of the elders chats with his wife at home over a cup of tea."><p>The elders talk with a sister. Later, at home with his wife, the elder keeps what was said private.</p></div>
<div class="review-question"><strong>Samson made a serious mistake, but Jehovah later used him mightily. If a Christian today makes a mistake, how may the example of Samson motivate him not to give up?</strong></div>
<div class="review-question"><strong>How might you imitate the courage of Samson in your life?</strong></div>
</div>`},
  {section:"Congregation Bible Study",title:"Meditate on the Bigger Picture",minutes:0,kind:"cbs",
    listen:"What does the story of Samson teach you about Jehovah?",
    buddy:"Jehovah gave Samson his strength, and Jehovah listened when Samson prayed. Jehovah can make us strong when we are weak.",
    html:`<div class="review-list">
<div class="review-question"><strong>What does this account teach me about Jehovah?</strong></div>
<div class="review-question"><strong>How does the account tie in with Jehovah’s purposes?</strong></div>
<div class="review-question"><strong>What would I like to ask Samson in the resurrection?</strong></div>
</div>`},
  {section:"Closing",title:"Concluding Comments",minutes:3,kind:"normal",song:7,
    listen:"Listen for the concluding comments, then sing song 7.",
    buddy:"You did it. Song 7 — Jehovah, Our Strength. Jehovah is our Rock and our strength!",
    html:`<div class="material-block"><strong>Concluding Comments</strong> <em>(3 min.)</em></div>
<div class="material-block"><strong>Song 7 and Prayer</strong> — Jehovah, Our Strength</div>`}
];

/* WEEK PACK — listening checks, one per meetingParts index */
const PART_CHECKS = [
  {q:"What is the opening song tonight?", opts:["Song 71 — We Are Jehovah’s Army!","Song 7","Song 1"], a:0, hint:"Look at the song button."},
  {q:"Jehovah made Ezekiel’s forehead hard like a…", opts:["Diamond","Marshmallow","Pillow"], a:0, hint:"Treasures, Ezekiel 3:9."},
  {q:"When Ezekiel said, “Not that!” Jehovah…", opts:["Listened to him","Got angry","Did not hear"], a:0, hint:"Spiritual Gems, Ezekiel 4:14, 15."},
  {q:"Jehovah made Ezekiel a…", opts:["Watchman","Fisherman","King"], a:0, hint:"Ezekiel 3:17."},
  {q:"In the house-to-house part, they share…", opts:["A Bible truth","A cookie","A ride in a car"], a:0, hint:"Starting a Conversation."},
  {q:"When someone says something wrong about us, we…", opts:["Stay calm and show the Bible","Argue loudly","Run away"], a:0, hint:"Public witnessing."},
  {q:"The teacher talks to her Bible student about…", opts:["Being clean","Video games","Candy"], a:0, hint:"Making Disciples."},
  {q:"Song 161 is…", opts:["To Do Your Will Is My Delight","A song about fishing","A birthday song"], a:0, hint:"Look at the song button."},
  {q:"Local Needs is a part for…", opts:["Our own congregation","A different country","Only the children"], a:0, hint:"The elders choose it."},
  {q:"Who gave Samson his great strength?", opts:["Jehovah","Delilah","The Philistines"], a:0, hint:"Walk Courageously With God, chapter 20."},
  {q:"In picture A, Samson carries…", opts:["The doors of a city gate","A little lamb","A boat"], a:0, hint:"Judges 16:3."},
  {q:"Samson made a mistake, but he…", opts:["Did not give up","Stopped praying","Ran away"], a:0, hint:"Reflect on the Lessons."},
  {q:"What does Samson’s story teach us about Jehovah?", opts:["He can make us strong when we are weak","He never listens","He only helps big armies"], a:0, hint:"Hebrews 11:34."},
  {q:"The closing song is…", opts:["Song 7 — Jehovah, Our Strength","Song 71","Song 10"], a:0, hint:"Stay for the last song."}
];

/* WEEK PACK — portraits for this week's games (new pictures made for this week, kept in this week's folder) */
const WHO_PORTRAITS = {
  samson:"weeks/2026-12-07/midweek/who-samson.jpg",
  delilah:"weeks/2026-12-07/midweek/who-delilah.jpg",
  angel:"weeks/2026-12-07/midweek/who-angel.jpg"
};
const WISE_PORTRAITS = {
  wise:"weeks/2026-12-07/midweek/wise-preach-brave.jpg",
  unwise:"weeks/2026-12-07/midweek/unwise-hide-afraid.jpg"
};
/* WEEK PACK — little games, one per meetingParts index, different from the check */
const PART_GAMES = [
  null,
  {kind:"wise", title:"Preach without fear?",
    prompts:[
      {q:"I pray to Jehovah for strength before we go preaching.", a:"wise"},
      {q:"I am too scared, so I hide and never tell anyone about Jehovah.", a:"unwise"},
      {q:"Someone is grumpy at the door, and we stay calm and kind.", a:"wise"},
      {q:"I make up my own message instead of using the Bible.", a:"unwise"},
      {q:"We warn people because Jehovah’s message can save lives.", a:"wise"},
      {q:"I remember that Jehovah is helping me.", a:"wise"}
    ]
  },
  {kind:"quiz", title:"Jehovah listens", done:"Jehovah listens to us, and we can listen to others too!",
    qs:[
      {q:"Ezekiel did not want to bake his bread the yucky way. He said…", opts:[{t:"“Not that, Sovereign Lord Jehovah!”",a:true},{t:"Nothing at all",a:false}]},
      {q:"Jehovah said, “All right,” and…", opts:[{t:"Let him do it another way",a:true},{t:"Stopped talking to him",a:false}]},
      {q:"This shows that Jehovah is…", opts:[{t:"Humble and listens patiently",a:true},{t:"Too busy to listen",a:false}]},
      {q:"We can be like Jehovah when we…", opts:[{t:"Listen to others",a:true},{t:"Never listen",a:false}]}
    ]
  },
  {kind:"order", title:"Ezekiel the watchman",
    feed:"Ezekiel 3:16-27",
    done:"Ezekiel was Jehovah’s watchman. He warned the people!",
    steps:[
      "After seven days, Jehovah speaks to Ezekiel.",
      "Jehovah makes Ezekiel a watchman for Israel.",
      "Ezekiel must warn the people from Jehovah.",
      "Ezekiel sees Jehovah’s glory in the valley plain and falls facedown.",
      "Jehovah says, “I will open your mouth.”"
    ]
  },
  {kind:"trace", title:"Trace while you listen", stars:0,
    designs:[{name:"Coil",color:"#6f4b96",ghost:"#ddd0ee",d:"M 18.0 18.0 L 262.0 18.0 Q 282.0 18.0 282.0 38.0 L 282.0 380.0 Q 282.0 400.0 262.0 400.0 L 90.0 400.0 Q 70.0 400.0 70.0 380.0 L 70.0 90.0 Q 70.0 70.0 90.0 70.0 L 210.0 70.0 Q 230.0 70.0 230.0 90.0 L 230.0 328.0 Q 230.0 348.0 210.0 348.0 L 142.0 348.0 Q 122.0 348.0 122.0 328.0 L 122.0 142.0 Q 122.0 122.0 142.0 122.0 L 158.0 122.0 Q 178.0 122.0 178.0 142.0 L 178.0 296.0"},{name:"Snake",color:"#2a8aa0",ghost:"#c5e6ec",d:"M 18.0 18.0 L 18.0 378.0 Q 18.0 400.0 40.0 400.0 L 48.0 400.0 Q 70.0 400.0 70.0 378.0 L 70.0 40.0 Q 70.0 18.0 92.0 18.0 L 100.0 18.0 Q 122.0 18.0 122.0 40.0 L 122.0 378.0 Q 122.0 400.0 144.0 400.0 L 152.0 400.0 Q 174.0 400.0 174.0 378.0 L 174.0 40.0 Q 174.0 18.0 196.0 18.0 L 204.0 18.0 Q 226.0 18.0 226.0 40.0 L 226.0 378.0 Q 226.0 400.0 248.0 400.0 L 256.0 400.0 Q 278.0 400.0 278.0 378.0 L 278.0 18.0"},{name:"Waves",color:"#c45b8c",ghost:"#f3c4d8",d:"M 18.0 18.0 L 260.0 18.0 Q 282.0 18.0 282.0 40.0 L 282.0 50.0 Q 282.0 72.0 260.0 72.0 L 40.0 72.0 Q 18.0 72.0 18.0 94.0 L 18.0 104.0 Q 18.0 126.0 40.0 126.0 L 260.0 126.0 Q 282.0 126.0 282.0 148.0 L 282.0 158.0 Q 282.0 180.0 260.0 180.0 L 40.0 180.0 Q 18.0 180.0 18.0 202.0 L 18.0 212.0 Q 18.0 234.0 40.0 234.0 L 260.0 234.0 Q 282.0 234.0 282.0 256.0 L 282.0 266.0 Q 282.0 288.0 260.0 288.0 L 40.0 288.0 Q 18.0 288.0 18.0 310.0 L 18.0 320.0 Q 18.0 342.0 40.0 342.0 L 260.0 342.0 Q 282.0 342.0 282.0 364.0 L 282.0 374.0 Q 282.0 396.0 260.0 396.0 L 18.0 396.0"},{name:"Spiral",color:"#d45b7a",ghost:"#f4c9d4",d:"M 150.0 22.0 L 161.8 23.5 L 173.3 26.4 L 184.5 30.8 L 195.4 36.7 L 205.7 43.8 L 215.5 52.3 L 224.6 61.9 L 233.1 72.7 L 240.8 84.5 L 247.6 97.2 L 253.6 110.8 L 258.7 125.0 L 262.8 139.8 L 266.0 155.0 L 268.2 170.6 L 269.5 186.3 L 269.7 202.1 L 269.0 217.9 L 267.4 233.4 L 264.8 248.7 L 261.3 263.5 L 256.9 277.7 L 251.8 291.3 L 245.9 304.1 L 239.2 316.1 L 232.0 327.1 L 224.2 337.1 L 215.8 345.9 L 207.1 353.6 L 198.0 360.1 L 188.6 365.3 L 179.0 369.2 L 169.4 371.8 L 159.7 373.1 L 150.0 373.0 L 140.5 371.6 L 131.1 369.0 L 122.1 365.1 L 113.4 359.9 L 105.1 353.6 L 97.3 346.2 L 90.0 337.8 L 83.4 328.4 L 77.3 318.2 L 71.9 307.2 L 67.3 295.5 L 63.3 283.2 L 60.1 270.4 L 57.7 257.3 L 56.1 243.9 L 55.3 230.3 L 55.2 216.8 L 56.0 203.3 L 57.4 189.9 L 59.6 176.9 L 62.5 164.3 L 66.1 152.1 L 70.2 140.5 L 75.0 129.6 L 80.3 119.5 L 86.1 110.2 L 92.3 101.8 L 98.9 94.3 L 105.7 87.9 L 112.9 82.4 L 120.2 78.1 L 127.6 74.9 L 135.1 72.8 L 142.6 71.8 L 150.0 72.0 L 157.3 73.3 L 164.4 75.6 L 171.2 79.0 L 177.8 83.5 L 184.0 88.9 L 189.9 95.2 L 195.3 102.4 L 200.2 110.4 L 204.6 119.1 L 208.5 128.4 L 211.9 138.3 L 214.7 148.7 L 216.9 159.4 L 218.5 170.4 L 219.5 181.7 L 219.9 193.0 L 219.8 204.4 L 219.1 215.6 L 217.8 226.7 L 216.0 237.5 L 213.7 248.0 L 211.0 258.1 L 207.7 267.6 L 204.1 276.6 L 200.1 284.9 L 195.8 292.5 L 191.3 299.4 L 186.4 305.5 L 181.4 310.7 L 176.3 315.0 L 171.0 318.5 L 165.7 321.0 L 160.4 322.6 L 155.2 323.3 L 150.0 323.0 L 145.0 321.8 L 140.1 319.8 L 135.4 316.9 L 131.0 313.1 L 126.8 308.6 L 123.0 303.3 L 119.4 297.4 L 116.3 290.8 L 113.4 283.6 L 111.0 276.0 L 109.0 267.9 L 107.4 259.5 L 106.1 250.8 L 105.3 241.8 L 104.9 232.8 L 104.8 223.6 L 105.2 214.5 L 105.9 205.5 L 107.0 196.7 L 108.4 188.0 L 110.1 179.7 L 112.0 171.8 L 114.3 164.2 L 116.7 157.2 L 119.4 150.7 L 122.2 144.7 L 125.2 139.4 L 128.3 134.8 L 131.4 130.8 L 134.6 127.5 L 137.8 124.9 L 140.9 123.1 L 144.0 122.0 L 147.1 121.6 L 150.0 122.0"}]
  },
  {kind:"quiz", title:"Stay calm and use the Bible", done:"Calm, humble and kind, with the Bible. That’s how we answer!",
    qs:[
      {q:"Someone heard something wrong about Jehovah’s Witnesses. We…", opts:[{t:"Stay calm and kind",a:true},{t:"Get angry",a:false}]},
      {q:"Where do the truths we share come from?", opts:[{t:"The Bible",a:true},{t:"Our own ideas",a:false}]},
      {q:"If the person wants to argue, we…", opts:[{t:"Stay mild and know when to leave",a:true},{t:"Argue louder",a:false}]}
    ]
  },
  {kind:"quiz", title:"Helping a Bible student", done:"A kind, brave teacher helps a Bible student grow!",
    qs:[
      {q:"The teacher talks to her student about…", opts:[{t:"Being clean",a:true},{t:"Her favorite TV show",a:false}]},
      {q:"Before talking about something hard, the teacher can…", opts:[{t:"Pray for courage",a:true},{t:"Say nothing ever",a:false}]},
      {q:"She talks to the student…", opts:[{t:"Lovingly and kindly",a:true},{t:"In a mean way",a:false}]}
    ]
  },
  null,
  {kind:"trace", title:"Trace while you listen", stars:0,
    designs:[{name:"Coil",color:"#6f4b96",ghost:"#ddd0ee",d:"M 18.0 18.0 L 262.0 18.0 Q 282.0 18.0 282.0 38.0 L 282.0 380.0 Q 282.0 400.0 262.0 400.0 L 90.0 400.0 Q 70.0 400.0 70.0 380.0 L 70.0 90.0 Q 70.0 70.0 90.0 70.0 L 210.0 70.0 Q 230.0 70.0 230.0 90.0 L 230.0 328.0 Q 230.0 348.0 210.0 348.0 L 142.0 348.0 Q 122.0 348.0 122.0 328.0 L 122.0 142.0 Q 122.0 122.0 142.0 122.0 L 158.0 122.0 Q 178.0 122.0 178.0 142.0 L 178.0 296.0"},{name:"Snake",color:"#2a8aa0",ghost:"#c5e6ec",d:"M 18.0 18.0 L 18.0 378.0 Q 18.0 400.0 40.0 400.0 L 48.0 400.0 Q 70.0 400.0 70.0 378.0 L 70.0 40.0 Q 70.0 18.0 92.0 18.0 L 100.0 18.0 Q 122.0 18.0 122.0 40.0 L 122.0 378.0 Q 122.0 400.0 144.0 400.0 L 152.0 400.0 Q 174.0 400.0 174.0 378.0 L 174.0 40.0 Q 174.0 18.0 196.0 18.0 L 204.0 18.0 Q 226.0 18.0 226.0 40.0 L 226.0 378.0 Q 226.0 400.0 248.0 400.0 L 256.0 400.0 Q 278.0 400.0 278.0 378.0 L 278.0 18.0"},{name:"Waves",color:"#c45b8c",ghost:"#f3c4d8",d:"M 18.0 18.0 L 260.0 18.0 Q 282.0 18.0 282.0 40.0 L 282.0 50.0 Q 282.0 72.0 260.0 72.0 L 40.0 72.0 Q 18.0 72.0 18.0 94.0 L 18.0 104.0 Q 18.0 126.0 40.0 126.0 L 260.0 126.0 Q 282.0 126.0 282.0 148.0 L 282.0 158.0 Q 282.0 180.0 260.0 180.0 L 40.0 180.0 Q 18.0 180.0 18.0 202.0 L 18.0 212.0 Q 18.0 234.0 40.0 234.0 L 260.0 234.0 Q 282.0 234.0 282.0 256.0 L 282.0 266.0 Q 282.0 288.0 260.0 288.0 L 40.0 288.0 Q 18.0 288.0 18.0 310.0 L 18.0 320.0 Q 18.0 342.0 40.0 342.0 L 260.0 342.0 Q 282.0 342.0 282.0 364.0 L 282.0 374.0 Q 282.0 396.0 260.0 396.0 L 18.0 396.0"},{name:"Spiral",color:"#d45b7a",ghost:"#f4c9d4",d:"M 150.0 22.0 L 161.8 23.5 L 173.3 26.4 L 184.5 30.8 L 195.4 36.7 L 205.7 43.8 L 215.5 52.3 L 224.6 61.9 L 233.1 72.7 L 240.8 84.5 L 247.6 97.2 L 253.6 110.8 L 258.7 125.0 L 262.8 139.8 L 266.0 155.0 L 268.2 170.6 L 269.5 186.3 L 269.7 202.1 L 269.0 217.9 L 267.4 233.4 L 264.8 248.7 L 261.3 263.5 L 256.9 277.7 L 251.8 291.3 L 245.9 304.1 L 239.2 316.1 L 232.0 327.1 L 224.2 337.1 L 215.8 345.9 L 207.1 353.6 L 198.0 360.1 L 188.6 365.3 L 179.0 369.2 L 169.4 371.8 L 159.7 373.1 L 150.0 373.0 L 140.5 371.6 L 131.1 369.0 L 122.1 365.1 L 113.4 359.9 L 105.1 353.6 L 97.3 346.2 L 90.0 337.8 L 83.4 328.4 L 77.3 318.2 L 71.9 307.2 L 67.3 295.5 L 63.3 283.2 L 60.1 270.4 L 57.7 257.3 L 56.1 243.9 L 55.3 230.3 L 55.2 216.8 L 56.0 203.3 L 57.4 189.9 L 59.6 176.9 L 62.5 164.3 L 66.1 152.1 L 70.2 140.5 L 75.0 129.6 L 80.3 119.5 L 86.1 110.2 L 92.3 101.8 L 98.9 94.3 L 105.7 87.9 L 112.9 82.4 L 120.2 78.1 L 127.6 74.9 L 135.1 72.8 L 142.6 71.8 L 150.0 72.0 L 157.3 73.3 L 164.4 75.6 L 171.2 79.0 L 177.8 83.5 L 184.0 88.9 L 189.9 95.2 L 195.3 102.4 L 200.2 110.4 L 204.6 119.1 L 208.5 128.4 L 211.9 138.3 L 214.7 148.7 L 216.9 159.4 L 218.5 170.4 L 219.5 181.7 L 219.9 193.0 L 219.8 204.4 L 219.1 215.6 L 217.8 226.7 L 216.0 237.5 L 213.7 248.0 L 211.0 258.1 L 207.7 267.6 L 204.1 276.6 L 200.1 284.9 L 195.8 292.5 L 191.3 299.4 L 186.4 305.5 L 181.4 310.7 L 176.3 315.0 L 171.0 318.5 L 165.7 321.0 L 160.4 322.6 L 155.2 323.3 L 150.0 323.0 L 145.0 321.8 L 140.1 319.8 L 135.4 316.9 L 131.0 313.1 L 126.8 308.6 L 123.0 303.3 L 119.4 297.4 L 116.3 290.8 L 113.4 283.6 L 111.0 276.0 L 109.0 267.9 L 107.4 259.5 L 106.1 250.8 L 105.3 241.8 L 104.9 232.8 L 104.8 223.6 L 105.2 214.5 L 105.9 205.5 L 107.0 196.7 L 108.4 188.0 L 110.1 179.7 L 112.0 171.8 L 114.3 164.2 L 116.7 157.2 L 119.4 150.7 L 122.2 144.7 L 125.2 139.4 L 128.3 134.8 L 131.4 130.8 L 134.6 127.5 L 137.8 124.9 L 140.9 123.1 L 144.0 122.0 L 147.1 121.6 L 150.0 122.0"}]
  },
  {kind:"who", title:"Who is talking?",
    people:[
      {id:"samson", name:"Samson"},
      {id:"delilah", name:"Delilah"},
      {id:"angel", name:"Jehovah’s angel"}
    ],
    prompts:[
      {q:"No razor should touch his head, because the child will be a Nazirite of God.", a:"angel"},
      {q:"Please tell me where your great power comes from.", a:"delilah"},
      {q:"The Philistines are upon you, Samson!", a:"delilah"},
      {q:"I will go out as at other times and shake myself free.", a:"samson"},
      {q:"Remember me, please, and strengthen me, please, just this once, O God.", a:"samson"}
    ]
  },
  {kind:"order", title:"Samson’s story",
    done:"Samson made a mistake, but he prayed, and Jehovah made him strong again!",
    feed:"Walk Courageously With God · chapter 20",
    steps:[
      "Jehovah’s angel says the baby will be a Nazirite.",
      "Samson carries the city gate doors up a mountain.",
      "Delilah keeps asking for Samson’s secret.",
      "Samson’s hair is cut, and his strength is gone.",
      "Samson’s hair grows back, and he prays to Jehovah.",
      "Samson pushes the pillars, and the temple falls."
    ]
  },
  {kind:"quiz", title:"Don’t give up!", done:"Even after a mistake, we keep serving Jehovah, like Samson!",
    qs:[
      {q:"Samson told Delilah a secret he should have kept. Elders today…", opts:[{t:"Keep private things private",a:true},{t:"Tell everybody",a:false}]},
      {q:"If I make a mistake, I should…", opts:[{t:"Not give up, and pray to Jehovah",a:true},{t:"Stop serving Jehovah",a:false}]},
      {q:"After Samson’s mistake, Jehovah…", opts:[{t:"Used him mightily",a:true},{t:"Forgot him forever",a:false}]},
      {q:"How can you be brave like Samson?", opts:[{t:"Ask Jehovah for strength",a:true},{t:"Try to do it all alone",a:false}]}
    ]
  },
  {kind:"search", title:"Word hunt while you listen",
    feed:"Slide across letters. Words from tonight’s meeting.",
    done:"You found them all. Jehovah makes us strong!",
    words:["SAMSON", "EZEKIEL", "WATCHMAN", "FEARLESS", "JEHOVAH", "STRENGTH", "COURAGE", "PILLARS", "HONEY", "SCROLL", "GATE", "HAIR", "LION", "PRAY", "WARN", "BRAVE"],
    grid:[
      ["H", "A", "I", "R", "R", "D", "L", "S", "F", "B", "B", "W"],
      ["A", "G", "B", "R", "N", "E", "R", "S", "W", "S", "P", "G"],
      ["L", "I", "D", "O", "I", "A", "W", "F", "D", "A", "H", "A"],
      ["N", "H", "I", "K", "L", "W", "R", "P", "S", "M", "S", "T"],
      ["N", "L", "E", "L", "J", "A", "F", "F", "T", "S", "C", "E"],
      ["H", "Z", "I", "C", "E", "T", "B", "E", "R", "O", "R", "H"],
      ["E", "P", "K", "O", "H", "C", "R", "A", "E", "N", "O", "W"],
      ["P", "H", "T", "U", "O", "H", "A", "R", "N", "U", "L", "A"],
      ["N", "O", "G", "R", "V", "M", "V", "L", "G", "P", "L", "R"],
      ["P", "N", "I", "A", "A", "A", "E", "E", "T", "R", "L", "N"],
      ["R", "E", "U", "G", "H", "N", "D", "S", "H", "A", "G", "C"],
      ["B", "Y", "A", "E", "A", "R", "L", "S", "N", "Y", "U", "K"]
    ]
  },
  null
];

/* WEEK PACK — buddy answers for this week’s material */
const BUDDY_FACTS = [
  {keys:["fearless","afraid","scared","fear","diamond","forehead"], ans:"Jehovah made Ezekiel’s forehead “like a diamond” so he would not be afraid. Jehovah gives us strength to preach too."},
  {keys:["message","preach","preaching"], ans:"Our message is from Jehovah, not our own ideas. It can save people’s lives!"},
  {keys:["watchman","warn","warning"], ans:"Jehovah made Ezekiel a watchman. A watchman warns people. Ezekiel had to warn the people from Jehovah."},
  {keys:["bread","yucky","not that","gems"], ans:"Ezekiel said, “Not that, Sovereign Lord Jehovah!” Jehovah listened and let him bake his bread a different way. Jehovah listens to us!"},
  {keys:["reading","ezekiel","valley","glory"], ans:"In Ezekiel 3, Jehovah made Ezekiel a watchman. Ezekiel saw Jehovah’s glory in the valley plain and fell facedown."},
  {keys:["bible truth","did you know","house"], ans:"House to house, they share a Bible truth, like “Did you know that God has a name?” And they listen."},
  {keys:["cult","public","argue","calm"], ans:"When someone heard something wrong about us, we stay calm and humble and show what the Bible says. We don’t argue."},
  {keys:["clean","cleanliness","student"], ans:"The teacher kindly talks to her Bible student about being clean. She prays for courage first."},
  {keys:["local needs","local"], ans:"Local Needs is a part just for our congregation. Listen for one thing we can do."},
  {keys:["samson","strong","strength"], ans:"Jehovah gave Samson amazing strength. Samson was a Nazirite, so he never cut his hair."},
  {keys:["hair","nazirite","razor"], ans:"Samson was a Nazirite, so no razor touched his head. When his hair was cut, Jehovah left him and his strength was gone."},
  {keys:["gate","doors","mountain","hebron"], ans:"Samson pulled up the doors of the city gate and carried them up a mountain near Hebron!"},
  {keys:["delilah","secret"], ans:"Delilah kept asking Samson for his secret. At last he told her. That was a big mistake."},
  {keys:["pillars","temple","dagon","pray"], ans:"Samson prayed, “Remember me, please, and strengthen me.” Jehovah answered, and Samson pushed the pillars down."},
  {keys:["mistake","give up"], ans:"Samson made a big mistake, but he did not give up. Jehovah used him again!"},
  {keys:["song 71","71","army"], ans:"Song 71 is We Are Jehovah’s Army! It is the opening song."},
  {keys:["song 161","161","delight","will"], ans:"Song 161 is To Do Your Will Is My Delight. We are happy to do what Jehovah wants!"},
  {keys:["song 7","jehovah our strength","rock"], ans:"Song 7 is the closing song — Jehovah, Our Strength. Jehovah is our Rock!"},
  {keys:["bored","tired","long"], ans:"Meetings can feel long. Try this: answer the Check, then play the little game. I’m staying with you."},
  {keys:["who are you","your name","buddy"], ans:"I’m Brutus. I know this week’s meeting."},
  {keys:["hello","hi","hey"], ans:"Hi. Look at the purple Check card if you want a hint."}
];
