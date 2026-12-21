/* MIDWEEK week pack — loaded by index.html before the app engine (see README "Weekly update").
   Week of December 21–27, 2026 · Ezekiel 7–8. Source: Life and Ministry Meeting Workbook,
   November–December 2026 (wol.jw.org / jw.org), and Walk Courageously With God (wcg) intro to section 2, timeline, and chapter 22.
   Image paths are relative to index.html. */

/* Song titles and lead sheets used by this week's parts (pages from songs/, the "Sing Out Joyfully" book).
   Song 154 is one of the new songs, so its lead sheet (jw.org original-song lead sheet) lives in this week's folder. */
const SONG_TITLES = {
  128: "Song 128 — Enduring to the End",
  139: "Song 139 — See Yourself When All Is New",
  154: "Song 154 — Unfailing Love"
};
const SONG_SHEETS = {
  128: ["songs/128-1.png"],
  139: ["songs/139-1.png", "songs/139-2.png"],
  154: ["weeks/2026-12-21/midweek/song-154-1.png", "weeks/2026-12-21/midweek/song-154-2.png"]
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
  id: "2026-12-21",
  heading: "Ezekiel 7–8",
  range: "December 21–27, 2026",
  start: [2026, 11, 22, 19, 0, 0],
  secretKind: "word",
  secretWord: "Bow",
  secretChoices: ["Bow","Crown","Sword","Basket"],
  secretHint: "Listen in the Congregation Bible Study. Jonathan gave his friend David his fighting gear, including this!",
  secretFoundBlurb: "Jonathan gave David his own fighting gear, including his bow. It seems Jonathan was a renowned archer!",
  chestCode: "loyal",
  prizeText: "Congratulations — you had a perfect meeting! Mommy and Daddy will take you to get one thing from Sheetz!"
};

const meetingParts = [
  {section:"Opening",title:"Song 128 and Opening Comments",minutes:1,kind:"normal",song:128,
    listen:"Stand ready for song 128, then listen to the opening comments.",
    buddy:"This meeting is Ezekiel 7 and 8. Listen for how Jehovah is a precise Timekeeper, and for Jonathan, a loyal and brave friend!",
    html:`<div class="material-block"><strong>Song 128 and Prayer</strong> — Enduring to the End</div>
<div class="material-block">Opening Comments <em>(1 min.)</em></div>`},
  {section:"Treasures From God’s Word",title:"Jehovah’s Day Will Come on Time",minutes:10,kind:"answer",
    listen:"Jehovah is a precise Timekeeper. How can we use our time wisely?",
    buddy:"Jehovah always does things right on time. He is a precise Timekeeper! Knowing that Jehovah’s day will come on time moves us to make wise use of our time, like preaching when we are most likely to find people.",
    html:`<div class="material-block"><ul>
<li>Jehovah is a precise Timekeeper <strong>(Eze 7:3; rr 66-68 ¶13-15)</strong></li>
<li>When Jehovah’s set time arrived, the Israelites had not changed their detestable ways, so he acted against them <strong>(Eze 7:4, 10)</strong></li>
<li>Knowing that Jehovah’s day will come on time moves us to make wise use of our time <strong>(rr 70 ¶19)</strong></li>
</ul></div>
<div class="source-pic"><img src="weeks/2026-12-21/midweek/mwb-study-night.jpg" alt="A brother conducts a Bible study with a convenience store worker late at night."><p>A brother studies the Bible with a store worker late at night, when the worker has time to talk.</p></div>
<div class="material-block">We use our time wisely when we preach at the times when we are most likely to find people.</div>
<div class="material-block">Ezekiel told the Jews: “The end is now upon you.” He had no doubt that Jehovah would prove to be an exact timekeeper. <em>(rr 66-68 ¶13-15)</em></div>`},
  {section:"Treasures From God’s Word",title:"Spiritual Gems",minutes:10,kind:"questions",
    listen:"Ezekiel said people would throw their silver into the streets. Why couldn’t silver and gold save them?",
    buddy:"People will realize that neither their silver nor their gold can save them in the day of Jehovah’s fury. So we don’t focus on getting as much money as we can. We live simple, balanced lives and don’t get too attached to things.",
    questions:["Eze 7:19—In what sense will this prophecy be fulfilled, and what is the lesson for us?","What spiritual gems from this week’s Bible reading would you like to share?"],
    html:`<div class="material-block review-question"><p><strong>Eze 7:19</strong> — In what sense will this prophecy be fulfilled, and what is the lesson for us? <strong>(w24.09 11 ¶14)</strong></p></div>
<div class="material-block">Ezekiel wrote: “They will throw their silver into the streets, and their gold will become abhorrent to them. Neither their silver nor their gold will be able to save them in the day of Jehovah’s fury.” People will, in effect, “throw their silver into the streets.” Rather than focus on accumulating as much money as we can, we need to make decisions that help us to live simple yet balanced lives. <em>(w24.09 11 ¶14)</em></div>
<div class="material-block"><p class="review-question">What spiritual gems from this week’s Bible reading would you like to share?</p></div>`},
  {section:"Treasures From God’s Word",title:"Bible Reading",minutes:4,kind:"answer",
    listen:"Follow Ezekiel 8:7-18. What did Jehovah show Ezekiel at the temple?",
    buddy:"This reading is Ezekiel 8:7-18. In a vision, Jehovah showed Ezekiel that some people in Jerusalem were secretly worshipping idols, even at his temple. They thought Jehovah could not see them. But Jehovah sees everything, and we worship only him.",
    html:`<div class="material-block"><strong>Ezekiel 8:7-18</strong> <em>(th study 2)</em></div>
<div class="material-block">In a vision, Jehovah brought Ezekiel to Jerusalem. Ezekiel saw a hole in the wall, bored through it, and saw carved images and idols. Elders were offering incense in the darkness, saying, “Jehovah is not seeing us.” Other people were bowing down to the sun instead of to Jehovah. Jehovah sees everything his people do.</div>
<div class="material-block">The reader works on <em>Study 2</em> from the <em>Apply Yourself to Reading and Teaching</em> brochure.</div>`},
  {section:"Apply Yourself to the Field Ministry",title:"Starting a Conversation",minutes:3,kind:"answer",
    listen:"House to house. How can being observant help us start a conversation?",
    buddy:"Before we start talking, we can be observant. We look and think: What is the person doing? What might they be thinking about? Is this a good time to talk?",
    html:`<div class="material-block"><strong>HOUSE TO HOUSE.</strong> <em>(lmd lesson 1 point 4)</em></div>
<div class="material-block">Be observant. Ask yourself: ‘What is the person currently doing? What might he be thinking about? What do the person’s clothing, appearance, or home tell me about his beliefs or culture? Is this a good time to talk to the person?’</div>`},
  {section:"Apply Yourself to the Field Ministry",title:"Following Up",minutes:4,kind:"answer",
    listen:"House to house. The publisher talks to a family member of someone who showed interest. How does she listen?",
    buddy:"The publisher talks to a family member of the person who showed interest. She listens carefully and lets the person express himself. She does not interrupt or quickly dismiss his feelings.",
    html:`<div class="material-block"><strong>HOUSE TO HOUSE.</strong> Talk to a family member other than the one who originally showed interest. <em>(lmd lesson 9 point 3)</em></div>
<div class="material-block">Listen carefully. Allow the person to express himself. Do not interrupt him or quickly dismiss his feelings, concerns, or objections. By paying attention, you show him that you care about what he thinks.</div>`},
  {section:"Apply Yourself to the Field Ministry",title:"Making Disciples",minutes:5,kind:"answer",
    listen:"A Bible student gets ready to witness to a relative. How does the teacher help?",
    buddy:"The teacher helps the student get ready to witness to a relative. The teacher helps the student set goals, plan small steps, gives commendation, and helps with anything that gets in the way.",
    html:`<div class="material-block"><strong>Help your student prepare to witness to a relative.</strong> <em>(lmd lesson 12 point 3)</em></div>
<div class="material-block">Help your student set and reach goals. Help your student identify specific steps to reach both short-term and long-term goals. Commend your student regularly for his progress. Identify obstacles to progress, and help your student overcome those obstacles.</div>`},
  {section:"Living as Christians",title:"Song 139 — See Yourself When All Is New",minutes:0,kind:"song",song:139,
    listen:"Follow the words. This song helps us picture ourselves in the new world.",
    buddy:"“Just see yourself, just see me too; just see us all in a world that is new.” We can picture living in peace in Jehovah’s new world!",
    html:`<div class="material-block"><strong>Song 139</strong> — See Yourself When All Is New</div>`},
  {section:"Living as Christians",title:"Imagine the Outcome",minutes:15,kind:"normal",
    listen:"Before we do something, why is it wise to imagine the outcome?",
    buddy:"Before we do something, it is wise to imagine the outcome. When we are tempted to do something wrong, we can stop and think about the blessings of keeping our integrity and what could happen if we gave in.",
    html:`<div class="material-block"><strong>Discussion</strong> <em>(15 min.)</em></div>
<div class="material-block">Jehovah told unfaithful Israel: “I will bring upon you the results of your own ways, and you will suffer the consequences of your detestable deeds.” <strong>(Eze 7:4)</strong> What lesson can we learn?</div>
<div class="material-block">Before embarking on a course of action, we are wise to imagine the outcome. <strong>(De 32:29)</strong> For example, when tempted to engage in serious wrongdoing, we should stop and think of the blessings that we enjoy from keeping our integrity and the consequences that we would suffer if we were to succumb to the temptation. <strong>(Isa 59:2)</strong></div>
<div class="review-list">
<div class="review-question">Read <strong>Proverbs 27:11</strong> and <strong>Philippians 4:7</strong>. Then: <strong>What blessings do we enjoy from keeping our integrity?</strong></div>
<div class="review-question">Read <strong>Psalm 38:3-8</strong>. Then: <strong>What bad consequences of giving in to sin might we imagine?</strong></div>
</div>
<div class="source-pic"><img src="weeks/2026-12-21/midweek/mwb-crossroads.jpg" alt="A woman hiking on a trail comes to a crossroads with two paths."><p>A hiker comes to a crossroads. Which path will she choose? It is wise to imagine the outcome.</p></div>
<div class="review-list">
<div class="review-question">Play the VIDEO <em>Imagine the Time.</em> Then: <strong>What future blessings do you look forward to receiving in the new world?</strong></div>
</div>`},
  {section:"Congregation Bible Study",title:"Jonathan — His Loyalty Called for Courage",minutes:30,kind:"cbs",
    listen:"Listen for how Jonathan showed courage and loyalty, and for the gift he gave David.",
    buddy:"Jonathan, King Saul’s son, was brave and loyal. He climbed up steep rocks with his armor-bearer to fight the Philistines. He became David’s loyal friend and gave David his bow. Jonathan put his loyalty to Jehovah first!",
    html:`<div class="cbs-reference"><strong>Walk Courageously With God</strong> — intro to section 2, timeline, and chapter 22<br>Read: 1 Samuel 13:2, 19-23; 14:1-15; 16:21; 18:1-9; 19:4-6; 20:1-42; 23:16-18; 28:6-8; 31:1-6; 2 Samuel 1:17-27; 9:1-7</div>
<div class="material-block"><strong>Section 2: From the Days of the Kings to the Rebuilding of Jerusalem.</strong> This section covers a period of some six centuries. We start with Jonathan, the son of King Saul; then we discuss David, the first truly faithful king of Israel. We come down to the time when God’s people returned from exile in Babylon and rebuilt Jerusalem.</div>
<div class="source-pic"><img src="weeks/2026-12-21/midweek/wcg-timeline.jpg" alt="A graphic timeline depicting the lifespans of people featured in Section 2 as well as key Bible events."><p>Section 2 timeline: the people of this section and key events, like the temple being built and Jerusalem being rebuilt.</p></div>
<div class="source-pic"><img src="weeks/2026-12-21/midweek/wcg-jonathan-saul.jpg" alt="King Saul standing threateningly over Jonathan, who is sitting at the dining table and speaking up in David’s defense."><p>Jonathan speaks up for his friend David, even though his father Saul is angry.</p></div>
<div class="story-text">
<p>Two men, both of them armed, climbed swiftly up a steep, rocky incline. They were attacking a whole garrison of Philistine soldiers. In the lead was Jonathan, the son of Israel’s first king, Saul. His brave armor-bearer followed him, spurred on by Jonathan’s words: “Nothing can hinder Jehovah from saving by many or by few.” Jehovah proved Jonathan right — those 2 men struck down about 20 soldiers! That paved the way for an even greater victory for God’s people.</p>
<p>Jonathan was a profoundly loyal man, and loyalty often calls for courage. He was a loyal son to Saul, but in time Saul went bad, turning disobedient to Jehovah. Jonathan needed courage to put his loyalty to Jehovah first.</p>
<p>Decades later, when Jonathan was likely nearing 50 years of age, he befriended young David, who had just killed the Philistine giant Goliath. Jonathan showed not a trace of jealousy. Instead, he gave his own fighting gear to David, including his bow. It seems that Jonathan was a renowned archer. Though Jonathan was some 30 years older than David, they made a vow of friendship that neither man ever broke.</p>
<p>Saul soon grew bitterly jealous of David and wanted to put him to death. Jonathan stood up for his friend. That took great courage. Once, Saul hurled a spear at his own son, Jonathan! Jonathan loyally went to David and told him of Saul’s plans. Later, Jonathan found David in hiding and “helped him find strength in Jehovah.” He told David: “Do not be afraid.” It was the last time they met.</p>
<p>Jonathan died in battle, fighting loyally at his father’s side against the Philistines. David was grief-stricken. He wrote a sad song called “The Bow,” possibly in honor of Jonathan’s gift. After David became king, he searched out Jonathan’s relatives and found his son Mephibosheth. David took him to live nearby in Jerusalem and cared for him from then on.</p>
</div>
<div class="review-question"><strong>For discussion:</strong> In what ways did Jonathan show courage?</div>`},
  {section:"Congregation Bible Study",title:"Dig Deeper",minutes:0,kind:"cbs",
    listen:"Pick one Dig Deeper question and try to answer it.",
    buddy:"A pim was a small weight. It was the price the Philistines charged to sharpen tools. A pim weight stone was dug up in 1907, and it shows the Bible account is true! Jonathan knew the rocky land near Michmash well, and that may have helped him cross the ravine.",
    html:`<div class="review-list">
<div class="review-question"><strong>1. Who were the Philistines? (w95 2/1 31)</strong></div>
<div class="review-question"><strong>2. How does the word “pim” testify to the accuracy of this account? (w05 3/15 29)</strong></div>
<div class="source-pic"><img src="weeks/2026-12-21/midweek/wcg-pim.jpg" alt="Picture A: Someone holding a pim weight stone in the palm of his hand."><p>Picture A: A pim weight stone.</p></div>
<div class="review-question"><strong>3. What might have made it difficult to cross the ravine pass of Michmash? What may have helped Jonathan to do so? (it “Michmash” ¶4)</strong></div>
<div class="source-pic"><img src="weeks/2026-12-21/midweek/wcg-ravine.jpg" alt="Picture B: Possible location of the ravine pass of Michmash, a deep rocky valley."><p>Picture B: Possible location of the ravine pass of Michmash. <em>(Todd Bolen/BiblePlaces.com)</em></p></div>
<div class="review-question"><strong>4. To what extent did David go to keep his promise to care for Jonathan’s family? (it “Mephibosheth” No. 2 ¶1)</strong></div>
</div>`},
  {section:"Congregation Bible Study",title:"Reflect on the Lessons",minutes:0,kind:"cbs",
    listen:"Jonathan put his loyalty to Jehovah ahead of his loyalty to Saul. What does his friendship with David teach you?",
    buddy:"Jonathan put his loyalty to Jehovah ahead of his loyalty to his father. He was a true friend to David: not jealous, humble, and loyal. You can be a loyal friend too!",
    html:`<div class="review-list">
<div class="review-question"><strong>Jonathan put his loyalty to Jehovah ahead of his loyalty to Saul. In what situations might we face a similar conflict of loyalties?</strong></div>
<div class="source-pic"><img src="weeks/2026-12-21/midweek/wcg-loyal-sister.jpg" alt="Picture C: A sister thinking deeply while her husband kneels before a Buddhist altar at their home."><p>Picture C: A sister thinks carefully about staying loyal to Jehovah.</p></div>
<div class="review-question"><strong>What does Jonathan’s relationship with David teach you about . . .</strong>
<ul><li>friendship?</li><li>humility?</li><li>loyalty?</li></ul></div>
<div class="review-question"><strong>In what other ways might you imitate the courage of Jonathan?</strong></div>
</div>`},
  {section:"Congregation Bible Study",title:"Meditate on the Bigger Picture",minutes:0,kind:"cbs",
    listen:"What does the story of Jonathan teach you about Jehovah?",
    buddy:"Jonathan trusted Jehovah. He said, “Nothing can hinder Jehovah from saving by many or by few.” Jehovah can save in big ways or small ways!",
    html:`<div class="review-list">
<div class="review-question"><strong>What does this account teach me about Jehovah?</strong></div>
<div class="review-question"><strong>How does the account tie in with Jehovah’s purposes?</strong></div>
<div class="review-question"><strong>What would I like to ask Jonathan in the resurrection?</strong></div>
</div>`},
  {section:"Closing",title:"Concluding Comments",minutes:3,kind:"normal",song:154,
    listen:"Listen for the concluding comments, then sing song 154.",
    buddy:"You did it. Song 154 — Unfailing Love. “Love—unfailing love— that’s what Jehovah gives.” Jehovah’s love never fails!",
    html:`<div class="material-block"><strong>Concluding Comments</strong> <em>(3 min.)</em></div>
<div class="material-block"><strong>Song 154 and Prayer</strong> — Unfailing Love</div>`}
];

/* WEEK PACK — listening checks, one per meetingParts index */
const PART_CHECKS = [
  {q:"What is the opening song tonight?", opts:["Song 128 — Enduring to the End","Song 7","Song 1"], a:0, hint:"Look at the song button."},
  {q:"Jehovah is a precise…", opts:["Timekeeper","Baker","Painter"], a:0, hint:"Treasures, Ezekiel 7:3."},
  {q:"Ezekiel 7:19 says people will throw their… into the streets.", opts:["Silver","Toys","Shoes"], a:0, hint:"Spiritual Gems."},
  {q:"The elders in the darkness said, ‘Jehovah is not… us.’", opts:["Seeing","Feeding","Calling"], a:0, hint:"Ezekiel 8:12."},
  {q:"Before starting a conversation, we can be…", opts:["Observant","Sleepy","Noisy"], a:0, hint:"Starting a Conversation."},
  {q:"When we follow up, we can talk to a… of the person who showed interest.", opts:["Family member","Stranger’s dog","Mailman"], a:0, hint:"Following Up."},
  {q:"The teacher helps the student prepare to witness to a…", opts:["Relative","Penguin","Robot"], a:0, hint:"Making Disciples."},
  {q:"Song 139 is…", opts:["See Yourself When All Is New","A song about fishing","A birthday song"], a:0, hint:"Look at the song button."},
  {q:"Before we do something, it is wise to imagine the…", opts:["Outcome","Weather","Lunch menu"], a:0, hint:"Imagine the Outcome."},
  {q:"Who was Jonathan’s loyal friend?", opts:["David","Goliath","A lion"], a:0, hint:"Congregation Bible Study."},
  {q:"Picture A shows a… weight stone.", opts:["Pim","Pillow","Pumpkin"], a:0, hint:"Dig Deeper."},
  {q:"Jonathan put his loyalty to Jehovah ahead of his loyalty to…", opts:["Saul","David","His armor-bearer"], a:0, hint:"Reflect on the Lessons."},
  {q:"Jonathan said nothing can hinder Jehovah from saving by many or by…", opts:["Few","Fish","Stars"], a:0, hint:"1 Samuel 14:6."},
  {q:"The closing song is…", opts:["Song 154 — Unfailing Love","Song 128","Song 10"], a:0, hint:"Stay for the last song."}
];

/* WEEK PACK — portraits for this week's games (new pictures made for this week, kept in this week's folder) */
const WHO_PORTRAITS = {
  jonathan:"weeks/2026-12-21/midweek/who-jonathan.jpg",
  david:"weeks/2026-12-21/midweek/who-david.jpg",
  saul:"weeks/2026-12-21/midweek/who-saul.jpg"
};
const WISE_PORTRAITS = {
  wise:"weeks/2026-12-21/midweek/wise-use-time.jpg",
  unwise:"weeks/2026-12-21/midweek/unwise-silver.jpg"
};
/* WEEK PACK — little games, one per meetingParts index, different from the check */
const PART_GAMES = [
  null,
  {kind:"wise", title:"Use time wisely?",
    prompts:[
      {q:"I preach when I am most likely to find people.", a:"wise"},
      {q:"I think silver and gold will save me.", a:"unwise"},
      {q:"I remember Jehovah always does things on time.", a:"wise"},
      {q:"I spend all my time on things that won’t last.", a:"unwise"},
      {q:"I put Jehovah and spiritual things first.", a:"wise"},
      {q:"I wait until it’s too late to listen to Jehovah.", a:"unwise"}
    ]
  },
  {kind:"quiz", title:"Silver and gold", done:"Money can’t save anyone in the day of Jehovah’s fury. Live simply and keep Jehovah first!",
    qs:[
      {q:"Ezekiel said people will throw their silver into the…", opts:[{t:"Streets",a:true},{t:"Swimming pool",a:false}]},
      {q:"Silver and gold will not be able to…", opts:[{t:"Save them",a:true},{t:"Fly away",a:false}]},
      {q:"Instead of trying to get lots of money, we live…", opts:[{t:"Simple yet balanced lives",a:true},{t:"Only for toys",a:false}]},
      {q:"We should not become too attached to our…", opts:[{t:"Possessions",a:true},{t:"Bible",a:false}]}
    ]
  },
  {kind:"order", title:"Ezekiel’s vision at the temple",
    feed:"Ezekiel 8:7-18",
    done:"Jehovah sees everything. We worship only Jehovah!",
    steps:[
      "Jehovah brings Ezekiel to the entrance of the courtyard.",
      "Ezekiel sees a hole in the wall and bores through it.",
      "He sees idols carved on the wall and elders with incense.",
      "He sees people weeping over the god Tammuz.",
      "He sees men with their backs to the temple, bowing to the sun."
    ]
  },
  {kind:"trace", title:"Trace while you listen", stars:0,
    designs:[{name:"Coil",color:"#6f4b96",ghost:"#ddd0ee",d:"M 18.0 18.0 L 262.0 18.0 Q 282.0 18.0 282.0 38.0 L 282.0 380.0 Q 282.0 400.0 262.0 400.0 L 90.0 400.0 Q 70.0 400.0 70.0 380.0 L 70.0 90.0 Q 70.0 70.0 90.0 70.0 L 210.0 70.0 Q 230.0 70.0 230.0 90.0 L 230.0 328.0 Q 230.0 348.0 210.0 348.0 L 142.0 348.0 Q 122.0 348.0 122.0 328.0 L 122.0 142.0 Q 122.0 122.0 142.0 122.0 L 158.0 122.0 Q 178.0 122.0 178.0 142.0 L 178.0 296.0"},{name:"Snake",color:"#2a8aa0",ghost:"#c5e6ec",d:"M 18.0 18.0 L 18.0 378.0 Q 18.0 400.0 40.0 400.0 L 48.0 400.0 Q 70.0 400.0 70.0 378.0 L 70.0 40.0 Q 70.0 18.0 92.0 18.0 L 100.0 18.0 Q 122.0 18.0 122.0 40.0 L 122.0 378.0 Q 122.0 400.0 144.0 400.0 L 152.0 400.0 Q 174.0 400.0 174.0 378.0 L 174.0 40.0 Q 174.0 18.0 196.0 18.0 L 204.0 18.0 Q 226.0 18.0 226.0 40.0 L 226.0 378.0 Q 226.0 400.0 248.0 400.0 L 256.0 400.0 Q 278.0 400.0 278.0 378.0 L 278.0 18.0"},{name:"Waves",color:"#c45b8c",ghost:"#f3c4d8",d:"M 18.0 18.0 L 260.0 18.0 Q 282.0 18.0 282.0 40.0 L 282.0 50.0 Q 282.0 72.0 260.0 72.0 L 40.0 72.0 Q 18.0 72.0 18.0 94.0 L 18.0 104.0 Q 18.0 126.0 40.0 126.0 L 260.0 126.0 Q 282.0 126.0 282.0 148.0 L 282.0 158.0 Q 282.0 180.0 260.0 180.0 L 40.0 180.0 Q 18.0 180.0 18.0 202.0 L 18.0 212.0 Q 18.0 234.0 40.0 234.0 L 260.0 234.0 Q 282.0 234.0 282.0 256.0 L 282.0 266.0 Q 282.0 288.0 260.0 288.0 L 40.0 288.0 Q 18.0 288.0 18.0 310.0 L 18.0 320.0 Q 18.0 342.0 40.0 342.0 L 260.0 342.0 Q 282.0 342.0 282.0 364.0 L 282.0 374.0 Q 282.0 396.0 260.0 396.0 L 18.0 396.0"},{name:"Spiral",color:"#d45b7a",ghost:"#f4c9d4",d:"M 150.0 22.0 L 161.8 23.5 L 173.3 26.4 L 184.5 30.8 L 195.4 36.7 L 205.7 43.8 L 215.5 52.3 L 224.6 61.9 L 233.1 72.7 L 240.8 84.5 L 247.6 97.2 L 253.6 110.8 L 258.7 125.0 L 262.8 139.8 L 266.0 155.0 L 268.2 170.6 L 269.5 186.3 L 269.7 202.1 L 269.0 217.9 L 267.4 233.4 L 264.8 248.7 L 261.3 263.5 L 256.9 277.7 L 251.8 291.3 L 245.9 304.1 L 239.2 316.1 L 232.0 327.1 L 224.2 337.1 L 215.8 345.9 L 207.1 353.6 L 198.0 360.1 L 188.6 365.3 L 179.0 369.2 L 169.4 371.8 L 159.7 373.1 L 150.0 373.0 L 140.5 371.6 L 131.1 369.0 L 122.1 365.1 L 113.4 359.9 L 105.1 353.6 L 97.3 346.2 L 90.0 337.8 L 83.4 328.4 L 77.3 318.2 L 71.9 307.2 L 67.3 295.5 L 63.3 283.2 L 60.1 270.4 L 57.7 257.3 L 56.1 243.9 L 55.3 230.3 L 55.2 216.8 L 56.0 203.3 L 57.4 189.9 L 59.6 176.9 L 62.5 164.3 L 66.1 152.1 L 70.2 140.5 L 75.0 129.6 L 80.3 119.5 L 86.1 110.2 L 92.3 101.8 L 98.9 94.3 L 105.7 87.9 L 112.9 82.4 L 120.2 78.1 L 127.6 74.9 L 135.1 72.8 L 142.6 71.8 L 150.0 72.0 L 157.3 73.3 L 164.4 75.6 L 171.2 79.0 L 177.8 83.5 L 184.0 88.9 L 189.9 95.2 L 195.3 102.4 L 200.2 110.4 L 204.6 119.1 L 208.5 128.4 L 211.9 138.3 L 214.7 148.7 L 216.9 159.4 L 218.5 170.4 L 219.5 181.7 L 219.9 193.0 L 219.8 204.4 L 219.1 215.6 L 217.8 226.7 L 216.0 237.5 L 213.7 248.0 L 211.0 258.1 L 207.7 267.6 L 204.1 276.6 L 200.1 284.9 L 195.8 292.5 L 191.3 299.4 L 186.4 305.5 L 181.4 310.7 L 176.3 315.0 L 171.0 318.5 L 165.7 321.0 L 160.4 322.6 L 155.2 323.3 L 150.0 323.0 L 145.0 321.8 L 140.1 319.8 L 135.4 316.9 L 131.0 313.1 L 126.8 308.6 L 123.0 303.3 L 119.4 297.4 L 116.3 290.8 L 113.4 283.6 L 111.0 276.0 L 109.0 267.9 L 107.4 259.5 L 106.1 250.8 L 105.3 241.8 L 104.9 232.8 L 104.8 223.6 L 105.2 214.5 L 105.9 205.5 L 107.0 196.7 L 108.4 188.0 L 110.1 179.7 L 112.0 171.8 L 114.3 164.2 L 116.7 157.2 L 119.4 150.7 L 122.2 144.7 L 125.2 139.4 L 128.3 134.8 L 131.4 130.8 L 134.6 127.5 L 137.8 124.9 L 140.9 123.1 L 144.0 122.0 L 147.1 121.6 L 150.0 122.0"}]
  },
  {kind:"quiz", title:"Listening to family", done:"Listening carefully shows that we care!",
    qs:[
      {q:"The publisher talks to a family member of someone who…", opts:[{t:"Showed interest",a:true},{t:"Sold ice cream",a:false}]},
      {q:"We listen…", opts:[{t:"Carefully",a:true},{t:"With our fingers in our ears",a:false}]},
      {q:"We let the person…", opts:[{t:"Express himself",a:true},{t:"Only hear us talk",a:false}]},
      {q:"We do not…", opts:[{t:"Interrupt him",a:true},{t:"Pay attention",a:false}]}
    ]
  },
  {kind:"quiz", title:"Helping a Bible student", done:"A good teacher helps, commends, and cheers the student on!",
    qs:[
      {q:"The teacher helps the student prepare to witness to a…", opts:[{t:"Relative",a:true},{t:"Goldfish",a:false}]},
      {q:"The teacher helps the student set and reach…", opts:[{t:"Goals",a:true},{t:"Pillows",a:false}]},
      {q:"The teacher commends the student for his…", opts:[{t:"Progress",a:true},{t:"Messy room",a:false}]},
      {q:"The teacher helps the student overcome…", opts:[{t:"Obstacles",a:true},{t:"Mount Everest",a:false}]}
    ]
  },
  null,
  {kind:"trace", title:"Trace while you listen", stars:0,
    designs:[{name:"Coil",color:"#6f4b96",ghost:"#ddd0ee",d:"M 18.0 18.0 L 262.0 18.0 Q 282.0 18.0 282.0 38.0 L 282.0 380.0 Q 282.0 400.0 262.0 400.0 L 90.0 400.0 Q 70.0 400.0 70.0 380.0 L 70.0 90.0 Q 70.0 70.0 90.0 70.0 L 210.0 70.0 Q 230.0 70.0 230.0 90.0 L 230.0 328.0 Q 230.0 348.0 210.0 348.0 L 142.0 348.0 Q 122.0 348.0 122.0 328.0 L 122.0 142.0 Q 122.0 122.0 142.0 122.0 L 158.0 122.0 Q 178.0 122.0 178.0 142.0 L 178.0 296.0"},{name:"Snake",color:"#2a8aa0",ghost:"#c5e6ec",d:"M 18.0 18.0 L 18.0 378.0 Q 18.0 400.0 40.0 400.0 L 48.0 400.0 Q 70.0 400.0 70.0 378.0 L 70.0 40.0 Q 70.0 18.0 92.0 18.0 L 100.0 18.0 Q 122.0 18.0 122.0 40.0 L 122.0 378.0 Q 122.0 400.0 144.0 400.0 L 152.0 400.0 Q 174.0 400.0 174.0 378.0 L 174.0 40.0 Q 174.0 18.0 196.0 18.0 L 204.0 18.0 Q 226.0 18.0 226.0 40.0 L 226.0 378.0 Q 226.0 400.0 248.0 400.0 L 256.0 400.0 Q 278.0 400.0 278.0 378.0 L 278.0 18.0"},{name:"Waves",color:"#c45b8c",ghost:"#f3c4d8",d:"M 18.0 18.0 L 260.0 18.0 Q 282.0 18.0 282.0 40.0 L 282.0 50.0 Q 282.0 72.0 260.0 72.0 L 40.0 72.0 Q 18.0 72.0 18.0 94.0 L 18.0 104.0 Q 18.0 126.0 40.0 126.0 L 260.0 126.0 Q 282.0 126.0 282.0 148.0 L 282.0 158.0 Q 282.0 180.0 260.0 180.0 L 40.0 180.0 Q 18.0 180.0 18.0 202.0 L 18.0 212.0 Q 18.0 234.0 40.0 234.0 L 260.0 234.0 Q 282.0 234.0 282.0 256.0 L 282.0 266.0 Q 282.0 288.0 260.0 288.0 L 40.0 288.0 Q 18.0 288.0 18.0 310.0 L 18.0 320.0 Q 18.0 342.0 40.0 342.0 L 260.0 342.0 Q 282.0 342.0 282.0 364.0 L 282.0 374.0 Q 282.0 396.0 260.0 396.0 L 18.0 396.0"},{name:"Spiral",color:"#d45b7a",ghost:"#f4c9d4",d:"M 150.0 22.0 L 161.8 23.5 L 173.3 26.4 L 184.5 30.8 L 195.4 36.7 L 205.7 43.8 L 215.5 52.3 L 224.6 61.9 L 233.1 72.7 L 240.8 84.5 L 247.6 97.2 L 253.6 110.8 L 258.7 125.0 L 262.8 139.8 L 266.0 155.0 L 268.2 170.6 L 269.5 186.3 L 269.7 202.1 L 269.0 217.9 L 267.4 233.4 L 264.8 248.7 L 261.3 263.5 L 256.9 277.7 L 251.8 291.3 L 245.9 304.1 L 239.2 316.1 L 232.0 327.1 L 224.2 337.1 L 215.8 345.9 L 207.1 353.6 L 198.0 360.1 L 188.6 365.3 L 179.0 369.2 L 169.4 371.8 L 159.7 373.1 L 150.0 373.0 L 140.5 371.6 L 131.1 369.0 L 122.1 365.1 L 113.4 359.9 L 105.1 353.6 L 97.3 346.2 L 90.0 337.8 L 83.4 328.4 L 77.3 318.2 L 71.9 307.2 L 67.3 295.5 L 63.3 283.2 L 60.1 270.4 L 57.7 257.3 L 56.1 243.9 L 55.3 230.3 L 55.2 216.8 L 56.0 203.3 L 57.4 189.9 L 59.6 176.9 L 62.5 164.3 L 66.1 152.1 L 70.2 140.5 L 75.0 129.6 L 80.3 119.5 L 86.1 110.2 L 92.3 101.8 L 98.9 94.3 L 105.7 87.9 L 112.9 82.4 L 120.2 78.1 L 127.6 74.9 L 135.1 72.8 L 142.6 71.8 L 150.0 72.0 L 157.3 73.3 L 164.4 75.6 L 171.2 79.0 L 177.8 83.5 L 184.0 88.9 L 189.9 95.2 L 195.3 102.4 L 200.2 110.4 L 204.6 119.1 L 208.5 128.4 L 211.9 138.3 L 214.7 148.7 L 216.9 159.4 L 218.5 170.4 L 219.5 181.7 L 219.9 193.0 L 219.8 204.4 L 219.1 215.6 L 217.8 226.7 L 216.0 237.5 L 213.7 248.0 L 211.0 258.1 L 207.7 267.6 L 204.1 276.6 L 200.1 284.9 L 195.8 292.5 L 191.3 299.4 L 186.4 305.5 L 181.4 310.7 L 176.3 315.0 L 171.0 318.5 L 165.7 321.0 L 160.4 322.6 L 155.2 323.3 L 150.0 323.0 L 145.0 321.8 L 140.1 319.8 L 135.4 316.9 L 131.0 313.1 L 126.8 308.6 L 123.0 303.3 L 119.4 297.4 L 116.3 290.8 L 113.4 283.6 L 111.0 276.0 L 109.0 267.9 L 107.4 259.5 L 106.1 250.8 L 105.3 241.8 L 104.9 232.8 L 104.8 223.6 L 105.2 214.5 L 105.9 205.5 L 107.0 196.7 L 108.4 188.0 L 110.1 179.7 L 112.0 171.8 L 114.3 164.2 L 116.7 157.2 L 119.4 150.7 L 122.2 144.7 L 125.2 139.4 L 128.3 134.8 L 131.4 130.8 L 134.6 127.5 L 137.8 124.9 L 140.9 123.1 L 144.0 122.0 L 147.1 121.6 L 150.0 122.0"}]
  },
  {kind:"who", title:"Who is talking?",
    people:[
      {id:"jonathan", name:"Jonathan"},
      {id:"david", name:"David"},
      {id:"saul", name:"Saul"}
    ],
    prompts:[
      {q:"Nothing can hinder Jehovah from saving by many or by few.", a:"jonathan"},
      {q:"Do not be afraid, for my father Saul will not find you.", a:"jonathan"},
      {q:"I am distressed over you, my brother Jonathan; you were very dear to me.", a:"david"},
      {q:"Is there anyone left of the house of Saul to whom I can show loyal love?", a:"david"},
      {q:"Why should he be put to death? What has he done?", a:"jonathan"},
      {q:"Send someone to bring him to me, for he must die.", a:"saul"}
    ]
  },
  {kind:"order", title:"Jonathan’s story",
    done:"Jonathan was brave and loyal, and a true friend to David!",
    feed:"Walk Courageously With God · chapter 22",
    steps:[
      "Jonathan and his armor-bearer climb up to fight the Philistines.",
      "Jonathan befriends young David and gives him his bow.",
      "Jonathan stands up for David when Saul wants to kill him.",
      "Jonathan finds David in hiding and helps him find strength in Jehovah.",
      "David writes a sad song called “The Bow”.",
      "David finds Mephibosheth and cares for him."
    ]
  },
  {kind:"quiz", title:"Be like Jonathan", done:"Loyal, humble, a true friend and brave — just like Jonathan!",
    qs:[
      {q:"When David was praised, Jonathan showed…", opts:[{t:"No jealousy",a:true},{t:"Lots of jealousy",a:false}]},
      {q:"Jonathan gave David his own…", opts:[{t:"Bow",a:true},{t:"Bicycle",a:false}]},
      {q:"Jonathan and David made a vow of…", opts:[{t:"Friendship",a:true},{t:"Silence",a:false}]},
      {q:"Jonathan put his loyalty to Jehovah…", opts:[{t:"First",a:true},{t:"Last",a:false}]}
    ]
  },
  {kind:"search", title:"Word hunt while you listen",
    feed:"Slide across letters. Words from tonight’s meeting.",
    done:"You found them all. Nothing can hinder Jehovah!",
    words:["JONATHAN", "DAVID", "SAUL", "BOW", "LOYAL", "FRIEND", "COURAGE", "BRAVE", "EZEKIEL", "TIME", "SILVER", "OUTCOME", "JEHOVAH", "LOVE", "CLOCK", "ARCHER"],
    grid:[
      ["L", "O", "V", "E", "F", "S", "E", "A", "L", "S", "Y", "P"],
      ["Y", "H", "H", "L", "S", "R", "Z", "R", "R", "J", "H", "J"],
      ["O", "L", "T", "W", "I", "Y", "E", "C", "I", "O", "Y", "E"],
      ["H", "B", "C", "L", "L", "F", "K", "H", "C", "N", "O", "H"],
      ["S", "Y", "U", "M", "V", "R", "I", "E", "O", "A", "U", "O"],
      ["C", "A", "F", "S", "E", "I", "E", "R", "U", "T", "T", "V"],
      ["S", "L", "G", "K", "R", "E", "L", "K", "R", "H", "C", "A"],
      ["K", "D", "O", "T", "M", "N", "F", "P", "A", "A", "O", "H"],
      ["T", "W", "A", "C", "C", "D", "D", "W", "G", "N", "M", "S"],
      ["U", "I", "N", "V", "K", "F", "W", "E", "E", "I", "E", "O"],
      ["G", "U", "M", "B", "I", "O", "L", "O", "Y", "A", "L", "R"],
      ["N", "Y", "M", "E", "B", "D", "B", "R", "A", "V", "E", "N"]
    ]
  },
  null
];

const BUDDY_FACTS = [
  {keys:["timekeeper","on time","precise"], ans:"Jehovah is a precise Timekeeper. His day will come right on time!"},
  {keys:["wise use","use our time","preach"], ans:"We use our time wisely when we preach at the times when we are most likely to find people."},
  {keys:["silver","gold","money"], ans:"Ezekiel said people will throw their silver into the streets. Silver and gold cannot save anyone in the day of Jehovah’s fury."},
  {keys:["hole","wall","elders","darkness"], ans:"Ezekiel bored through the wall and saw elders offering incense to idols in the darkness. They said, “Jehovah is not seeing us.” But Jehovah sees everything."},
  {keys:["observant","good time"], ans:"Before we start a conversation, we can be observant and ask: Is this a good time to talk to the person?"},
  {keys:["family member","follow up","listen carefully"], ans:"On a follow-up visit, we may talk to a family member. We listen carefully and don’t interrupt."},
  {keys:["student","goals","relative"], ans:"The teacher helps the student get ready to witness to a relative, and helps the student set and reach goals."},
  {keys:["outcome","imagine","tempted"], ans:"Before we do something, it is wise to imagine the outcome. When tempted, stop and think about the blessings of keeping your integrity."},
  {keys:["crossroads","two paths","hiker"], ans:"The picture shows a hiker at a crossroads with two paths. It is wise to think about where a path will lead."},
  {keys:["jonathan","jonathon","jonatan"], ans:"Jonathan was King Saul’s son. He was brave and loyal, and he was David’s loyal friend."},
  {keys:["bow","archer","gift"], ans:"Jonathan gave David his own fighting gear, including his bow. It seems Jonathan was a renowned archer."},
  {keys:["david","goliath"], ans:"David killed the giant Goliath. Jonathan became his loyal friend and later helped him find strength in Jehovah."},
  {keys:["saul","spear","jealous"], ans:"King Saul grew jealous of David. When Jonathan stood up for David, Saul even hurled a spear at Jonathan."},
  {keys:["armor-bearer","armor bearer","philistines","philistine"], ans:"Jonathan and his armor-bearer climbed up steep rocks and struck down about 20 Philistine soldiers. Jonathan trusted Jehovah!"},
  {keys:["mephibosheth","promise"], ans:"David kept his promise to Jonathan. He found Jonathan’s son Mephibosheth and cared for him in Jerusalem."},
  {keys:["pim"], ans:"A pim was a small weight. Finding a pim weight stone shows that the Bible account is true."},
  {keys:["loyal","loyalty","friendship"], ans:"Jonathan put his loyalty to Jehovah first, and he was a loyal friend to David. Loyalty often calls for courage."},
  {keys:["song 128","128","enduring"], ans:"Song 128 is Enduring to the End. It is the opening song."},
  {keys:["song 139","139","all is new"], ans:"Song 139 is See Yourself When All Is New. It helps us picture the new world."},
  {keys:["song 154","154","unfailing"], ans:"Song 154 is the closing song — Unfailing Love. Jehovah’s love never fails!"},
  {keys:["bored","tired","long"], ans:"Meetings can feel long. Try this: answer the Check, then play the little game. I’m staying with you."},
  {keys:["who are you","your name","buddy"], ans:"I’m Brutus. I know this week’s meeting."},
  {keys:["hello","hi","hey"], ans:"Hi. Look at the purple Check card if you want a hint."}
];
