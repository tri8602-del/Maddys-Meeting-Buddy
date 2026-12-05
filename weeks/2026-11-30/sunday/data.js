/* ============================================================
   SUNDAY WATCHTOWER week pack — Nov 30–Dec 6, 2026.
   The Watchtower (Study), September 2026, “Guard Against ‘the Spirit of the World’” (pp. 26–31).
   Source: https://wol.jw.org/en/wol/d/r1/lp-e/2026566
   Loaded by sunday/index.html. Paths here (wt, unit img, games/) are
   relative to THIS folder. See README "Weekly update".
   ============================================================ */
self.SUNDAY_WEEK=(function(){
const meta={
  id:'2026-12-06',                 // the Sunday date; Sunday progress is saved per id
  range:'Nov 30–Dec 6 · 2026',
  title:'Guard Against “the Spirit of the World”',
  short:'Guard Against the World',
  theme:'“Everything in the world . . . does not originate with the Father.” — 1 John 2:16',
  wt:'w_E_202609.pdf',             // Watchtower issue PDF in this folder (Page button)
  songOpen:22, songOpenTitle:'The Kingdom Is in Place—Let It Come!',
  songClose:124, songCloseTitle:'Ever Loyal',
  chestCode:'guard',               // Secret chest code Brutus whispers on the Sunday finish screen
  chestItem:'pattern-shields',     // the THEME_SHOP item that code unlocks (“Guard shields” wall), so the finish screen knows if it is open
  about:'This week: guard against the spirit of the world. It is like dirty air that is easy to breathe in. We guard our words, how we act, and how we use the Internet. Jehovah is far stronger than Satan, and he gives us his holy spirit to help!'
};
// Paragraph number -> PDF page in meta.wt (article is pp. 26–31; page where each paragraph starts)
function wtPage(p){return p<=2?26:p<=5?27:p<=9?28:p<=14?29:p<=16?30:31}
const pTexts={
1:"WE LIVE in a world that is ruled by Satan. (John 14:30; 1 John 5:19) He especially wages a bitter fight against Christ’s followers. (Rev. 12:12, 13, 17) This does not mean that Satan is in every place at all times. In fact, the Bible does not indicate that any angel—wicked or righteous—has that ability. But Satan has a large number of wicked angels on his side. (Rev. 12:9) And the spirit of the world, which Satan promotes, is everywhere. Most people yield to its influence whether they realize it or not. (Read 1 John 2:15, 16.) Even if people do not believe that Satan exists, they please him when they act according to the world’s spirit. In a sense, they are “caught alive by him to do his will.”—2 Tim. 2:26.",
2:"At one time, many of us acted in accord with the spirit of the world. What did we do, however, when we learned what this spirit is and who is behind it? We followed the Bible’s admonition “to reject ungodliness and worldly desires.” (Titus 2:11, 12) The fact that we have done so despite Satan’s widespread influence and enormous power indicates that we want to have Jehovah’s backing. (Jas. 4:7, 8) Indeed, Jehovah’s people are to be commended for firmly resisting the spirit of the world!",
3:"Nevertheless, we need to be aware of a danger. The world appeals to our sinful tendencies—often in subtle ways. As a result, some who had initially put up a hard fight for the faith have later become infected by the spirit of the world. (Eph. 6:11; Phil. 3:18) This article will provide suggestions that can help us avoid that outcome. First, though, we will consider what is meant by the expression “the spirit of the world.”—1 Cor. 2:12.",
4:"In the Bible, the expression “the spirit of the world” refers to the way people who are not friends of God think and act. Those who are infected by the spirit of the world tend to be selfish. They may also reject Jehovah’s moral standards. For example, many today take a permissive view of ungodly conduct. They follow “the will of the nations,” not the will of the Creator.—1 Pet. 4:3.",
5:"The spirit of the world is one of the effective means by which Satan “is misleading the entire inhabited earth.” (Rev. 12:9) The apostle Paul spoke of it as “the air.” (Read Ephesians 2:1, 2.) What a fitting illustration! Like air that is polluted by harmful contaminants, the spirit of the world is harmful; yet, it may be easy to breathe in. And, as mentioned earlier, it is everywhere. Let us consider a few subtle ways that the world’s spirit can affect us and how we can avoid its influence.",
6:"The Bible foretold that in the last days, people would be “boastful, haughty,” and “not open to any agreement.” (2 Tim. 3:1-3) People today often display those traits in their speech. For example, news reports tell of verbal disputes that escalate into violence. Abusive speech is also common in many homes. So is obscene language, which can be heard coming from the mouths of adults and children alike. (Eph. 5:3, 4) Such speech certainly reflects the spirit of the world.",
7:"As Christians, we should be exemplary in our speech whether we are communicating in person or electronically. (Jas. 1:26, 27) In examining our speech, we can ask ourselves: ‘Do I use foul language when I am provoked, perhaps when I am dealing with people who don’t know that I am one of Jehovah’s Witnesses? Do my conversations with fellow believers tend to be negative, cynical, even sarcastic? Do I speak harshly to my family members? What would they say about my speech?’",
8:"What can we do if we discern that our speech reflects the spirit of the world? We need to change more than our words. Remember what Jesus said: “Whatever comes out of the mouth comes from the heart, and those things defile a man.” (Matt. 15:18) As Jesus indicated, our speech usually reflects how we feel inside. That is why the Bible links “abusive speech” with negative emotions—such as anger, wrath, and malicious bitterness. (Eph. 4:31) If you realize that you need to put away such traits, ask Jehovah in prayer to help you to cultivate more fully “the new personality.” (Read Colossians 3:8-10.) You might also do research to find articles in our publications that offer help on this topic. Be resolved not to let the spirit of the world influence your attitude or pollute your speech.—Eph. 4:29.",
9:"The spirit of the world is evident today in the complete disregard many people have for Jehovah’s moral standards. It is common for people in the world to condone or even encourage abortion, homosexuality, and premarital sex. (Isa. 5:20) If we are not careful, the world’s spirit can gradually weaken our hatred for what is bad. (2 Cor. 11:3) We might even begin to think that the world’s viewpoint is enlightened, while the Bible’s standards are outdated. Nothing could be further from the truth! Jehovah’s ways are always for our good. They are higher than man’s ways, and they do not become outdated with the passing of time.—Isa. 48:17, 18; 55:9.",
10:"Those who want to please Jehovah must hate what he hates. (Ps. 97:10) With that in mind, we can ask ourselves: ‘Do I feel that Jehovah’s moral laws are keeping me from living as I would really like to? Does my choice of entertainment indicate that I am drawn to things that Jehovah hates? Do I wish that Jehovah would somehow adjust his standards to conform to my desires?’",
11:"What if you feel drawn to something that Jehovah hates? Do not conclude that it is impossible for you to live by Jehovah’s standards. Remember that all imperfect humans are inclined to sin. (Ps. 51:5; 103:14) However, you can choose not to act on wrong desires, not “[to carry] out the will of the flesh.” (Eph. 2:3) Also, you should refuse to dwell on wrong desires. If at some point you sense that a wrong desire has come up in your heart, immediately turn your eyes and your mind away from things that Jehovah hates. (Gen. 39:9, 12) And reflect on how such things could damage your relationship with Jehovah and with others. Be determined not to let that happen. (Eph. 5:5) With Jehovah’s help, you can learn to hate what is bad.",
12:"For many of us, the Internet plays a role in nearly every aspect of our life, including our worship. However, much of what is found on the Internet promotes the spirit of the world. For example, online pornography is widespread and can be easily accessed by adults and by children. Sexting—the practice of sending sexually explicit photos, videos, or messages—is rampant, especially among youths. There is also an abundance of online propaganda that distorts reality and misleads many. Social media posts often present the highlights of people’s lives. Such images, comments, and short videos can make us feel that we need to spend more time in recreation and travel, even at the expense of our worship.—Heb. 10:24, 25.",
13:"We need to be careful about any online activity that can consume our time or negatively affect our thinking. In that regard, we can ask ourselves: ‘How much time do I spend scrolling through online content without a specific reason for doing so?’ (Eph. 5:15, 16) ‘What kind of content do I allow myself to be exposed to? How quickly do I turn away from what is objectionable?’ (Ps. 119:37) ‘Am I quick to believe everything that I read online, or am I careful to check the facts?’—Prov. 14:15.",
14:"To guard against the spirit of the world, limit how much time you spend online and avoid looking at anything inappropriate. Also, parents should carefully monitor their children’s use of social media. (Eph. 6:4) Many researchers have found that youths who spend a lot of time on social media are more likely to be lonely, anxious, and depressed than those who do not. When you apply the practical counsel found in God’s Word, you will be able to avoid online dangers.",
15:"If you find that you have been affected by the spirit of the world, take steps to correct the situation. Consider the experience of Gloria, who learned the truth at an early age but was influenced by a desire for fame and money. She says: “I wanted to be rich. As a result, I started to neglect the meetings, and soon I didn’t want to be a Witness anymore.” In time, Gloria realized that her goals were shaped by the spirit of the world. What did she do? She says: “I increased my time in personal Bible study and prayer, and I cut off association with people who were not serving Jehovah. Now I’m rich with spiritual blessings. And I’m happy to know that Jehovah, not Satan’s world, is influencing my life.”",
16:"Consider also the experience of Robert. Because of the bad influence of schoolmates and unwholesome entertainment, Robert’s world became marked by smoking, drinking, and homosexuality. He says: “I felt that I had freedom to do as I wanted.” In time, however, Robert realized that he was not free at all; he had merely become a slave to the world. (2 Pet. 2:19) What did he do? Robert relates: “I have surrounded myself with people who love Jehovah. I have made changes in the way I carry myself, in the way I dress and groom myself, and even in the way I speak.” How does Robert feel now? He says: “I wake up every day aware that I have a clean life—much different from the life I had before. This is a blessing that makes me feel truly rich.”",
17:"What have we considered in this article? Clearly, we must reject the spirit of this world. That includes shunning unwholesome speech, rejecting immoral conduct, and avoiding online dangers. Although the spirit of this world is powerful, do not despair. You can resist its influence. After all, Jehovah is far more powerful than Satan and his wicked world. (Read 1 John 4:4.) Furthermore, Jehovah will provide you with his holy spirit—the most powerful force in the universe—to help you avoid this world’s influence. (Luke 11:13) May we all be determined to continue “walking by [God’s] spirit” and guard against the spirit of the world!—Gal. 5:16."
};
const easy={
1:"Satan rules this world. He fights hard against Jesus’ followers. Satan is not everywhere at once, but the spirit of the world he spreads is everywhere. Many people follow it without even knowing.",
2:"Many of us used to act like the world. But when we learned the truth, we said no to the world’s ways. That shows we want Jehovah to back us up. Good job, Jehovah’s people!",
3:"But we must be careful. The world tries to pull us in, often in sneaky ways. Some who fought hard later got pulled in. This article will help us stay safe.",
4:"“The spirit of the world” is the way people who are not God’s friends think and act. They are often selfish, and many reject Jehovah’s rules. They do what the nations want, not what the Creator wants.",
5:"Satan uses the spirit of the world to fool people. Paul said it is like “the air.” Like dirty, polluted air, it is harmful, but it is easy to breathe in. And it is everywhere!",
6:"The Bible said people in the last days would be boastful, proud, and stubborn. You can hear it in how they talk: arguing, mean words at home, and bad words, even from children.",
7:"Christians use good words, in person and when they type or text. Ask yourself: ‘Do I use bad words when I get upset? Are my talks with friends negative? Do I speak harshly to my family? What would they say about how I talk?’",
8:"Jesus said what comes out of the mouth comes from the heart. So to change our words, we change how we feel inside. Ask Jehovah in prayer to help you put on “the new personality.” Don’t let the world spoil your words.",
9:"Many people don’t care about Jehovah’s rules for what is right and wrong. Some even say bad is good. If we are not careful, the world can slowly change how we think. But Jehovah’s ways are always good for us, and they never get old.",
10:"If we love Jehovah, we hate what he hates. Ask yourself: ‘Do Jehovah’s rules feel like they keep me from fun? Do my shows and games show I like things Jehovah hates? Do I wish Jehovah would change his rules for me?’",
11:"Everyone is imperfect, so sometimes we want wrong things. Don’t give up! You can choose not to do them. Turn your eyes and mind away fast, like Joseph ran away from doing wrong. With Jehovah’s help, you can hate what is bad.",
12:"We use the Internet for many things, even our worship. But much on the Internet shows the spirit of the world. Some things online are not true and fool people. Pictures of fun trips can make us want to play more than worship.",
13:"Be careful online. Ask yourself: ‘How much time do I spend scrolling for no reason? What do I look at? How fast do I turn away from bad things? Do I believe everything I read, or do I check the facts?’",
14:"To stay safe, limit your time online and don’t look at anything bad. Parents should watch how their children use social media. Kids who spend a lot of time on it are often lonely and sad. God’s Word helps us stay safe.",
15:"Gloria learned the truth when she was young, but she wanted to be rich and famous. She stopped going to meetings. Then she studied the Bible more, prayed more, and stopped spending time with people who did not serve Jehovah. Now she says she is rich with spiritual blessings!",
16:"Bad friends at school and bad shows led Robert to make bad choices. He thought he was free, but he was really a slave to the world. He chose friends who love Jehovah and changed how he dresses and how he talks. Now he has a clean life and feels truly rich.",
17:"We say no to the world’s spirit in our words, how we act, and how we use the Internet. Don’t give up! Jehovah is far more powerful than Satan. He gives his holy spirit to help us. Let’s keep walking by God’s spirit!"
};
// Questions are keyed by the last paragraph of each printed question (¶2–3 → 3).
// The review question uses the 'review' key (sunday/index.html reads questions.review when present, else 19).
const questions={
1:"How does Satan use the spirit of the world? (1 John 2:15, 16)",
3:"(a) How do Jehovah’s people differ from those who yield to “the spirit of the world”? (b) Of what danger do we need to be aware?",
4:"What is “the spirit of the world,” and how is it manifest today?",
5:"In what way is the world’s spirit like “the air”? (Ephesians 2:1, 2) (See also picture.)",
6:"How is the spirit of the world evident in people’s speech?",
7:"How can we examine our speech?",
8:"How can we shun unwholesome speech? (Colossians 3:8-10)",
9:"How is the world’s spirit evident in the way people view Jehovah’s moral standards?",
10:"How can we examine our view of the things that Jehovah hates?",
11:"How can we learn to hate the things that Jehovah hates?",
12:"How is the world’s spirit reflected on the Internet?",
13:"How can we evaluate our use of the Internet?",
14:"How can we avoid online dangers?",
15:"What do you learn from Gloria’s experience? (See also picture.)",
16:"What does Robert’s experience teach you?",
17:"Why can you be certain that you can resist the spirit of this world? (1 John 4:4)",
review:"How would you answer? How can we guard against “the spirit of the world” with respect to: our speech? our view of immoral conduct? our use of the Internet?"
};
const units=[
{id:'u1',game:'w-01',pts:5,ps:[1],verse:"“Everything in the world . . . does not originate with the Father.” — 1 John 2:16",activity:{type:'iframe',prompt:"Satan’s sneaky spirit."}},
{id:'u2',game:'w-02',pts:6,ps:[2, 3],verse:"“Draw close to God, and he will draw close to you.” — James 4:8",activity:{type:'iframe',prompt:"We said no to the world."}},
{id:'u3',game:'w-03',pts:5,ps:[4],activity:{type:'iframe',prompt:"What is the spirit of the world?"}},
{id:'u4',game:'w-04',pts:5,ps:[5],verse:"“The ruler of the authority of the air, the spirit that is now at work.” — Ephesians 2:2",activity:{type:'iframe',prompt:"It is like the air."}},
{id:'u5',game:'w-05',pts:5,ps:[6],activity:{type:'iframe',prompt:"How people talk."}},
{id:'u6',game:'w-06',pts:5,ps:[7],activity:{type:'iframe',prompt:"Check my words."}},
{id:'u7',game:'w-07',pts:6,ps:[8],verse:"“Whatever comes out of the mouth comes from the heart.” — Matthew 15:18",activity:{type:'iframe',prompt:"Words come from the heart."}},
{id:'u8',game:'w-08',pts:6,ps:[9],verse:"“As the heavens are higher than the earth, So my ways are higher than your ways.” — Isaiah 55:9",activity:{type:'iframe',prompt:"Jehovah’s ways are best."}},
{id:'u9',game:'w-09',pts:5,ps:[10],verse:"“O you who love Jehovah, hate what is bad.” — Psalm 97:10",activity:{type:'iframe',prompt:"Hate what is bad."}},
{id:'u10',game:'w-10',pts:5,ps:[11],activity:{type:'iframe',prompt:"Turn away fast."}},
{id:'u11',game:'w-11',pts:5,ps:[12],activity:{type:'iframe',prompt:"Be careful online."}},
{id:'u12',game:'w-12',pts:5,ps:[13],verse:"“Turn my eyes away from looking at what is worthless.” — Psalm 119:37",activity:{type:'iframe',prompt:"Check my screen time."}},
{id:'u13',game:'w-13',pts:5,ps:[14],activity:{type:'iframe',prompt:"Stay safe online."}},
{id:'u14',game:'w-14',pts:6,ps:[15],img:'wt-pages/p30.jpg',cap:"What can you do to resist the spirit of the world?",activity:{type:'iframe',prompt:"Gloria’s choice."}},
{id:'u15',game:'w-15',pts:5,ps:[16],activity:{type:'iframe',prompt:"Robert found real freedom."}},
{id:'u16',game:'w-16',pts:6,ps:[17],verse:"“The one who is in union with you is greater than the one who is in union with the world.” — 1 John 4:4",activity:{type:'iframe',prompt:"Jehovah is greater!"}},
{id:'u17',game:'w-17',pts:2,ps:[17],review:1,activity:{type:'iframe',prompt:"Tap a card, then tap the question it answers."}}
];
return {meta,wtPage,pTexts,easy,questions,units};
})();
