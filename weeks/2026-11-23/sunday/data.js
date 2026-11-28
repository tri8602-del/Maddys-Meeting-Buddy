/* ============================================================
   SUNDAY WATCHTOWER week pack — Nov 23–29, 2026.
   The Watchtower (Study), September 2026, “How the Priesthood Reveals Jehovah’s Love” (pp. 20–25).
   Source: https://wol.jw.org/en/wol/d/r1/lp-e/2026565
   Loaded by sunday/index.html. Paths here (wt, unit img, games/) are
   relative to THIS folder. See README "Weekly update".
   ============================================================ */
self.SUNDAY_WEEK=(function(){
const meta={
  id:'2026-11-29',                 // the Sunday date; Sunday progress is saved per id
  range:'Nov 23–29 · 2026',
  title:'How the Priesthood Reveals Jehovah’s Love',
  short:'The Priesthood',
  theme:'“Every high priest taken from among men is appointed in their behalf.” — Hebrews 5:1',
  wt:'w_E_202609.pdf',             // Watchtower issue PDF in this folder (Page button)
  songOpen:107, songOpenTitle:'The Divine Pattern of Love',
  songClose:16, songCloseTitle:'Praise Jah for His Son, the Anointed',
  chestCode:'bridge',              // Secret chest code Brutus whispers on the Sunday finish screen
  chestItem:'pattern-bridges',     // the THEME_SHOP item that code unlocks (“Bridge of love” wall), so the finish screen knows if it is open
  about:'This week: the priesthood. Sin made a big gap between people and God. Jehovah gave priests, and now Jesus our High Priest, to help us come close to him. That shows how much Jehovah loves us!'
};
// Paragraph number -> PDF page in meta.wt (article is pp. 20–25)
function wtPage(p){return p<=3?20:p<=6?21:p<=11?22:p<=13?23:p<=17?24:25}
const pTexts={
1:"HELP! All humans need it whether they know it or not. In fact, their need is desperate. Why? In a word, sin. Because of inherited sin, mankind as a whole is alienated from God. (Eph. 2:12; Col. 1:21) In a sense, sin creates a chasm that separates humans from God, and man cannot cross that gap by himself. Without help, we could never find true meaning in life. We would have no hope for the future. What help has Jehovah provided?",
2:"To save us from our sinful state, Jehovah has made a remarkable arrangement—that of a priesthood. He did so for the ancient nation of Israel and later for the Christian congregation. That arrangement is still in effect today. In this article, we will discuss how the priesthood arrangement proved to be a blessing for men and women in ancient times. We will also learn how we can benefit from the priesthood arrangement that is now in effect and how we will continue to do so in the future. And finally, we will see how the priesthood reveals Jehovah’s deep love for us.",
3:"Under inspiration, the apostle Paul explained why Jehovah provided a priesthood for the nation of Israel. (Read Hebrews 5:1.) Jehovah wanted to help them draw closer to him. The high priest was the one whom Jehovah appointed in behalf of men “over the things relating to God.” Priests helped sincere worshippers to approach God acceptably, to bridge the gap between God and man.",
4:"How did the priests of Israel help worshippers to approach Jehovah and serve him acceptably? In two important ways. First, priests represented God before man by serving as teachers. How so? Malachi 2:7 says: “The lips of a priest should safeguard knowledge, and people should seek the law from his mouth, because he is the messenger of Jehovah of armies.” So the priests had the assignment to teach the Law of Moses to the people of Israel, helping them to understand it and to live by it. As an example, in Nehemiah’s day, 13 different Levites assisted priest Ezra to explain the Law to the people. They put meaning into it and helped the people to understand what was read. In this way, the Israelites were able to apply God’s laws in their lives and thereby draw closer to him.—Neh. 8:2, 3, 6-8.",
5:"Second, priests represented man before God. The priests did this by offering sacrifices in behalf of the people. The Israelites were well-aware of their daily errors and failings. They knew that they needed to have their sins wiped away. (Ps. 51:9) The priests and the sacrifices helped make that possible. What a relief it was for repentant Israelites to know that their sins had been forgiven! Through the priesthood arrangement, we see Jehovah’s love, compassion, and interest in the well-being of his people and, ultimately, in their salvation.",
6:"Jehovah has always wanted a peaceful relationship with his obedient worshippers. In patriarchal times, long before the nation of Israel was formed, it was common for the family head to offer sacrifices for himself and his family. For example, after leaving the ark, Noah offered up sacrifices of thanksgiving. (Gen. 8:20) Abraham built altars in order to make sacrifices to Jehovah. (Gen. 12:7, 8) And Job offered burnt sacrifices in behalf of his children. (Job 1:5) That explains why the Bible speaks of priests even before the Levitical priesthood was established. Jehovah told the Israelites: “Let the priests [the family heads] who regularly come near to Jehovah sanctify themselves, so that Jehovah may not strike them.”—Ex. 19:22.",
7:"The first person specifically called a priest in the Scriptures was Melchizedek. (Gen. 14:18) He was not only a priest but also a king. Jehovah later promised that the Messiah would be both a king and a priest, as Melchizedek was. But the Messiah’s rule would benefit mankind forever.—Ps. 110:4; Heb. 7:17.",
8:"In time, Jehovah formed the nation of Israel and gave them the Mosaic Law, which included instructions regarding the priesthood. Moses’ brother, Aaron, and his descendants were assigned to serve as priests. (Ex. 40:12-15) With the assistance of the Levites, the priests would offer sacrifices in behalf of the nation and of individual Israelites. Jehovah gave specific guidelines regarding the types of offerings to be given, the purpose of the offerings, and how they were to be presented. This arrangement provided a foretaste of what was to come.",
9:"At his baptism, Jesus became the High Priest serving in Jehovah’s great spiritual temple. (Heb. 8:1) Jesus later gave up his perfect human life to atone completely for man’s sins. His sacrifice was far superior to the animal sacrifices offered by the priests of Israel. Jesus continues to serve in this priestly capacity, appearing before God on our behalf. (Heb. 9:24) Under God’s Kingdom arrangement, 144,000 anointed ones will serve alongside our High Priest, Jesus, as kings and priests. (1 Pet. 1:3, 4; 2:9) Once resurrected to heaven, they will work along with God and Christ to bring obedient mankind to perfection and make the earth a paradise. How we look forward to seeing their work completed!",
10:"As we have seen, Jehovah has arranged for man to benefit from priestly services throughout much of history. The many sacrifices the priests offered reminded faithful Israelites of their need for a ransom. Jehovah will continue to use a priesthood throughout the Thousand Year Reign of Christ until man is brought to perfection and no longer needs priestly services. How does learning about this arrangement draw us closer to Jehovah? Consider a few ways.",
11:"The priesthood reflects Jehovah’s desire to have a close, personal relationship with his servants. Even though sin has created a gulf between mankind and Jehovah, he is determined to close that gap forever. Jehovah wants us to be able to approach him, gain his favor, have a warm personal relationship with him, and be saved. (2 Cor. 5:18) Jehovah realizes that our sinful state is something that we inherited through no fault of our own. He mercifully reaches out to us, helping each one to gain an approved standing before him. Does that not move you to love him even more?",
12:"Jesus too wants us to enjoy a meaningful relationship with Jehovah. As High Priest, Christ acts as “a helper with the Father.” (1 John 2:1; read Hebrews 7:25.) What factors might Jesus consider as he pleads for you? Perhaps he will take note of how your background, upbringing, health, and emotional makeup affect you. He might consider your fine qualities and deeds as well as your record of faithful service. Because Jesus can read the heart, he will no doubt reflect on your constant prayers for forgiveness and your sincere efforts to improve. We can be certain that Christ’s pleadings for us are well-received by Jehovah, who is compassionate and ready to forgive. (Ps. 86:5) Indeed, Jehovah is the one who provided Jesus to be our advocate.",
13:"The priesthood assures us that Jehovah wants to have open communication with us. (Read Hebrews 4:16.) Because of the services of the great High Priest, Jesus, we can speak to Jehovah freely in prayer. Jehovah is pleased to hear us when we approach him. In doing so, we show that we trust in him and rely on him. At times, we may not know exactly how to express ourselves. We may be in such distress that we do not know what to pray for. (Rom. 8:26) Still, Jehovah listens, understands, and responds. We should not hesitate to share any concern with our loving, compassionate heavenly Father.",
14:"The priesthood shows that Jehovah wants us to have life. (Ezek. 33:11) The animal sacrifices offered in ancient times did not completely atone for the sins of God’s worshippers. (Heb. 7:19) However, those sacrifices pointed to the perfect sacrifice of Christ Jesus. His sacrifice makes true forgiveness possible. It opens up the way for obedient humans to have everlasting life. How grateful we are that Jehovah took the initiative to arrange for our salvation!—1 John 4:10.",
15:"We see Jehovah’s love in his choice of individuals who will serve as priests. Like their Master, the anointed must prove faithful even to death. (Phil. 2:8; Rev. 2:10) Their loyalty to Jehovah must be proved beyond all doubt. Thus, we can trust that they will lovingly apply the benefits of the ransom sacrifice, which will help us to overcome sin and grow to perfection. That remarkable work will continue throughout Christ’s Thousand Year Reign until Jehovah’s purpose with regard to the earth and the healing of mankind has been accomplished.—Rev. 22:1, 2.",
16:"Christ, our High Priest, is sympathetic to our challenges and experiences because he himself lived as a human on earth. (Read Hebrews 4:15.) Consider: Do you feel tired at times? Jesus did too. (John 4:6) Have you felt the effects of hunger and thirst? Jesus knows what that feels like. (Matt. 4:2; John 19:28) Do you face opposition and ridicule for your faith? Jesus did too. (Isa. 50:6; John 15:20) Have you lost a loved one in death? Jesus lost his friend Lazarus and apparently his stepfather, Joseph. We can rest assured that our High Priest, Jesus, will care for us with understanding and empathy that come from experience.",
17:"The 144,000 will have fellow feeling and insight as they help Jesus lift mankind to perfection. They were once imperfect and sinful as men or women on earth. They know what it feels like to make mistakes and to struggle with guilt. They understand what it is like to suffer from health problems, both physical and emotional. They come from a variety of backgrounds, races, cultures, time periods, and personal circumstances. Whatever your life experience has been, someone from among the 144,000 can relate.",
18:"All that we have learned about the priesthood teaches us that love, mercy, compassion, and fellow feeling are aspects of Jehovah’s personality. Satan is our constant accuser; Jehovah is not. (Rev. 12:10) We have considered in this study that Jehovah has done much to draw us to him and to pave the way for us to feel assured of his approval and friendship. Does that not draw you closer to Jehovah? Does it not make it easier to accept his love and forgiveness?",
19:"Our study of the priesthood also assures us that even when we feel unworthy because of our sins, we can trust that Jehovah understands our struggle. He knows that we are made of dust. (Ps. 103:14) Nonetheless, he continues to see past our sins and focuses on the good in us and on our potential for improvement. When our sins and mistakes are all we can see, we need to remember that Jehovah “is greater than our hearts and knows all things.”—1 John 3:20.",
20:"As we have seen, Jehovah has provided the priesthood so that we can worship him acceptably. It is his heartfelt desire that we do so. Thanks to the gift of the priesthood, the gap between Jehovah and his imperfect but faithful worshippers has been closed. We may thus do as Hebrews 4:16 encourages: “Let us, then, approach the throne of undeserved kindness with freeness of speech, so that we may receive mercy and find undeserved kindness to help us at the right time.”"
};
const easy={
1:"Everyone needs help, because of sin. Sin is like a big, deep gap between people and God. We can’t cross it by ourselves. Jehovah gives us the help we need.",
2:"To save us from sin, Jehovah made a wonderful arrangement: priests! He gave priests to Israel long ago, and later to the Christian congregation. The priesthood shows how much Jehovah loves us.",
3:"Paul said Jehovah gave Israel priests to help people come close to him. A priest helped people worship God the right way. The priesthood is like a bridge over the gap.",
4:"Priests were teachers. They taught Jehovah’s Law and helped people understand it. In Nehemiah’s day, 13 Levites helped the priest Ezra explain the Law, so people could obey it and get closer to Jehovah.",
5:"Priests also offered sacrifices for the people, so their sins could be forgiven. What a relief that was! This shows Jehovah’s love and his care for his people.",
6:"Long before Israel, the family head offered sacrifices for his family. Noah offered thank-you sacrifices after the ark. Abraham built altars. Job offered sacrifices for his children.",
7:"Melchizedek was the first person the Bible calls a priest. He was a king too! Jesus, the Messiah, is also both a King and a Priest, and his rule will help people forever.",
8:"Jehovah gave Israel the Law. Aaron, Moses’ brother, and his family served as priests. The Levites helped them offer sacrifices. Jehovah gave clear rules about the offerings.",
9:"Jesus became the High Priest when he was baptized. He gave his perfect life for our sins. That is much better than animal sacrifices. 144,000 anointed ones will serve with Jesus as kings and priests and help make the earth a paradise.",
10:"The sacrifices reminded people that they needed a ransom. Jehovah will use priests during Jesus’ Thousand Year Reign until people become perfect. Learning about this draws us close to Jehovah.",
11:"Jehovah wants to be close to us, like a warm friend. Sin made a gap, but he will close it forever. He knows we were born with sin, so he kindly reaches out to help us.",
12:"Jesus is “a helper with the Father.” He speaks to Jehovah for us. He sees the good things we do, our prayers for forgiveness, and how we try to do better. And Jehovah is ready to forgive.",
13:"Because of Jesus, we can talk to Jehovah freely in prayer. Jehovah is happy to hear us. Even when we don’t know what to say, he listens and understands. We can tell him any worry.",
14:"Jehovah wants us to live! Animal sacrifices could not take sin away completely. Jesus’ perfect sacrifice makes true forgiveness possible and opens the way to life forever.",
15:"Jehovah chooses priests who stay faithful, even to death. Their loyalty is proved. We can trust them to help us overcome sin and become perfect during the Thousand Year Reign.",
16:"Jesus lived on earth, so he knows how we feel. He got tired, hungry, and thirsty. People made fun of him. His friend Lazarus died. Jesus cares for us with understanding.",
17:"The 144,000 once lived on earth too. They know what mistakes and sickness feel like. They come from many places and backgrounds, so someone among them can understand you.",
18:"The priesthood teaches us that Jehovah is loving, merciful, and full of compassion. Satan accuses us, but Jehovah does not. Jehovah wants to be our Friend.",
19:"Jehovah knows we are made of dust. He looks past our mistakes and sees the good in us and how we can improve. Jehovah “is greater than our hearts and knows all things.”",
20:"Thanks to the priesthood, the gap between Jehovah and his faithful worshippers has been closed! We can come to Jehovah in prayer and ask for his mercy and help."
};
// Questions are keyed by the last paragraph of each printed question. This article has a ¶19,
// so the review question uses the 'review' key (sunday/index.html reads questions.review when present, else 19).
const questions={
1:"Why is mankind in dire need of help?",
2:"What will we consider in this article?",
3:"According to Hebrews 5:1, in what way does the priesthood help sincere worshippers? (See also picture.)",
4:"How did the priests of Israel represent God before man?",
5:"How did the priests of Israel represent man before God, and what does that teach us about Jehovah?",
6:"In patriarchal times, what role did a family head have that was similar to that of a priest?",
7:"Who was Melchizedek, and how did he prefigure the Messiah?",
8:"How was the priesthood organized under the Mosaic Law?",
10:"Who will serve as priests along with Jesus during the Thousand Year Reign?",
11:"How does the priesthood reflect Jehovah’s desire to have a close relationship with mankind?",
12:"Why is it encouraging that Jesus, the High Priest, pleads on our behalf? (Hebrews 7:25) (See also picture.)",
13:"According to Hebrews 4:16, what additional blessing does the priesthood offer, and why is that so helpful?",
14:"How does the sacrifice of Jesus reflect Jehovah’s interest in our eternal salvation?",
15:"How is Jehovah’s love seen in his choice of individuals who will serve as priests in the Kingdom?",
16:"How does Hebrews 4:15 indicate that Jesus is uniquely qualified to serve as High Priest for us?",
17:"Why can we be sure that the anointed will have fellow feeling and insight as they help mankind?",
18:"What does the priesthood teach us about Jehovah’s personality, and how does that make you feel about him?",
19:"How does the priesthood assure us that Jehovah understands the struggle we face?",
20:"Why are you thankful for the priesthood, and what are you determined to do?",
review:"How would you answer? In what way does the priesthood help man to worship God acceptably? How has Jehovah used the priesthood throughout the centuries? How does the provision of the priesthood draw you closer to Jehovah?"
};
const units=[
{id:'u1',game:'w-01',pts:5,ps:[1],activity:{type:'iframe',prompt:"Sin made a gap. We need help."}},
{id:'u2',game:'w-02',pts:5,ps:[2],activity:{type:'iframe',prompt:"Jehovah gave us priests."}},
{id:'u3',game:'w-03',pts:6,ps:[3],img:'wt-pages/p21.jpg',cap:"Sin created a divide; the priesthood bridges it",verse:"“Every high priest taken from among men is appointed in their behalf.” — Hebrews 5:1",activity:{type:'iframe',prompt:"The priesthood is like a bridge."}},
{id:'u4',game:'w-04',pts:5,ps:[4],verse:"“The lips of a priest should safeguard knowledge.” — Malachi 2:7",activity:{type:'iframe',prompt:"Priests were teachers."}},
{id:'u5',game:'w-05',pts:5,ps:[5],activity:{type:'iframe',prompt:"Priests offered sacrifices."}},
{id:'u6',game:'w-06',pts:5,ps:[6],activity:{type:'iframe',prompt:"Family heads offered sacrifices."}},
{id:'u7',game:'w-07',pts:5,ps:[7],verse:"“You are a priest forever in the manner of Melchizedek!” — Psalm 110:4",activity:{type:'iframe',prompt:"A king and a priest."}},
{id:'u8',game:'w-08',pts:5,ps:[8],activity:{type:'iframe',prompt:"Aaron and the Levites."}},
{id:'u9',game:'w-09',pts:6,ps:[9, 10],activity:{type:'iframe',prompt:"Jesus is our High Priest."}},
{id:'u10',game:'w-10',pts:5,ps:[11],activity:{type:'iframe',prompt:"Jehovah wants to be close to us."}},
{id:'u11',game:'w-11',pts:6,ps:[12],img:'wt-pages/p23.jpg',cap:"Our High Priest, Jesus, takes into account our good motives, fine deeds, requests for forgiveness, and efforts to improve",verse:"“He is always alive to plead for them.” — Hebrews 7:25",activity:{type:'iframe',prompt:"Jesus speaks to Jehovah for us."}},
{id:'u12',game:'w-12',pts:5,ps:[13],verse:"“Let us, then, approach the throne of undeserved kindness with freeness of speech.” — Hebrews 4:16",activity:{type:'iframe',prompt:"We can pray freely."}},
{id:'u13',game:'w-13',pts:5,ps:[14],activity:{type:'iframe',prompt:"Jehovah wants us to live."}},
{id:'u14',game:'w-14',pts:5,ps:[15],activity:{type:'iframe',prompt:"Jehovah chooses faithful priests."}},
{id:'u15',game:'w-15',pts:5,ps:[16],verse:"“We have one who has been tested in all respects as we are, but without sin.” — Hebrews 4:15",activity:{type:'iframe',prompt:"Jesus understands how we feel."}},
{id:'u16',game:'w-16',pts:5,ps:[17],activity:{type:'iframe',prompt:"The 144,000 understand us too."}},
{id:'u17',game:'w-17',pts:5,ps:[18],activity:{type:'iframe',prompt:"What is Jehovah like?"}},
{id:'u18',game:'w-18',pts:5,ps:[19],verse:"“He well knows how we are formed, remembering that we are dust.” — Psalm 103:14",activity:{type:'iframe',prompt:"Jehovah sees the good in us."}},
{id:'u19',game:'w-19',pts:5,ps:[20],activity:{type:'iframe',prompt:"The gap is closed!"}},
{id:'u20',game:'w-20',pts:2,ps:[20],review:1,activity:{type:'iframe',prompt:"Tap a card, then tap the question it answers."}}
];
return {meta,wtPage,pTexts,easy,questions,units};
})();
