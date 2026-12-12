/* ============================================================
   SUNDAY WATCHTOWER week pack — Dec 7–13, 2026.
   The Watchtower (Study), October 2026, “Show Yourself Thankful—Why and How?” (pp. 6–11).
   Source: https://wol.jw.org/en/wol/d/r1/lp-e/2026601
   Loaded by sunday/index.html. Paths here (wt, unit img, games/) are
   relative to THIS folder. See README "Weekly update".
   ============================================================ */
self.SUNDAY_WEEK=(function(){
const meta={
  id:'2026-12-13',                 // the Sunday date; Sunday progress is saved per id
  range:'Dec 7–13 · 2026',
  title:'Show Yourself Thankful—Why and How?',
  short:'Show Yourself Thankful',
  theme:'“Show yourselves thankful.” — Colossians 3:15',
  wt:'w_E_202610.pdf',             // Watchtower issue PDF in this folder (Page button)
  songOpen:46, songOpenTitle:'We Thank You, Jehovah',
  songClose:139, songCloseTitle:'See Yourself When All Is New',
  chestCode:'thanks',              // Secret chest code Brutus whispers on the Sunday finish screen
  chestItem:'pattern-thanks',      // the THEME_SHOP item that code unlocks (“Thank-you notes” wall), so the finish screen knows if it is open
  about:'This week: show yourself thankful! Being thankful makes us happier, helps us worry less, and draws us close to Jehovah. We count our blessings every day, and we say thank you with our words and our actions, especially to Jehovah!'
};
// Paragraph number -> PDF page in meta.wt (article is pp. 6–11; page where each paragraph starts)
function wtPage(p){return p<=3?6:p<=6?7:p<=9?8:p<=14?9:p<=17?10:11}
const pTexts={
1:"AT THE age of 95, John was failing in health and had caregivers looking after him. Each day, whenever someone visited him or offered help even in a small way, John would say, “Thank you.” Then he would write the person’s name in a small notebook. At the end of the day, he would ask his caregiver to help him kneel beside his bed so that John could pray. He would then thank Jehovah for each individual who had shown him kindness that day. One of his caregivers said, “Despite his frail condition, John remained a very happy and contented person.” John’s experience shows that a thankful attitude contributes to happiness and contentment.",
2:"Sadly, we live in a thankless world. The Bible foretold that in these last days, people would be unthankful. (2 Tim. 3:1, 2) Some individuals may simply forget to express gratitude. However, many do not even see the need to be thankful—they feel entitled, as if everything they have were owed to them. That is a selfish attitude.",
3:"Jehovah’s worshippers must be different from people in this thankless world. The apostle Paul urges us: “Show yourselves thankful.” (Col. 3:15) So it is not enough for us to feel grateful; we also need to look for ways to express our thankfulness. Let us discuss three questions: (1) Why should we be thankful? (2) How can we cultivate a deep sense of gratitude? (3) How can we show ourselves thankful?",
4:"A thankless attitude is harmful. Ungrateful people tend to be negative. The Bible says: “All the days of the afflicted one are bad.” (Prov. 15:15) At times, we all face trials that can cause us to feel downhearted. We cannot always control the trials we face, but we can control how we respond to them. If we focus only on the negative things in our life, every day will seem “bad,” or gloomy. Such a mental and emotional outlook robs us of joy, for it blinds us to the positive things in our life.",
5:"A thankful attitude is good for us. Gratitude increases our happiness. The latter part of Proverbs 15:15 says: “The one with a cheerful heart has a continual feast.” One who has “a cheerful heart” tends to focus on the positive—the things for which he is thankful. As a result, the negative things in his life fade from view. Such a thankful, positive attitude makes him happier, causing him to feel as if he were enjoying “a continual feast.”",
6:"Read Philippians 4:6, 7. Thanksgiving, expressing our gratitude to Jehovah in prayer, can help us not to “be anxious.” Why can we say that? Because when we express gratitude, we shift our focus away from what we may or may not have tomorrow to what Jehovah has already given us. As we reflect on how he has cared for us until now, we strengthen our confidence that he will continue to care for us in the future—thus helping us not to be anxious about tomorrow. (Matt. 6:25-34) Also, in response to our heartfelt, even tearful prayers, Jehovah gives us “the peace of God,” a peace of mind and heart that eases anxiety.",
7:"A thankful attitude draws us closer to Jehovah. Every good thing that we have comes from Jehovah. (Read James 1:17.) He has given us many gifts, including the ransom and the hope of salvation. Why? Not because we deserve them, but because he loves us. (Rom. 3:24; Eph. 2:8) When we are grateful for Jehovah’s undeserved kindness, we draw closer to him as our beloved Father and best Friend.",
8:"Reflect on your past blessings. For example, has there ever been a time in your life when you faced a difficult challenge—perhaps the loss of a loved one, a serious health crisis, or opposition because of your faith—and wondered, ‘How did I get through that?’ But now, looking back, you realize that you did not endure in your own strength. Rather, Jehovah blessed your efforts to cope by giving you the extra strength you needed. (Read 2 Corinthians 4:7; see study note on “the power beyond what is normal.”) When you reflect on how Jehovah helped you in the past, you will feel a deep sense of gratitude for him.—Ps. 103:2.",
9:"Reflect on your present blessings. The Bible urges: “Give thanks for everything.” (1 Thess. 5:18) Take time each day to count your blessings. You can do so in the morning—to get your day off to a good start—or at night—to end your day on a positive note—or at another convenient time. (Ps. 92:1, 2) Like John, mentioned previously, you might try making a written list. How can you decide what to put on your list?",
10:"Start by reflecting on the reasons you have to be thankful to Jehovah each day. (Ps. 40:5) You can be grateful to him for the spiritual blessings you enjoy—each prayer he hears, each scripture you read that brings you comfort, and each article, video, or broadcast that moves you to feel, ‘That’s just what I needed today!’ (Ps. 65:2; Matt. 24:45; Rom. 15:4) Reflect, too, on the physical blessings that enrich your life—the beauty of a sunset, the taste of a meal, or the warmth of a tender hug. We enjoy all such blessings because God has given us “life and breath.” (Acts 17:25) What other blessings from Jehovah would you put on your list today?—Eph. 5:20.",
11:"Think also about the blessings you enjoy because you are part of a loving, united brotherhood. (Ps. 133:1; Prov. 18:24) Has a brother or a sister shown you kindness through some thoughtful deed or encouraging words? (Prov. 12:25; 16:24) You can count even small acts of kindness among your blessings. Consider an example. A sister whose daughter had died found it hard at first to sing the songs at our meetings. She recalls: “One time, a sister who was sitting across the aisle saw me crying. She came over, put her arm around me, and sang the rest of the song with me. I felt so full of love for the brothers and sisters.” A simple hug helped that grieving mother’s heart to be filled with gratitude.",
12:"When we reflect on our blessings—both past and present—we cultivate a deep sense of gratitude in our heart. But as we were reminded at the outset, we not only need to feel thankful but we also need to express our thankfulness. How?",
13:"How can we show ourselves thankful? Consider the context of the words found in our theme text. After exhorting us to show ourselves thankful, the apostle Paul goes on to say: “Whatever it is that you do in word or in deed, do everything in the name of the Lord Jesus, thanking God the Father through him.” (Col. 3:15, 17) Thankfulness is expressed both in word and in deed. Here Paul is talking about expressing thanks to Jehovah. But our God is pleased when we also express our gratitude to others. Consider some suggestions on how we can show ourselves thankful by means of our words and our deeds.",
14:"Express your thankfulness in words. Make it a habit to say thank you when others show you even a small kindness—perhaps holding a door open or offering a compliment or an encouraging word. At times, you may want to express your gratitude in writing by sending a text, an email, or a letter. For example, have you and your family benefited from an elder’s shepherding call? You could send a written message to express your gratitude to the elder. (1 Thess. 5:12, 13) From time to time, you might also express thanks to the wives of elders. After all, these wives give up time with their husbands so that these loving shepherds can help and encourage others.",
15:"Above all, we want to express our thankfulness to Jehovah in words. How? By our heartfelt prayers. Remember, though, that there are various forms of prayer. (Eph. 6:18) We may often offer prayers of petition or even supplication. In such prayers, we are asking Jehovah for something—perhaps asking for strength to endure a trial, wisdom to make a good decision, or forgiveness for a mistake we have committed. But when we reflect on the many ways that Jehovah has blessed us, we are also moved to offer prayers of thanksgiving. (Ps. 95:2) On occasion, we might examine the quality of our prayers by asking ourselves, ‘In my prayers, am I mindful of thanking Jehovah for my blessings or do I just ask him for what I need?’",
16:"Express your thankfulness in deeds. When your heart is touched by the kindness someone has shown to you, look for ways to show your appreciation. When you express your gratitude to others not only in words but also in deeds, or actions, you experience the greater happiness that comes from giving. (Acts 20:35) You also help others to feel appreciated and valued. As a result, you strengthen your bond with them.",
17:"We can show the depth of our gratitude to Jehovah by our deeds. Our deep, heartfelt appreciation for all that he has given us moves us to give back to him. What can we give to Jehovah? We present our “bodies as a living sacrifice” to him. (Read Romans 12:1.) A study note on this verse explains: “A Christian continually presents his body, his whole being, as a living sacrifice. This ‘sacrifice’ includes the person’s mind, heart, and strength—all his faculties. It is an act of total dedication involving every aspect of his life.” What specifically does this entail?",
18:"Our heartfelt thankfulness moved us to dedicate ourselves to Jehovah and to get baptized. We continually give of ourselves—our time, our energy, and our material resources—as fully as we can in sacred service to Jehovah. To that end, we do our best to read his Word each day and meditate on it, to share the good news with others, to attend congregation meetings and participate in them regularly, and to contribute materially to support and advance Kingdom interests. (Ps. 1:2, 3; 2 Cor. 8:4; Heb. 10:24, 25; 13:15) When we do our best to serve Jehovah whole-souled, we are expressing the depth of our thankfulness to him.—Col. 3:23, 24.",
19:"Although we are living in a thankless world, we have every reason to show ourselves thankful. We know that a thankful attitude increases happiness, reduces anxiety and, most important, draws us closer to Jehovah. When we reflect on our blessings—past and present—our feelings of gratitude grow deeper. Let us be determined to continue showing ourselves thankful in word and in deed—especially to Jehovah. If we do, then our appreciative God will reward us with blessings too numerous to count, now and forever.—Ps. 106:1; Heb. 11:6."
};
const easy={
1:"John was 95 and very sick. Every time someone helped him, he said, “Thank you,” and wrote their name in a little notebook. At night he thanked Jehovah for each one. John stayed very happy. Being thankful helps us be happy too!",
2:"Sadly, many people today are not thankful. The Bible said that would happen. Some people forget to say thank you. Some act like everything is owed to them. That is selfish.",
3:"Jehovah’s people are different. Paul said: “Show yourselves thankful.” So we don’t just feel thankful, we show it! We will learn why to be thankful, how to grow a thankful heart, and how to show it.",
4:"Not being thankful hurts us. If we look only at the bad things, every day seems gloomy. We can’t always stop hard times, but we can choose how we act. Looking only at the bad steals our joy.",
5:"Being thankful is good for us! It makes us happier. The Bible says a cheerful heart is like a party feast that never ends. When we think about the good things, the bad things seem smaller.",
6:"When we thank Jehovah in prayer, we think about all he has already given us. Then we trust he will keep caring for us, so we don’t worry so much. Jehovah gives us “the peace of God.”",
7:"Every good thing we have comes from Jehovah. He gave us the ransom because he loves us, not because we earned it. When we are thankful, we get closer to Jehovah, our Father and best Friend.",
8:"Think about a hard time you got through. Who helped you? Jehovah gave you extra strength! When we remember how Jehovah helped us before, we feel very thankful to him.",
9:"The Bible says: “Give thanks for everything.” Each day, take time to count your blessings, in the morning, at night, or any time. Like John, you can make a list!",
10:"What can go on your list? Jehovah hears your prayers. A scripture or a video can be just what you needed. A pretty sunset, a yummy meal, a warm hug. Jehovah gives us life and breath!",
11:"Our brothers and sisters are a blessing too. Has someone been kind to you? One sister was sad and crying at a meeting. Another sister came, hugged her, and sang the song with her. That hug made her feel loved.",
12:"When we think about our blessings, from before and from today, our hearts grow more thankful. But we don’t just feel thankful. We also show it. How?",
13:"Paul said: “Whatever it is that you do in word or in deed,” do it thanking God. We can show thanks with our words and with our actions. Jehovah is happy when we thank other people too.",
14:"Say thank you, even when someone does something small, like holding a door or saying something kind. You can write a note or a text too. You could thank an elder who helped your family, and his wife too!",
15:"Most of all, we thank Jehovah in prayer. We often ask him for things, like help to be strong or to make a good choice. But we also remember to say thank you for our blessings!",
16:"We can show thanks with actions too. When someone is kind to you, find a way to be kind back. Giving makes us happy! It helps others feel loved, and it makes our friendship stronger.",
17:"Because we are so thankful to Jehovah, we want to give back to him. We give him our whole self, our mind, our heart, and our strength.",
18:"Thankful hearts move people to give their lives to Jehovah and get baptized. We read his Word every day, share the good news, go to the meetings, and give to support his work. We serve Jehovah with our whole heart!",
19:"We live in a world where many are not thankful, but we have so many reasons to be thankful! It makes us happier, helps us worry less, and brings us closer to Jehovah. Let’s keep showing thanks, in words and actions!"
};
// Questions are keyed by the last paragraph of each printed question (¶9–10 → 10).
// The review question uses the 'review' key (sunday/index.html reads questions.review when present, else 19).
const questions={
1:"What do you learn from John’s experience? (See also pictures.)",
2:"What is true of many in today’s world?",
3:"What will we discuss in this article?",
4:"Why is a thankless attitude harmful?",
5:"How does a thankful attitude increase our happiness?",
6:"Why can it be said that expressing gratitude helps us not to “be anxious”? (Philippians 4:6, 7)",
7:"How does a thankful attitude draw us closer to Jehovah? (James 1:17)",
8:"How do we benefit by reflecting on past blessings? (2 Corinthians 4:7)",
10:"What blessings from Jehovah do you enjoy each day? (See also picture.)",
12:"What blessings do we receive through our brothers and sisters?",
13:"How can we express our thankfulness?",
14:"In what ways can you express your thankfulness to others in words? (See also pictures.)",
15:"How can we express our thankfulness to Jehovah in words?",
16:"Why should we express our thankfulness to others in deeds?",
18:"How can we express our thankfulness to Jehovah in deeds? (Romans 12:1)",
19:"Why are you determined to show yourself thankful?",
review:"How would you answer? Why be thankful? How can you cultivate a deep sense of gratitude? How can you show yourself thankful?"
};
const units=[
{id:'u1',game:'w-01',pts:6,ps:[1],img:'wt-pages/p7.jpg',cap:"A thankful attitude contributes to happiness and contentment.",activity:{type:'iframe',prompt:"John’s thank-you notebook."}},
{id:'u2',game:'w-02',pts:5,ps:[2],verse:"“In the last days . . . men will be . . . unthankful.” — 2 Timothy 3:1, 2",activity:{type:'iframe',prompt:"A thankless world."}},
{id:'u3',game:'w-03',pts:5,ps:[3],verse:"“Show yourselves thankful.” — Colossians 3:15",activity:{type:'iframe',prompt:"Show yourselves thankful."}},
{id:'u4',game:'w-04',pts:5,ps:[4],activity:{type:'iframe',prompt:"Don’t look only at the bad."}},
{id:'u5',game:'w-05',pts:5,ps:[5],verse:"“The one with a cheerful heart has a continual feast.” — Proverbs 15:15",activity:{type:'iframe',prompt:"A cheerful heart."}},
{id:'u6',game:'w-06',pts:6,ps:[6],verse:"“Do not be anxious over anything, but in everything by prayer and supplication along with thanksgiving, let your petitions be made known to God.” — Philippians 4:6",activity:{type:'iframe',prompt:"Thank Jehovah, worry less."}},
{id:'u7',game:'w-07',pts:5,ps:[7],verse:"“Every good gift and every perfect present is from above.” — James 1:17",activity:{type:'iframe',prompt:"Every good gift."}},
{id:'u8',game:'w-08',pts:5,ps:[8],verse:"“Let me praise Jehovah; May I never forget all that he has done.” — Psalm 103:2",activity:{type:'iframe',prompt:"Remember how Jehovah helped."}},
{id:'u9',game:'w-09',pts:6,ps:[9, 10],img:'wt-pages/p8.jpg',cap:"Take time each day to count your blessings.",activity:{type:'iframe',prompt:"Count your blessings."}},
{id:'u10',game:'w-10',pts:6,ps:[11, 12],verse:"“How good and how pleasant it is For brothers to dwell together in unity!” — Psalm 133:1",activity:{type:'iframe',prompt:"Blessings from our friends."}},
{id:'u11',game:'w-11',pts:5,ps:[13],verse:"“Whatever it is that you do in word or in deed, do everything in the name of the Lord Jesus, thanking God the Father through him.” — Colossians 3:17",activity:{type:'iframe',prompt:"In word and in deed."}},
{id:'u12',game:'w-12',pts:6,ps:[14],img:'wt-pages/p10.jpg',cap:"How can you express your thankfulness to others?",activity:{type:'iframe',prompt:"Say thank you."}},
{id:'u13',game:'w-13',pts:5,ps:[15],verse:"“Let us come into his presence with thanksgiving.” — Psalm 95:2",activity:{type:'iframe',prompt:"Thank Jehovah in prayer."}},
{id:'u14',game:'w-14',pts:5,ps:[16],verse:"“There is more happiness in giving than there is in receiving.” — Acts 20:35",activity:{type:'iframe',prompt:"Show thanks with actions."}},
{id:'u15',game:'w-15',pts:6,ps:[17, 18],verse:"“Present your bodies as a living sacrifice, holy and acceptable to God.” — Romans 12:1",activity:{type:'iframe',prompt:"Give our best to Jehovah."}},
{id:'u16',game:'w-16',pts:6,ps:[19],verse:"“Give thanks to Jehovah, for he is good; His loyal love endures forever.” — Psalm 106:1",activity:{type:'iframe',prompt:"Keep showing thanks!"}},
{id:'u17',game:'w-17',pts:2,ps:[19],review:1,activity:{type:'iframe',prompt:"Tap a card, then tap the question it answers."}}
];
return {meta,wtPage,pTexts,easy,questions,units};
})();
