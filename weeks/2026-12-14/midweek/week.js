/* MIDWEEK week pack — loaded by index.html before the app engine (see README "Weekly update").
   Week of December 14–20, 2026 · Ezekiel 5–6. Source: Life and Ministry Meeting Workbook,
   November–December 2026 (wol.jw.org / jw.org), and Walk Courageously With God (wcg) chapter 21.
   Image paths are relative to index.html. */

/* Song titles and lead sheets used by this week's parts (pages from songs/, the "Sing Out Joyfully" book).
   Song 153 is one of the new songs, so its lead sheet (jw.org original-song lead sheet) lives in this week's folder. */
const SONG_TITLES = {
  49: "Song 49 — Making Jehovah’s Heart Glad",
  153: "Song 153 — Give Me Courage",
  133: "Song 133 — Worship Jehovah During Youth"
};
const SONG_SHEETS = {
  49: ["songs/049-1.png"],
  153: ["weeks/2026-12-14/midweek/song-153-1.png", "weeks/2026-12-14/midweek/song-153-2.png"],
  133: ["songs/133-1.png"]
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
  id: "2026-12-14",
  heading: "Ezekiel 5–6",
  range: "December 14–20, 2026",
  start: [2026, 11, 15, 19, 0, 0],
  secretKind: "word",
  secretWord: "Coat",
  secretChoices: ["Coat","Crown","Sword","Basket"],
  secretHint: "Listen in the Congregation Bible Study. Every year, Samuel’s mother made him a new one of these!",
  secretFoundBlurb: "Every year, Hannah made little Samuel a new sleeveless coat and brought it to him at the tabernacle!",
  chestCode: "lamp",
  prizeText: "Congratulations — you had a perfect meeting! Mommy and Daddy will take you to get one thing from Sheetz!"
};

const meetingParts = [
  {section:"Opening",title:"Song 49 and Opening Comments",minutes:1,kind:"normal",song:49,
    listen:"Stand ready for song 49, then listen to the opening comments.",
    buddy:"This meeting is Ezekiel 5 and 6. Listen for what makes Jehovah’s heart sad, and for young Samuel, who listened to Jehovah!",
    html:`<div class="material-block"><strong>Song 49 and Prayer</strong> — Making Jehovah’s Heart Glad</div>
<div class="material-block">Opening Comments <em>(1 min.)</em></div>`},
  {section:"Treasures From God’s Word",title:"Idolaters Break Jehovah’s Heart",minutes:10,kind:"answer",
    listen:"Jehovah’s people worshipped idols. How did that make Jehovah feel?",
    buddy:"Jehovah’s people bowed down to idols, even at his own temple. That made Jehovah feel “brokenhearted.” We worship only Jehovah, and we keep him first.",
    html:`<div class="source-pic"><img src="weeks/2026-12-14/midweek/mwb-idols.jpg" alt="Israelites worship an idolatrous image at the temple in Jerusalem."><p>The people worship an idol at Jehovah’s temple. That made Jehovah very sad.</p></div>
<div class="material-block"><ul>
<li>Jehovah’s people became steeped in idolatry <strong>(Eze 5:11)</strong></li>
<li>Their idolatry made Jehovah feel “brokenhearted” <strong>(Eze 6:9; w04 5/15 6 ¶2-3)</strong></li>
<li>Christians must “flee from idolatry” <strong>(1Co 10:14; rr 54 ¶9)</strong></li>
</ul></div>
<div class="material-block">Jehovah said they “defiled” his sanctuary “with all your disgusting idols.” The apostle Paul wrote: “My beloved ones, flee from idolatry.” An idol can be anything that takes first place in our life instead of Jehovah.</div>`},
  {section:"Treasures From God’s Word",title:"Spiritual Gems",minutes:10,kind:"questions",
    listen:"Ezekiel shaved off his hair and weighed it on scales. What was that a picture of?",
    buddy:"Jehovah told Ezekiel to shave his head and beard, weigh the hair on scales, and divide it into three parts. It was like acting out a picture of what would happen to Jerusalem. The scales showed that Jehovah would do it carefully, not by accident.",
    questions:["Eze 5:1, 2—What was the significance of Ezekiel’s actions?","What spiritual gems from this week’s Bible reading would you like to share?"],
    html:`<div class="material-block review-question"><p><strong>Eze 5:1, 2</strong> — What was the significance of Ezekiel’s actions? <strong>(rr 63 ¶6)</strong></p></div>
<div class="material-block">Jehovah said: “Shave your head and your beard, and then take scales to weigh and divide the hair into portions.” Ezekiel acted out what would happen to Jerusalem. The scales showed that Jehovah’s judgment would be carried out carefully and thoroughly, not carelessly.</div>
<div class="material-block"><p class="review-question">What spiritual gems from this week’s Bible reading would you like to share?</p></div>`},
  {section:"Treasures From God’s Word",title:"Bible Reading",minutes:4,kind:"answer",
    listen:"Follow Ezekiel 6:1-10. Who would remember Jehovah?",
    buddy:"This reading is Ezekiel 6:1-10. Jehovah told Ezekiel to speak to the mountains of Israel, where people worshipped idols. Their idol altars would be broken. But some people would remember Jehovah and be sorry.",
    html:`<div class="material-block"><strong>Ezekiel 6:1-10</strong> <em>(th study 5)</em></div>
<div class="material-block">Jehovah said: “Son of man, turn your face toward the mountains of Israel and prophesy against them.” The altars for idols would be broken down. But some people would escape. They would remember Jehovah and realize that he was brokenhearted. “They will have to know that I am Jehovah.”</div>
<div class="material-block">The reader works on <em>Accurate Reading</em>: read aloud exactly what is on the page.</div>`},
  {section:"Apply Yourself to the Field Ministry",title:"Starting a Conversation",minutes:3,kind:"answer",
    listen:"Public witnessing. The person wants to argue. What does the publisher do?",
    buddy:"The person wants to argue. The publisher stays mild and calm. She does not try to win, and she knows when it is time to leave.",
    html:`<div class="material-block"><strong>PUBLIC WITNESSING.</strong> The person wants to argue. <em>(lmd lesson 4 point 5)</em></div>
<div class="material-block">Remain mild. Do not insist on making a point. We do not want to argue. Show humility by staying calm and knowing when to leave. A mild answer may leave the door open for a good talk later.</div>`},
  {section:"Apply Yourself to the Field Ministry",title:"Following Up",minutes:4,kind:"answer",
    listen:"House to house. The publisher goes back to visit. What does she bring?",
    buddy:"The publisher goes back to someone she talked to before. She brings a magazine about the same topic they talked about last time. She thinks about what that person needs.",
    html:`<div class="material-block"><strong>HOUSE TO HOUSE.</strong> Feature a magazine on the topic of your previous conversation. <em>(lmd lesson 9 point 4)</em></div>
<div class="material-block">Think about the interested person. Ask yourself: ‘Why does he need to hear the truth? How would studying the Bible make his daily life and his future better?’</div>`},
  {section:"Apply Yourself to the Field Ministry",title:"What Would You Say?",minutes:5,kind:"answer",
    listen:"Look at the picture of the house. What could you say to start a conversation?",
    buddy:"Look at the house with the beautiful garden! What we see at a home can help us know what to talk about. Then we can share a Bible truth.",
    html:`<div class="source-pic"><img src="weeks/2026-12-14/midweek/mwb-garden.jpg" alt="A house with a beautifully manicured garden."><p>A house with a beautiful garden. What could you say to the person who lives here?</p></div>
<div class="material-block"><strong>Discussion. HOUSE TO HOUSE.</strong> Briefly review lmd lesson 1 point 4b. <em>(5 min.)</em></div>
<div class="material-block">Ask yourself: ‘What do the person’s clothing, appearance, or home tell me? Is this a good time to talk to the person?’</div>
<div class="material-block"><ul><li class="review-question">Based on what you observe, what could you say to start a conversation?</li><li class="review-question">Which Bible truth might you share?</li></ul></div>`},
  {section:"Living as Christians",title:"Song 153 — Give Me Courage",minutes:0,kind:"song",song:153,
    listen:"Follow the words. This song asks Jehovah for courage.",
    buddy:"“Jehovah, give me courage!” The song says there are more with us than against us. Jehovah is always near.",
    html:`<div class="material-block"><strong>Song 153</strong> — Give Me Courage</div>`},
  {section:"Living as Christians",title:"Why Refrain From Nationalistic Ceremonies?",minutes:15,kind:"normal",
    listen:"Watch the video. Why don’t we join in ceremonies that are like worship?",
    buddy:"Some ceremonies are a kind of worship for something other than Jehovah. So we don’t join in. Jesus said we must worship Jehovah alone.",
    html:`<div class="source-pic"><img src="weeks/2026-12-14/midweek/mwb-neutral.jpg" alt="A scene from the video “Maintain Neutrality at Public Events.” The young sister stands respectfully in a classroom while other classmates salute the flag."><p>The girl in the green shirt stands quietly and respectfully. She does not join in, because she worships only Jehovah.</p></div>
<div class="material-block"><strong>Discussion</strong> <em>(15 min.)</em> — Play the VIDEO <em>Maintain Neutrality at Public Events.</em></div>
<div class="material-block">Christians must refrain from idolatry in all its forms. We do not take part in nationalistic ceremonies, since that would be sharing in the worship of something or someone other than Jehovah God. Jesus said: “It is Jehovah your God you must worship, and it is to him alone you must render sacred service.” <strong>(Mt 4:10)</strong></div>
<div class="review-list">
<div class="review-question"><strong>What good examples can we imitate?</strong></div>
<div class="review-question"><strong>How can families prepare so that they are not caught off guard?</strong></div>
<div class="review-question"><strong>What helpful information have you found from the organization on this subject?</strong></div>
</div>`},
  {section:"Congregation Bible Study",title:"Samuel — A Boy Who Spoke Up for Jehovah",minutes:30,kind:"cbs",
    listen:"Listen for who called Samuel in the night, and what Samuel bravely did in the morning.",
    buddy:"Jehovah called young Samuel in the night! Samuel listened. In the morning he was afraid, but he bravely told Eli everything Jehovah said. And Jehovah was with Samuel.",
    html:`<div class="cbs-reference"><strong>Walk Courageously With God, chapter 21</strong><br>Read: 1 Samuel 1:9-11, 24-28; 2:12-36; 3:1-21; 25:1; Hebrews 11:32</div>
<div class="source-pic"><img src="weeks/2026-12-14/midweek/wcg-samuel-eli.jpg" alt="Young Samuel standing near the doors to the tabernacle courtyard, speaking with High Priest Eli."><p>Though just a boy, Samuel told High Priest Eli Jehovah’s message.</p></div>
<div class="story-text">
<p>Hannah prayed to Jehovah for a son, and she promised to give him to Jehovah. Jehovah answered her prayer! When her boy Samuel was little, perhaps three years old, Hannah brought him to serve at Jehovah’s tabernacle in Shiloh. Every year she visited him and brought him a new garment to wear.</p>
<p>Samuel grew up at the tabernacle with the old high priest, Eli. Eli’s two sons, Hophni and Phinehas, were priests, but they were wicked men. They bullied people and grabbed the best parts of the sacrifices. Eli only scolded them weakly, and they ignored him. But Samuel grew up in favor with God and men.</p>
<p>One night, Samuel heard a voice calling him. He ran to Eli and said, “Here I am, for you called me.” But Eli had not called him. This happened three times! Then Eli understood. He told Samuel to say: “Speak, Jehovah, for your servant is listening.”</p>
<p>Jehovah called again, “Samuel, Samuel!” Samuel answered, “Speak, for your servant is listening.” Jehovah said he would punish Eli’s house, because Eli had not corrected his sons.</p>
<p>In the morning, Samuel opened the doors of the tabernacle courtyard. He was afraid to tell Eli. But Eli asked, “Please, do not hide it from me.” So Samuel bravely told him everything. Jehovah was with Samuel, and all of Samuel’s words came true. Samuel served as Jehovah’s prophet and judge for many years.</p>
</div>
<div class="review-question"><strong>For discussion:</strong> In what ways did Samuel show courage?</div>`},
  {section:"Congregation Bible Study",title:"Dig Deeper",minutes:0,kind:"cbs",
    listen:"Pick one Dig Deeper question and try to answer it.",
    buddy:"Shiloh was in the hills, about 30 kilometers (20 miles) north of Jerusalem. Samuel had jobs at the tabernacle. He opened the doors of the courtyard in the morning, and he helped old Eli.",
    html:`<div class="review-list">
<div class="review-question"><strong>1. Describe Shiloh, the site of Jehovah’s tabernacle. (w92 11/1 8-9)</strong></div>
<div class="source-pic"><img src="weeks/2026-12-14/midweek/wcg-shiloh.jpg" alt="Picture A: Site of ancient Shiloh, hills with terraces."><p>Picture A: Site of ancient Shiloh, in the hills of Ephraim. <em>(Todd Bolen/BiblePlaces.com)</em></p></div>
<div class="review-question"><strong>2. What was life like for Samuel at the tabernacle? (ia 60-62 ¶9-13)</strong></div>
<div class="source-pic"><img src="weeks/2026-12-14/midweek/wcg-doors.jpg" alt="Picture B: Young Samuel opening the doors to the tabernacle courtyard."><p>Picture B: Samuel opens the doors to the tabernacle courtyard in the morning.</p></div>
<div class="review-question"><strong>3. In what sense had young Samuel “not yet come to know Jehovah”? (1 Sam. 3:7; w02 12/15 8 ¶5-6)</strong></div>
<div class="review-question"><strong>4. How was the prophecy regarding Eli’s family fulfilled? (it “Eli, I” ¶5-7)</strong></div>
</div>`},
  {section:"Congregation Bible Study",title:"Reflect on the Lessons",minutes:0,kind:"cbs",
    listen:"Samuel was eager to obey, polite, and dependable. How can you be like him?",
    buddy:"When Samuel heard his name, he ran right away. He spoke politely to Eli. And in the morning he did his job and opened the doors. You can be like Samuel too!",
    html:`<div class="review-list">
<div class="review-question"><strong>What can a young person learn from Samuel about the importance of being . . .</strong>
<ul><li>eager to obey? <strong>(1 Sam. 3:5)</strong></li><li>polite and respectful? <strong>(1 Sam. 3:6-10)</strong></li><li>dependable? <strong>(1 Sam. 3:15)</strong></li></ul></div>
<div class="source-pic"><img src="weeks/2026-12-14/midweek/wcg-dependable.jpg" alt="Picture C: A teenage brother taking inventory of cleaning supplies at the Kingdom Hall. In the lobby, a brother restocks literature and a sister vacuums the floor."><p>Picture C: A young brother is dependable. He checks the cleaning supplies at the Kingdom Hall.</p></div>
<div class="review-question"><strong>When might a young person need to speak up, and how can the example of Samuel help him?</strong></div>
<div class="review-question"><strong>In what other ways might you imitate the courage of Samuel?</strong></div>
</div>`},
  {section:"Congregation Bible Study",title:"Meditate on the Bigger Picture",minutes:0,kind:"cbs",
    listen:"What does the story of Samuel teach you about Jehovah?",
    buddy:"Jehovah talked to a young boy! Jehovah was with Samuel and helped him be brave. Jehovah notices young people who love him.",
    html:`<div class="review-list">
<div class="review-question"><strong>What does this account teach me about Jehovah?</strong></div>
<div class="review-question"><strong>How does the account tie in with Jehovah’s purposes?</strong></div>
<div class="review-question"><strong>What would I like to ask Samuel in the resurrection?</strong></div>
</div>`},
  {section:"Closing",title:"Concluding Comments",minutes:3,kind:"normal",song:133,
    listen:"Listen for the concluding comments, then sing song 133.",
    buddy:"You did it. Song 133 — Worship Jehovah During Youth. Young ones can bring joy to Jehovah’s heart, like Samuel!",
    html:`<div class="material-block"><strong>Concluding Comments</strong> <em>(3 min.)</em></div>
<div class="material-block"><strong>Song 133 and Prayer</strong> — Worship Jehovah During Youth</div>`}
];

/* WEEK PACK — listening checks, one per meetingParts index */
const PART_CHECKS = [
  {q:"What is the opening song tonight?", opts:["Song 49 — Making Jehovah’s Heart Glad","Song 7","Song 1"], a:0, hint:"Look at the song button."},
  {q:"When the people worshipped idols, Jehovah felt…", opts:["Brokenhearted","Happy","Hungry"], a:0, hint:"Treasures, Ezekiel 6:9."},
  {q:"Ezekiel weighed his shaved-off hair on…", opts:["Scales","A pillow","A swing"], a:0, hint:"Spiritual Gems, Ezekiel 5:1."},
  {q:"Jehovah told Ezekiel to turn his face toward the…", opts:["Mountains of Israel","Ocean","Moon"], a:0, hint:"Ezekiel 6:2."},
  {q:"When a person wants to argue, the publisher…", opts:["Stays mild and calm","Argues louder","Yells"], a:0, hint:"Starting a Conversation."},
  {q:"On the return visit, the publisher brings…", opts:["A magazine on the same topic","A balloon","A puppy"], a:0, hint:"Following Up."},
  {q:"The house in the picture has a…", opts:["Beautiful garden","Swimming pool slide","Castle tower"], a:0, hint:"What Would You Say?"},
  {q:"Song 153 is…", opts:["Give Me Courage","A song about fishing","A birthday song"], a:0, hint:"Look at the song button."},
  {q:"Jesus said we must worship…", opts:["Jehovah alone","A flag","Anything we like"], a:0, hint:"Matthew 4:10."},
  {q:"Who called Samuel in the night?", opts:["Jehovah","Hannah","A sheep"], a:0, hint:"1 Samuel 3:4."},
  {q:"In picture B, Samuel is…", opts:["Opening the doors","Riding a camel","Fishing"], a:0, hint:"1 Samuel 3:15."},
  {q:"When Samuel heard his name, he…", opts:["Ran to Eli right away","Stayed in bed","Hid"], a:0, hint:"Eager to obey, 1 Samuel 3:5."},
  {q:"What does Samuel’s story teach us about Jehovah?", opts:["He talks to and helps young ones","He only listens to grown-ups","He never helps"], a:0, hint:"1 Samuel 3:19."},
  {q:"The closing song is…", opts:["Song 133 — Worship Jehovah During Youth","Song 49","Song 10"], a:0, hint:"Stay for the last song."}
];

/* WEEK PACK — portraits for this week's games (new pictures made for this week, kept in this week's folder) */
const WHO_PORTRAITS = {
  samuel:"weeks/2026-12-14/midweek/who-samuel.jpg",
  eli:"weeks/2026-12-14/midweek/who-eli.jpg",
  hannah:"weeks/2026-12-14/midweek/who-hannah.jpg"
};
const WISE_PORTRAITS = {
  wise:"weeks/2026-12-14/midweek/wise-jehovah-first.jpg",
  unwise:"weeks/2026-12-14/midweek/unwise-idol.jpg"
};
/* WEEK PACK — little games, one per meetingParts index, different from the check */
const PART_GAMES = [
  null,
  {kind:"wise", title:"Jehovah first?",
    prompts:[
      {q:"I pray to Jehovah and worship only him.", a:"wise"},
      {q:"I bow down to a statue.", a:"unwise"},
      {q:"My toys matter more to me than Jehovah.", a:"unwise"},
      {q:"I keep Jehovah first in my life.", a:"wise"},
      {q:"I want to make Jehovah’s heart glad.", a:"wise"},
      {q:"I say idols are no big deal.", a:"unwise"}
    ]
  },
  {kind:"quiz", title:"Ezekiel’s haircut", done:"Ezekiel acted out a picture, and Jehovah always does things carefully!",
    qs:[
      {q:"Jehovah told Ezekiel to shave his…", opts:[{t:"Head and beard",a:true},{t:"Dog",a:false}]},
      {q:"Then Ezekiel weighed the hair on…", opts:[{t:"Scales",a:true},{t:"A trampoline",a:false}]},
      {q:"He divided the hair into…", opts:[{t:"Three parts",a:true},{t:"Ten parts",a:false}]},
      {q:"The scales showed that Jehovah would act…", opts:[{t:"Carefully, not by accident",a:true},{t:"Without thinking",a:false}]}
    ]
  },
  {kind:"order", title:"Ezekiel and the mountains",
    feed:"Ezekiel 6:1-10",
    done:"Some people remembered Jehovah. They knew that he is Jehovah!",
    steps:[
      "Jehovah’s word comes to Ezekiel.",
      "Ezekiel turns his face toward the mountains of Israel.",
      "Jehovah says the idol altars will be broken down.",
      "Some people escape and remember Jehovah.",
      "They know that Jehovah was brokenhearted."
    ]
  },
  {kind:"trace", title:"Trace while you listen", stars:0,
    designs:[{name:"Coil",color:"#6f4b96",ghost:"#ddd0ee",d:"M 18.0 18.0 L 262.0 18.0 Q 282.0 18.0 282.0 38.0 L 282.0 380.0 Q 282.0 400.0 262.0 400.0 L 90.0 400.0 Q 70.0 400.0 70.0 380.0 L 70.0 90.0 Q 70.0 70.0 90.0 70.0 L 210.0 70.0 Q 230.0 70.0 230.0 90.0 L 230.0 328.0 Q 230.0 348.0 210.0 348.0 L 142.0 348.0 Q 122.0 348.0 122.0 328.0 L 122.0 142.0 Q 122.0 122.0 142.0 122.0 L 158.0 122.0 Q 178.0 122.0 178.0 142.0 L 178.0 296.0"},{name:"Snake",color:"#2a8aa0",ghost:"#c5e6ec",d:"M 18.0 18.0 L 18.0 378.0 Q 18.0 400.0 40.0 400.0 L 48.0 400.0 Q 70.0 400.0 70.0 378.0 L 70.0 40.0 Q 70.0 18.0 92.0 18.0 L 100.0 18.0 Q 122.0 18.0 122.0 40.0 L 122.0 378.0 Q 122.0 400.0 144.0 400.0 L 152.0 400.0 Q 174.0 400.0 174.0 378.0 L 174.0 40.0 Q 174.0 18.0 196.0 18.0 L 204.0 18.0 Q 226.0 18.0 226.0 40.0 L 226.0 378.0 Q 226.0 400.0 248.0 400.0 L 256.0 400.0 Q 278.0 400.0 278.0 378.0 L 278.0 18.0"},{name:"Waves",color:"#c45b8c",ghost:"#f3c4d8",d:"M 18.0 18.0 L 260.0 18.0 Q 282.0 18.0 282.0 40.0 L 282.0 50.0 Q 282.0 72.0 260.0 72.0 L 40.0 72.0 Q 18.0 72.0 18.0 94.0 L 18.0 104.0 Q 18.0 126.0 40.0 126.0 L 260.0 126.0 Q 282.0 126.0 282.0 148.0 L 282.0 158.0 Q 282.0 180.0 260.0 180.0 L 40.0 180.0 Q 18.0 180.0 18.0 202.0 L 18.0 212.0 Q 18.0 234.0 40.0 234.0 L 260.0 234.0 Q 282.0 234.0 282.0 256.0 L 282.0 266.0 Q 282.0 288.0 260.0 288.0 L 40.0 288.0 Q 18.0 288.0 18.0 310.0 L 18.0 320.0 Q 18.0 342.0 40.0 342.0 L 260.0 342.0 Q 282.0 342.0 282.0 364.0 L 282.0 374.0 Q 282.0 396.0 260.0 396.0 L 18.0 396.0"},{name:"Spiral",color:"#d45b7a",ghost:"#f4c9d4",d:"M 150.0 22.0 L 161.8 23.5 L 173.3 26.4 L 184.5 30.8 L 195.4 36.7 L 205.7 43.8 L 215.5 52.3 L 224.6 61.9 L 233.1 72.7 L 240.8 84.5 L 247.6 97.2 L 253.6 110.8 L 258.7 125.0 L 262.8 139.8 L 266.0 155.0 L 268.2 170.6 L 269.5 186.3 L 269.7 202.1 L 269.0 217.9 L 267.4 233.4 L 264.8 248.7 L 261.3 263.5 L 256.9 277.7 L 251.8 291.3 L 245.9 304.1 L 239.2 316.1 L 232.0 327.1 L 224.2 337.1 L 215.8 345.9 L 207.1 353.6 L 198.0 360.1 L 188.6 365.3 L 179.0 369.2 L 169.4 371.8 L 159.7 373.1 L 150.0 373.0 L 140.5 371.6 L 131.1 369.0 L 122.1 365.1 L 113.4 359.9 L 105.1 353.6 L 97.3 346.2 L 90.0 337.8 L 83.4 328.4 L 77.3 318.2 L 71.9 307.2 L 67.3 295.5 L 63.3 283.2 L 60.1 270.4 L 57.7 257.3 L 56.1 243.9 L 55.3 230.3 L 55.2 216.8 L 56.0 203.3 L 57.4 189.9 L 59.6 176.9 L 62.5 164.3 L 66.1 152.1 L 70.2 140.5 L 75.0 129.6 L 80.3 119.5 L 86.1 110.2 L 92.3 101.8 L 98.9 94.3 L 105.7 87.9 L 112.9 82.4 L 120.2 78.1 L 127.6 74.9 L 135.1 72.8 L 142.6 71.8 L 150.0 72.0 L 157.3 73.3 L 164.4 75.6 L 171.2 79.0 L 177.8 83.5 L 184.0 88.9 L 189.9 95.2 L 195.3 102.4 L 200.2 110.4 L 204.6 119.1 L 208.5 128.4 L 211.9 138.3 L 214.7 148.7 L 216.9 159.4 L 218.5 170.4 L 219.5 181.7 L 219.9 193.0 L 219.8 204.4 L 219.1 215.6 L 217.8 226.7 L 216.0 237.5 L 213.7 248.0 L 211.0 258.1 L 207.7 267.6 L 204.1 276.6 L 200.1 284.9 L 195.8 292.5 L 191.3 299.4 L 186.4 305.5 L 181.4 310.7 L 176.3 315.0 L 171.0 318.5 L 165.7 321.0 L 160.4 322.6 L 155.2 323.3 L 150.0 323.0 L 145.0 321.8 L 140.1 319.8 L 135.4 316.9 L 131.0 313.1 L 126.8 308.6 L 123.0 303.3 L 119.4 297.4 L 116.3 290.8 L 113.4 283.6 L 111.0 276.0 L 109.0 267.9 L 107.4 259.5 L 106.1 250.8 L 105.3 241.8 L 104.9 232.8 L 104.8 223.6 L 105.2 214.5 L 105.9 205.5 L 107.0 196.7 L 108.4 188.0 L 110.1 179.7 L 112.0 171.8 L 114.3 164.2 L 116.7 157.2 L 119.4 150.7 L 122.2 144.7 L 125.2 139.4 L 128.3 134.8 L 131.4 130.8 L 134.6 127.5 L 137.8 124.9 L 140.9 123.1 L 144.0 122.0 L 147.1 121.6 L 150.0 122.0"}]
  },
  {kind:"quiz", title:"Going back to visit", done:"We go back with something that helps the person. That’s caring!",
    qs:[
      {q:"On a return visit, the publisher brings…", opts:[{t:"A magazine about what they talked about",a:true},{t:"A big pizza",a:false}]},
      {q:"She thinks about…", opts:[{t:"What the person needs",a:true},{t:"Only herself",a:false}]},
      {q:"Studying the Bible can make the person’s life…", opts:[{t:"Better",a:true},{t:"Worse",a:false}]}
    ]
  },
  {kind:"quiz", title:"Look, then talk", done:"Look, think, then share a Bible truth!",
    qs:[
      {q:"Before we talk, we can look at the person’s…", opts:[{t:"Home",a:true},{t:"Lunch box",a:false}]},
      {q:"This house has a beautiful…", opts:[{t:"Garden",a:true},{t:"Roller coaster",a:false}]},
      {q:"We can ask ourselves: Is this a good time to…", opts:[{t:"Talk to the person",a:true},{t:"Take a nap",a:false}]},
      {q:"Then we can share…", opts:[{t:"A Bible truth",a:true},{t:"A secret",a:false}]}
    ]
  },
  null,
  {kind:"trace", title:"Trace while you listen", stars:0,
    designs:[{name:"Coil",color:"#6f4b96",ghost:"#ddd0ee",d:"M 18.0 18.0 L 262.0 18.0 Q 282.0 18.0 282.0 38.0 L 282.0 380.0 Q 282.0 400.0 262.0 400.0 L 90.0 400.0 Q 70.0 400.0 70.0 380.0 L 70.0 90.0 Q 70.0 70.0 90.0 70.0 L 210.0 70.0 Q 230.0 70.0 230.0 90.0 L 230.0 328.0 Q 230.0 348.0 210.0 348.0 L 142.0 348.0 Q 122.0 348.0 122.0 328.0 L 122.0 142.0 Q 122.0 122.0 142.0 122.0 L 158.0 122.0 Q 178.0 122.0 178.0 142.0 L 178.0 296.0"},{name:"Snake",color:"#2a8aa0",ghost:"#c5e6ec",d:"M 18.0 18.0 L 18.0 378.0 Q 18.0 400.0 40.0 400.0 L 48.0 400.0 Q 70.0 400.0 70.0 378.0 L 70.0 40.0 Q 70.0 18.0 92.0 18.0 L 100.0 18.0 Q 122.0 18.0 122.0 40.0 L 122.0 378.0 Q 122.0 400.0 144.0 400.0 L 152.0 400.0 Q 174.0 400.0 174.0 378.0 L 174.0 40.0 Q 174.0 18.0 196.0 18.0 L 204.0 18.0 Q 226.0 18.0 226.0 40.0 L 226.0 378.0 Q 226.0 400.0 248.0 400.0 L 256.0 400.0 Q 278.0 400.0 278.0 378.0 L 278.0 18.0"},{name:"Waves",color:"#c45b8c",ghost:"#f3c4d8",d:"M 18.0 18.0 L 260.0 18.0 Q 282.0 18.0 282.0 40.0 L 282.0 50.0 Q 282.0 72.0 260.0 72.0 L 40.0 72.0 Q 18.0 72.0 18.0 94.0 L 18.0 104.0 Q 18.0 126.0 40.0 126.0 L 260.0 126.0 Q 282.0 126.0 282.0 148.0 L 282.0 158.0 Q 282.0 180.0 260.0 180.0 L 40.0 180.0 Q 18.0 180.0 18.0 202.0 L 18.0 212.0 Q 18.0 234.0 40.0 234.0 L 260.0 234.0 Q 282.0 234.0 282.0 256.0 L 282.0 266.0 Q 282.0 288.0 260.0 288.0 L 40.0 288.0 Q 18.0 288.0 18.0 310.0 L 18.0 320.0 Q 18.0 342.0 40.0 342.0 L 260.0 342.0 Q 282.0 342.0 282.0 364.0 L 282.0 374.0 Q 282.0 396.0 260.0 396.0 L 18.0 396.0"},{name:"Spiral",color:"#d45b7a",ghost:"#f4c9d4",d:"M 150.0 22.0 L 161.8 23.5 L 173.3 26.4 L 184.5 30.8 L 195.4 36.7 L 205.7 43.8 L 215.5 52.3 L 224.6 61.9 L 233.1 72.7 L 240.8 84.5 L 247.6 97.2 L 253.6 110.8 L 258.7 125.0 L 262.8 139.8 L 266.0 155.0 L 268.2 170.6 L 269.5 186.3 L 269.7 202.1 L 269.0 217.9 L 267.4 233.4 L 264.8 248.7 L 261.3 263.5 L 256.9 277.7 L 251.8 291.3 L 245.9 304.1 L 239.2 316.1 L 232.0 327.1 L 224.2 337.1 L 215.8 345.9 L 207.1 353.6 L 198.0 360.1 L 188.6 365.3 L 179.0 369.2 L 169.4 371.8 L 159.7 373.1 L 150.0 373.0 L 140.5 371.6 L 131.1 369.0 L 122.1 365.1 L 113.4 359.9 L 105.1 353.6 L 97.3 346.2 L 90.0 337.8 L 83.4 328.4 L 77.3 318.2 L 71.9 307.2 L 67.3 295.5 L 63.3 283.2 L 60.1 270.4 L 57.7 257.3 L 56.1 243.9 L 55.3 230.3 L 55.2 216.8 L 56.0 203.3 L 57.4 189.9 L 59.6 176.9 L 62.5 164.3 L 66.1 152.1 L 70.2 140.5 L 75.0 129.6 L 80.3 119.5 L 86.1 110.2 L 92.3 101.8 L 98.9 94.3 L 105.7 87.9 L 112.9 82.4 L 120.2 78.1 L 127.6 74.9 L 135.1 72.8 L 142.6 71.8 L 150.0 72.0 L 157.3 73.3 L 164.4 75.6 L 171.2 79.0 L 177.8 83.5 L 184.0 88.9 L 189.9 95.2 L 195.3 102.4 L 200.2 110.4 L 204.6 119.1 L 208.5 128.4 L 211.9 138.3 L 214.7 148.7 L 216.9 159.4 L 218.5 170.4 L 219.5 181.7 L 219.9 193.0 L 219.8 204.4 L 219.1 215.6 L 217.8 226.7 L 216.0 237.5 L 213.7 248.0 L 211.0 258.1 L 207.7 267.6 L 204.1 276.6 L 200.1 284.9 L 195.8 292.5 L 191.3 299.4 L 186.4 305.5 L 181.4 310.7 L 176.3 315.0 L 171.0 318.5 L 165.7 321.0 L 160.4 322.6 L 155.2 323.3 L 150.0 323.0 L 145.0 321.8 L 140.1 319.8 L 135.4 316.9 L 131.0 313.1 L 126.8 308.6 L 123.0 303.3 L 119.4 297.4 L 116.3 290.8 L 113.4 283.6 L 111.0 276.0 L 109.0 267.9 L 107.4 259.5 L 106.1 250.8 L 105.3 241.8 L 104.9 232.8 L 104.8 223.6 L 105.2 214.5 L 105.9 205.5 L 107.0 196.7 L 108.4 188.0 L 110.1 179.7 L 112.0 171.8 L 114.3 164.2 L 116.7 157.2 L 119.4 150.7 L 122.2 144.7 L 125.2 139.4 L 128.3 134.8 L 131.4 130.8 L 134.6 127.5 L 137.8 124.9 L 140.9 123.1 L 144.0 122.0 L 147.1 121.6 L 150.0 122.0"}]
  },
  {kind:"who", title:"Who is talking?",
    people:[
      {id:"samuel", name:"Samuel"},
      {id:"eli", name:"Eli"},
      {id:"hannah", name:"Hannah"}
    ],
    prompts:[
      {q:"It was for this boy that I prayed, and Jehovah granted my petition.", a:"hannah"},
      {q:"Here I am, for you called me.", a:"samuel"},
      {q:"I did not call. Lie down again.", a:"eli"},
      {q:"Speak, for your servant is listening.", a:"samuel"},
      {q:"Please, do not hide it from me.", a:"eli"}
    ]
  },
  {kind:"order", title:"Samuel’s story",
    done:"Samuel listened to Jehovah and bravely spoke up!",
    feed:"Walk Courageously With God · chapter 21",
    steps:[
      "Hannah prays to Jehovah for a son.",
      "Hannah brings little Samuel to the tabernacle in Shiloh.",
      "Every year, Hannah brings Samuel a new coat.",
      "Jehovah calls in the night, “Samuel, Samuel!”",
      "In the morning, Samuel opens the doors.",
      "Samuel bravely tells Eli everything."
    ]
  },
  {kind:"quiz", title:"Be like Samuel", done:"Eager, polite, dependable and brave — just like Samuel!",
    qs:[
      {q:"When Samuel heard his name, he…", opts:[{t:"Ran to Eli right away",a:true},{t:"Stayed in bed",a:false}]},
      {q:"Samuel talked to old Eli…", opts:[{t:"Politely and respectfully",a:true},{t:"Rudely",a:false}]},
      {q:"In the morning, Samuel did his job. He…", opts:[{t:"Opened the doors",a:true},{t:"Went back to sleep",a:false}]},
      {q:"Samuel was afraid, but he…", opts:[{t:"Told Eli everything",a:true},{t:"Hid the message",a:false}]}
    ]
  },
  {kind:"search", title:"Word hunt while you listen",
    feed:"Slide across letters. Words from tonight’s meeting.",
    done:"You found them all. Speak, Jehovah, for your servant is listening!",
    words:["SAMUEL", "HANNAH", "ELI", "SHILOH", "LAMP", "COAT", "DOORS", "LISTEN", "SPEAK", "COURAGE", "EZEKIEL", "IDOLS", "HEART", "SCALES", "JEHOVAH", "OBEY"],
    grid:[
      ["I", "D", "O", "L", "S", "T", "C", "S", "W", "P", "J", "L"],
      ["I", "D", "W", "F", "R", "H", "O", "D", "H", "S", "E", "E"],
      ["N", "H", "R", "A", "A", "P", "U", "N", "F", "A", "H", "Z"],
      ["H", "H", "E", "N", "K", "L", "R", "P", "T", "M", "O", "E"],
      ["U", "H", "N", "N", "L", "A", "A", "C", "G", "U", "V", "K"],
      ["P", "A", "I", "S", "I", "M", "G", "O", "L", "E", "A", "I"],
      ["H", "R", "U", "C", "S", "P", "E", "A", "D", "L", "H", "E"],
      ["G", "S", "C", "A", "T", "B", "A", "T", "A", "R", "L", "L"],
      ["N", "U", "P", "L", "E", "K", "D", "O", "O", "R", "S", "G"],
      ["N", "F", "Y", "E", "N", "E", "I", "A", "A", "N", "E", "T"],
      ["B", "U", "N", "S", "A", "L", "S", "H", "I", "L", "O", "H"],
      ["I", "E", "C", "P", "E", "K", "Y", "O", "B", "E", "Y", "K"]
    ]
  },
  null
];

/* WEEK PACK — buddy answers for this week’s material */
const BUDDY_FACTS = [
  {keys:["idol","idols","statue","idolatry"], ans:"Jehovah’s people worshipped idols, even at his temple. That broke Jehovah’s heart. We worship only Jehovah."},
  {keys:["brokenhearted","heart","sad"], ans:"Ezekiel 6:9 says Jehovah was “brokenhearted” when his people turned to idols. Jehovah has feelings!"},
  {keys:["flee","first place"], ans:"Paul wrote: “Flee from idolatry.” An idol can be anything that takes first place instead of Jehovah."},
  {keys:["hair","shave","scales","beard","gems"], ans:"Ezekiel shaved his hair and weighed it on scales. It was a picture of what would happen to Jerusalem. Jehovah does things carefully."},
  {keys:["reading","mountains","altars"], ans:"In Ezekiel 6, Jehovah spoke to the mountains of Israel. The idol altars would be broken, but some people would remember Jehovah."},
  {keys:["argue","mild","calm"], ans:"When someone wants to argue, we stay mild and calm. We know when to leave."},
  {keys:["magazine","return visit","following up"], ans:"On a return visit, the publisher brings a magazine about what they talked about last time."},
  {keys:["garden","house","what would you say"], ans:"Look at the house with the beautiful garden! What we see can help us know what to talk about."},
  {keys:["ceremonies","flag","neutral","neutrality"], ans:"We don’t join in ceremonies that are like worship for something other than Jehovah. Jesus said to worship Jehovah alone."},
  {keys:["samuel","called","night"], ans:"Jehovah called young Samuel in the night. Samuel said: “Speak, for your servant is listening.”"},
  {keys:["hannah","mother","coat"], ans:"Hannah prayed for a son and gave Samuel to Jehovah. Every year she brought him a new little coat."},
  {keys:["eli","priest"], ans:"Eli was the old high priest. Samuel ran to him when he heard his name, and later bravely told him Jehovah’s message."},
  {keys:["shiloh","tabernacle","doors"], ans:"Samuel served at Jehovah’s tabernacle in Shiloh. In the morning, he opened the doors of the courtyard."},
  {keys:["brave","courage","afraid"], ans:"Samuel was afraid to tell Eli the message, but he bravely told him everything. Jehovah was with him!"},
  {keys:["obey","polite","dependable"], ans:"Samuel was eager to obey, polite and respectful, and dependable. You can be like Samuel too!"},
  {keys:["song 49","49","glad"], ans:"Song 49 is Making Jehovah’s Heart Glad. It is the opening song."},
  {keys:["song 153","153","give me courage"], ans:"Song 153 is Give Me Courage. There are more with us than against us!"},
  {keys:["song 133","133","youth"], ans:"Song 133 is the closing song — Worship Jehovah During Youth. Young ones can make Jehovah’s heart glad!"},
  {keys:["bored","tired","long"], ans:"Meetings can feel long. Try this: answer the Check, then play the little game. I’m staying with you."},
  {keys:["who are you","your name","buddy"], ans:"I’m Brutus. I know this week’s meeting."},
  {keys:["hello","hi","hey"], ans:"Hi. Look at the purple Check card if you want a hint."}
];
