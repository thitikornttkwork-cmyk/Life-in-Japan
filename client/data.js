const P=(r,j,th,en)=>({r,j,th,en});
const NPC=[
{id:"hana",x:1.7,z:1.5,site:"駅 · Station",name:"花 — Hana",role:["เจ้าหน้าที่สถานี","Station attendant"],color:"#d7a5bb",hair:"#4e3336",icon:"花",task:["คุยกับฮานะที่สถานี","Speak to Hana at the station"],q:P("さくらまちへ ようこそ。どこへ いきますか？","桜町へようこそ。どこへ行きますか？","ยินดีต้อนรับสู่เมืองซากุระ คุณจะไปไหน?","Welcome to Sakura Town. Where are you going?"),choices:[P("がっこうへ いきます。","学校へ行きます。","จะไปโรงเรียน","I'm going to school."),P("おちゃを のみます。","お茶を飲みます。","ดื่มชา","I drink tea."),P("ねこが います。","猫がいます。","มีแมวอยู่","There is a cat.")],correct:0,after:P("がっこうは この みちの さきです。","学校はこの道の先です。","โรงเรียนอยู่ข้างหน้าตามถนนนี้","The school is down this road.")},
{id:"aoi",x:-2.5,z:12,site:"学校 · School",name:"葵 — Aoi",role:["เพื่อนร่วมชั้น","Classmate"],color:"#507d9e",hair:"#302c37",icon:"葵",task:["เดินไปหาอาโออิที่โรงเรียน","Find Aoi near the school"],q:P("はじめまして。おなまえは なんですか？","初めまして。お名前は何ですか？","ยินดีที่ได้รู้จัก คุณชื่ออะไร?","Nice to meet you. What's your name?"),choices:[P("じゅうにじです。","十二時です。","เที่ยงตรง","It's twelve o'clock."),P("わたしは そらです。","私は空です。","ฉันชื่อโซระ","I'm Sora."),P("みずです。","水です。","เป็นน้ำ","It's water.")],correct:1,after:P("よろしく おねがいします。","よろしくお願いします。","ฝากเนื้อฝากตัวด้วยนะ","It's a pleasure to meet you.")},
{id:"ren",x:2.6,z:22,site:"コンビニ · Store",name:"蓮 — Ren",role:["พนักงานร้าน","Shop assistant"],color:"#65937b",hair:"#3a3030",icon:"蓮",task:["แวะร้านสะดวกซื้อของเร็น","Visit Ren at the convenience store"],q:P("いらっしゃいませ。なにを さがしていますか？","いらっしゃいませ。何を探していますか？","ยินดีต้อนรับ กำลังหาอะไรอยู่?","Welcome! What are you looking for?"),choices:[P("きのう ねました。","昨日寝ました。","เมื่อวานนอนหลับ","I slept yesterday."),P("がくせいです。","学生です。","เป็นนักเรียน","I'm a student."),P("みずを さがしています。","水を探しています。","กำลังหาน้ำดื่ม","I'm looking for water.")],correct:2,after:P("みずは あそこに あります。","水はあそこにあります。","น้ำอยู่ตรงโน้น","Water is over there.")},
{id:"mei",x:-2.5,z:33,site:"図書館 · Library",name:"芽衣 — Mei",role:["บรรณารักษ์","Librarian"],color:"#ae8a61",hair:"#493a34",icon:"芽",task:["ไปห้องสมุดและพบเมอิ","Meet Mei at the library"],q:P("どんな ほんを よみたいですか？","どんな本を読みたいですか？","อยากอ่านหนังสือประเภทไหน?","What kind of book would you like to read?"),choices:[P("にほんごの ほんを よみたいです。","日本語の本を読みたいです。","อยากอ่านหนังสือภาษาญี่ปุ่น","I'd like to read a Japanese book."),P("ろくじに おきます。","六時に起きます。","ตื่นตอนหกโมง","I wake up at six."),P("えきは ちかいです。","駅は近いです。","สถานีอยู่ใกล้","The station is nearby.")],correct:0,after:P("この ほんは やさしいですよ。","この本は易しいですよ。","หนังสือเล่มนี้อ่านง่ายนะ","This book is easy to read.")},
{id:"yui",x:2,z:43,site:"公園 · Park",name:"結衣 — Yui",role:["เพื่อนในเมือง","Town friend"],color:"#cf8784",hair:"#593838",icon:"結",task:["ไปสวนซากุระ พบยูอิ","Meet Yui at Sakura Park"],q:P("あした なにを したいですか？","明日何をしたいですか？","พรุ่งนี้อยากทำอะไร?","What would you like to do tomorrow?"),choices:[P("まつりに いきたいです。","祭りに行きたいです。","อยากไปงานเทศกาล","I'd like to go to the festival."),P("としょかんで べんきょうしたいです。","図書館で勉強したいです。","อยากเรียนที่ห้องสมุด","I'd like to study at the library."),P("こうえんで ゆっくり したいです。","公園でゆっくりしたいです。","อยากพักผ่อนในสวน","I'd like to relax in the park.")],correct:null,afters:[P("いっしょに まつりへ いきましょう！","一緒に祭りへ行きましょう！","ไปงานเทศกาลด้วยกันเถอะ!","Let's go to the festival together!"),P("じゃあ、としょかんで あいましょう。","じゃあ、図書館で会いましょう。","งั้นเจอกันที่ห้องสมุดนะ","Then let's meet at the library."),P("いいですね。さくらを みましょう。","いいですね。桜を見ましょう。","ดีเลย ไปชมซากุระกัน","Sounds good. Let's look at the cherry blossoms.")]},
{id:"taro",x:-2.2,z:52,site:"祭り · Festival",name:"太郎 — Taro",role:["เจ้าของร้านเทศกาล","Festival vendor"],color:"#884960",hair:"#363034",icon:"太",task:["ไปงานเทศกาล พบคุณทาโร่","Find Taro at the festival"],q:P("なんこ ほしいですか？","何個欲しいですか？","ต้องการกี่ชิ้น?","How many would you like?"),choices:[P("おいしいです。","おいしいです。","อร่อย","It's delicious."),P("ふたつ おねがいします。","二つお願いします。","ขอสองชิ้นครับ/ค่ะ","Two, please."),P("きれいです。","きれいです。","สวย","It's beautiful.")],correct:1,after:P("ありがとうございます。また きてくださいね。","ありがとうございます。また来てくださいね。","ขอบคุณครับ/ค่ะ แวะมาอีกนะ","Thank you! Please come again.")}];
const originalVocabulary=[
["N5","みず","水","น้ำ","water","みずを のみます。","水を飲みます。","ดื่มน้ำ","I drink water."],
["N5","がっこう","学校","โรงเรียน","school","がっこうへ いきます。","学校へ行きます。","ไปโรงเรียน","I go to school."],
["N5","たべる","食べる","กิน","to eat","ごはんを たべます。","ご飯を食べます。","กินข้าว","I eat a meal."],
["N5","のむ","飲む","ดื่ม","to drink","おちゃを のみます。","お茶を飲みます。","ดื่มชา","I drink tea."],
["N5","ほん","本","หนังสือ","book","ほんを よみます。","本を読みます。","อ่านหนังสือ","I read a book."],
["N5","よむ","読む","อ่าน","to read","しんぶんを よみます。","新聞を読みます。","อ่านหนังสือพิมพ์","I read a newspaper."],
["N5","いく","行く","ไป","to go","えきへ いきます。","駅へ行きます。","ไปสถานี","I go to the station."],
["N5","くる","来る","มา","to come","ともだちが きます。","友達が来ます。","เพื่อนมา","A friend comes."],
["N5","えき","駅","สถานี","station","えきは どこですか？","駅はどこですか？","สถานีอยู่ที่ไหน?","Where is the station?"],
["N5","ともだち","友達","เพื่อน","friend","ともだちに あいます。","友達に会います。","พบเพื่อน","I meet a friend."],
["N5","ねこ","猫","แมว","cat","ねこが います。","猫がいます。","มีแมวอยู่","There is a cat."],
["N5","いぬ","犬","สุนัข","dog","いぬが すきです。","犬が好きです。","ชอบสุนัข","I like dogs."],
["N5","おちゃ","お茶","ชา","tea","おちゃを ください。","お茶をください。","ขอชาหน่อย","Tea, please."],
["N5","あした","明日","พรุ่งนี้","tomorrow","あした あいましょう。","明日会いましょう。","เจอกันพรุ่งนี้นะ","Let's meet tomorrow."],
["N5","きのう","昨日","เมื่อวาน","yesterday","きのう べんきょうしました。","昨日勉強しました。","เมื่อวานเรียนหนังสือ","I studied yesterday."],
["N5","きょう","今日","วันนี้","today","きょうは やすみです。","今日は休みです。","วันนี้เป็นวันหยุด","Today is a day off."],
["N5","なまえ","名前","ชื่อ","name","おなまえは なんですか？","お名前は何ですか？","คุณชื่ออะไร?","What is your name?"],
["N5","みる","見る","ดู","to see","えいがを みます。","映画を見ます。","ดูหนัง","I watch a movie."],
["N5","おきる","起きる","ตื่น","to wake up","あさ ろくじに おきます。","朝六時に起きます。","ตื่นหกโมงเช้า","I wake up at six."],
["N5","ねる","寝る","นอน","to sleep","よる じゅうじに ねます。","夜十時に寝ます。","นอนสี่ทุ่ม","I go to bed at ten."],
["N5","やすい","安い","ราคาถูก","cheap","この ほんは やすいです。","この本は安いです。","หนังสือเล่มนี้ราคาถูก","This book is cheap."],
["N5","おいしい","美味しい","อร่อย","delicious","この パンは おいしいです。","このパンは美味しいです。","ขนมปังนี้อร่อย","This bread is delicious."],
["N5","かう","買う","ซื้อ","to buy","りんごを かいます。","りんごを買います。","ซื้อแอปเปิล","I buy an apple."],
["N5","こうえん","公園","สวนสาธารณะ","park","こうえんで あそびます。","公園で遊びます。","เล่นในสวน","I play in the park."],
["N5","としょかん","図書館","ห้องสมุด","library","としょかんで ほんを よみます。","図書館で本を読みます。","อ่านหนังสือที่ห้องสมุด","I read at the library."],
["N5","べんきょう","勉強","การเรียน","study","にほんごを べんきょうします。","日本語を勉強します。","เรียนภาษาญี่ปุ่น","I study Japanese."],
["N4","さがす","探す","ค้นหา","to look for","かぎを さがしています。","鍵を探しています。","กำลังหากุญแจ","I'm looking for my key."],
["N4","まつり","祭り","งานเทศกาล","festival","まつりに いきます。","祭りに行きます。","ไปงานเทศกาล","I go to the festival."],
["N4","よてい","予定","แผนการ","plan","あしたの よていは なんですか？","明日の予定は何ですか？","พรุ่งนี้มีแผนอะไร?","What's the plan for tomorrow?"],
["N4","しんぱい","心配","ความกังวล","worry","しんぱい しないでください。","心配しないでください。","ไม่ต้องกังวลนะ","Please don't worry."],
["N4","れんらく","連絡","การติดต่อ","contact","あとで れんらくします。","後で連絡します。","จะติดต่อทีหลัง","I'll contact you later."],
["N4","あんない","案内","การนำทาง","guidance","まちを あんないします。","町を案内します。","จะพาชมเมือง","I'll show you around town."],
["N4","りゆう","理由","เหตุผล","reason","りゆうを おしえてください。","理由を教えてください。","บอกเหตุผลหน่อย","Please tell me the reason."],
["N4","ひつよう","必要","จำเป็น","necessary","じかんが ひつようです。","時間が必要です。","จำเป็นต้องมีเวลา","I need time."],
["N4","けいけん","経験","ประสบการณ์","experience","いい けいけんでした。","いい経験でした。","เป็นประสบการณ์ที่ดี","It was a good experience."],
["N3","けっか","結果","ผลลัพธ์","result","けっかを まっています。","結果を待っています。","กำลังรอผลลัพธ์","I'm waiting for the result."],
["N3","きぼう","希望","ความหวัง","hope","きぼうを もちましょう。","希望を持ちましょう。","มามีความหวังกันเถอะ","Let's stay hopeful."],
["N3","どりょく","努力","ความพยายาม","effort","まいにち どりょくします。","毎日努力します。","พยายามทุกวัน","I make an effort every day."],
["N3","りかい","理解","ความเข้าใจ","understanding","せつめいを りかいしました。","説明を理解しました。","เข้าใจคำอธิบายแล้ว","I understood the explanation."],
["N3","せいかつ","生活","การใช้ชีวิต","daily life","にほんでの せいかつに なれました。","日本での生活に慣れました。","คุ้นเคยกับชีวิตในญี่ปุ่นแล้ว","I've got used to life in Japan."],
["N3","こうりゅう","交流","การแลกเปลี่ยน","exchange","ぶんかの こうりゅうを たのしみます。","文化の交流を楽しみます。","สนุกกับการแลกเปลี่ยนวัฒนธรรม","I enjoy cultural exchange."],
["N3","はんだん","判断","การตัดสิน","judgment","じぶんで はんだんします。","自分で判断します。","จะตัดสินด้วยตนเอง","I'll decide for myself."],
["N3","かいぜん","改善","การปรับปรุง","improvement","せいかつを かいぜんします。","生活を改善します。","ปรับปรุงการใช้ชีวิต","I improve my life."]
].map(([level,r,j,th,en,er,ej,eth,een])=>({level,...P(r,j,th,en),example:P(er,ej,eth,een)}));

// Retain reviewed original Thai definitions and example sentences for matching entries.
const legacyIndex=new Map(originalVocabulary.map(p=>[p.j+"|"+p.r,p]));
const vocabulary=fullVocabulary.map(p=>{const q=legacyIndex.get(p.j+"|"+p.r);return q?{...p,th:q.th,en:q.en,example:q.example}:p});
for(const p of originalVocabulary)if(!vocabulary.some(q=>q.j===p.j&&q.r===p.r))vocabulary.push(p);
