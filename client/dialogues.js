/* Original scenario-based Japanese conversations, with Thai and English translations. */
const L=(j,r,th,en)=>({j,r,th,en});
const D=(j,th,en,r=j)=>({j,r,th,en});
const place=(j,r,th,en)=>L(j,r,th,en);
const themes={
 hana:{label:["การเดินทาง","Travel"],items:[
 ["東京","とうきょう","โตเกียว","Tokyo"],["京都","きょうと","เกียวโต","Kyoto"],["大阪","おおさか","โอซาก้า","Osaka"],["奈良","なら","นารา","Nara"],["横浜","よこはま","โยโกฮามะ","Yokohama"],["神戸","こうべ","โกเบ","Kobe"],["上野","うえの","อุเอโนะ","Ueno"],["新宿","しんじゅく","ชินจูกุ","Shinjuku"],["渋谷","しぶや","ชิบุยะ","Shibuya"],["鎌倉","かまくら","คามาคุระ","Kamakura"]]},
 aoi:{label:["ชีวิตในโรงเรียน","School life"],items:[
 ["日本語","にほんご","ภาษาญี่ปุ่น","Japanese"],["数学","すうがく","คณิตศาสตร์","math"],["英語","えいご","ภาษาอังกฤษ","English"],["歴史","れきし","ประวัติศาสตร์","history"],["美術","びじゅつ","ศิลปะ","art"],["音楽","おんがく","ดนตรี","music"],["科学","かがく","วิทยาศาสตร์","science"],["体育","たいいく","พลศึกษา","PE"],["地理","ちり","ภูมิศาสตร์","geography"],["書道","しょどう","การเขียนพู่กัน","calligraphy"]]},
 ren:{label:["ซื้อของ","Shopping"],items:[
 ["水","みず","น้ำดื่ม","water"],["お茶","おちゃ","ชา","tea"],["おにぎり","おにぎり","ข้าวปั้น","rice balls"],["パン","パン","ขนมปัง","bread"],["牛乳","ぎゅうにゅう","นม","milk"],["りんご","りんご","แอปเปิล","apples"],["弁当","べんとう","ข้าวกล่อง","boxed meals"],["チョコレート","チョコレート","ช็อกโกแลต","chocolate"],["ジュース","ジュース","น้ำผลไม้","juice"],["傘","かさ","ร่ม","umbrellas"]]},
 mei:{label:["ห้องสมุด","Library"],items:[
 ["小説","しょうせつ","นิยาย","fiction"],["辞書","じしょ","พจนานุกรม","a dictionary"],["漫画","まんが","มังงะ","manga"],["地図","ちず","แผนที่","a map"],["雑誌","ざっし","นิตยสาร","a magazine"],["料理の本","りょうりのほん","หนังสือทำอาหาร","a cookery book"],["旅行の本","りょこうのほん","หนังสือท่องเที่ยว","a travel book"],["歴史の本","れきしのほん","หนังสือประวัติศาสตร์","a history book"],["絵本","えほん","หนังสือภาพ","a picture book"],["新聞","しんぶん","หนังสือพิมพ์","a newspaper"]]},
 yui:{label:["กิจกรรมในเมือง","Town activities"],items:[
 ["写真","しゃしん","ถ่ายรูป","photography"],["散歩","さんぽ","เดินเล่น","a walk"],["ピクニック","ピクニック","ปิกนิก","a picnic"],["買い物","かいもの","ซื้อของ","shopping"],["読書","どくしょ","อ่านหนังสือ","reading"],["運動","うんどう","ออกกำลังกาย","exercise"],["勉強","べんきょう","เรียน","studying"],["花見","はなみ","ชมดอกไม้","flower viewing"],["カラオケ","カラオケ","คาราโอเกะ","karaoke"],["料理","りょうり","ทำอาหาร","cooking"]]},
 taro:{label:["เทศกาล","Festival"],items:[
 ["たこ焼き","たこやき","ทาโกยากิ","takoyaki"],["焼きそば","やきそば","ยากิโซบะ","yakisoba"],["たい焼き","たいやき","ไทยากิ","taiyaki"],["団子","だんご","ดังโงะ","dango"],["りんご飴","りんごあめ","แอปเปิลเคลือบน้ำตาล","candied apples"],["かき氷","かきごおり","น้ำแข็งไสรสหวาน","shaved ice"],["綿菓子","わたがし","สายไหม","cotton candy"],["ラムネ","ラムネ","รามูเนะ","ramune"],["お面","おめん","หน้ากาก","masks"],["風船","ふうせん","ลูกโป่ง","balloons"]]}
};
const times=[["八時","はちじ","8 โมง","8 o'clock"],["九時","くじ","9 โมง","9 o'clock"],["十時","じゅうじ","10 โมง","10 o'clock"],["十一時","じゅういちじ","11 โมง","11 o'clock"],["十二時","じゅうにじ","เที่ยง","noon"],["一時","いちじ","1 โมง","1 o'clock"],["二時","にじ","2 โมง","2 o'clock"],["三時","さんじ","3 โมง","3 o'clock"],["四時","よじ","4 โมง","4 o'clock"],["五時","ごじ","5 โมง","5 o'clock"]].map(a=>L(...a));
const days=[["月曜日","げつようび","วันจันทร์","Monday"],["火曜日","かようび","วันอังคาร","Tuesday"],["水曜日","すいようび","วันพุธ","Wednesday"],["木曜日","もくようび","วันพฤหัสบดี","Thursday"],["金曜日","きんようび","วันศุกร์","Friday"],["土曜日","どようび","วันเสาร์","Saturday"],["日曜日","にちようび","วันอาทิตย์","Sunday"]].map(a=>L(...a));
const locations=[["駅の前","えきのまえ","หน้าสถานี","in front of the station"],["学校の前","がっこうのまえ","หน้าโรงเรียน","in front of the school"],["公園","こうえん","สวนสาธารณะ","the park"],["図書館","としょかん","ห้องสมุด","the library"],["店の前","みせのまえ","หน้าร้าน","in front of the shop"],["広場","ひろば","ลานกว้าง","the plaza"],["橋の近く","はしのちかく","ใกล้สะพาน","near the bridge"],["桜の木の下","さくらのきのした","ใต้ต้นซากุระ","under the cherry tree"],["入口","いりぐち","ทางเข้า","the entrance"],["出口","でぐち","ทางออก","the exit"]].map(a=>L(...a));
const nums=Array.from({length:10},(_,i)=>L(["一つ","二つ","三つ","四つ","五つ","六つ","七つ","八つ","九つ","十"][i],["ひとつ","ふたつ","みっつ","よっつ","いつつ","むっつ","ななつ","やっつ","ここのつ","とお"][i],(i+1)+" ชิ้น",String(i+1)));
const money=Array.from({length:10},(_,i)=>L((i+2)*100+"円",(i+2)*100+"えん",(i+2)*100+" เยน","¥"+(i+2)*100));
const platform=Array.from({length:10},(_,i)=>L((i+1)+"番線",(i+1)+"ばんせん","ชานชาลา "+(i+1),"platform "+(i+1)));
const floors=Array.from({length:10},(_,i)=>L((i+1)+"階",(i+1)+"かい","ชั้น "+(i+1),"floor "+(i+1)));
const durations=[5,10,15,20,25,30,35,40,45,50].map(n=>L(n+"分",n+"ふん",n+" นาที",n+" minutes"));
const A=(x,sj="",st="",se="",sr=sj)=>L(x.j+sj,x.r+sr,x.th+st,x.en+se);
const S=(j,th,en,r=j)=>L(j,r,th,en);
const baseReply=[S("その通りです。よく分かりましたね。","ถูกต้อง เข้าใจดีเลยนะ","That's right. You understood well.","そのとおりです。よくわかりましたね。"),S("はい、そうです。次も頑張りましょう。","ใช่แล้ว มาพยายามข้อถัดไปกัน","Yes, that's right. Keep it up.","はい、そうです。つぎもがんばりましょう。"),S("正解です。ありがとうございます。","ถูกต้อง ขอบคุณมาก","Correct. Thank you.","せいかいです。ありがとうございます。")];
const qfmt=(x,j,r,th,en)=>L(j.replaceAll("@",x.j),r.replaceAll("@",x.r),th.replaceAll("@",x.th),en.replaceAll("@",x.en));
const endingOptions=[
 S("祭りへ行きたいです。","อยากไปงานเทศกาล","I'd like to go to the festival.","まつりへいきたいです。"),
 S("図書館で勉強したいです。","อยากเรียนที่ห้องสมุด","I'd like to study at the library.","としょかんでべんきょうしたいです。"),
 S("公園で休みたいです。","อยากพักผ่อนในสวน","I'd like to relax in the park.","こうえんでやすみたいです。")];
const endingReplies=[
 S("いいですね。楽しい祭りになりますよ。","ดีเลย งานเทศกาลจะสนุกแน่","Sounds good. The festival will be fun.","いいですね。たのしいまつりになりますよ。"),
 S("では、一緒に本を探しましょう。","งั้นมาหาหนังสือด้วยกันเถอะ","Then let's look for books together.","では、いっしょにほんをさがしましょう。"),
 S("桜の下でゆっくりしましょう。","ไปพักผ่อนใต้ต้นซากุระกันนะ","Let's relax under the cherry blossoms.","さくらのしたでゆっくりしましょう。")];
function question(n,i,k,items){
 const x=items[i],t=times[i],d=days[i%7],loc=locations[i],m=money[i],num=nums[i],p=platform[i],f=floors[i],du=durations[i];
 const Q=(j,r,th,en)=>qfmt(x,j,r,th,en);
 const qq=(j,r,th,en)=>L(j,r,th,en);
 const rules={
 hana:[
 [Q("@へ行く電車があります。どこへ行きますか？","@へいくでんしゃがあります。どこへいきますか？","มีรถไฟไป@ คุณจะไปที่ไหน?","There is a train to @. Where are you going?"),items,i,"へ行きます。"],
 [qq(x.j+"行きは"+t.j+"に出発します。何時に出ますか？",x.r+"いきは"+t.r+"にしゅっぱつします。なんじにでますか？","รถไฟไป"+x.th+"ออกเวลา"+t.th+" รถออกกี่โมง?","The train to "+x.en+" leaves at "+t.en+". When does it leave?"),times,i,"です。"],
 [qq(x.j+"行きは"+p.j+"から出ます。何番線ですか？",x.r+"いきは"+p.r+"からでます。なんばんせんですか？","รถไฟไป"+x.th+"ออกจาก"+p.th+" ออกชานชาลาไหน?","The train to "+x.en+" leaves from "+p.en+". Which platform?"),platform,i,"です。"],
 [qq(x.j+"までの切符は"+m.j+"です。いくらですか？",x.r+"までのきっぷは"+m.r+"です。いくらですか？","ตั๋วไป"+x.th+"ราคา "+m.th+" ราคาเท่าไร?","A ticket to "+x.en+" costs "+m.en+". How much is it?"),money,i,"です。"],
 [qq(x.j+"まで"+du.j+"かかります。どのくらいかかりますか？",x.r+"まで"+du.r+"かかります。どのくらいかかりますか？","ไป"+x.th+"ใช้เวลา "+du.th+" ใช้เวลานานเท่าไร?","It takes "+du.en+" to reach "+x.en+". How long does it take?"),durations,i,"かかります。"],
 [qq(d.j+"に"+x.j+"へ行く予定ですね。何曜日に行きますか？",d.r+"に"+x.r+"へいくよていですね。なんようびにいきますか？","มีแผนไป"+x.th+"ใน"+d.th+" ไปวันไหน?","You're planning to go to "+x.en+" on "+d.en+". Which day?"),days,i%7,"です。"],
 [qq(x.j+"へ行く前に"+loc.j+"で待ち合わせです。どこで会いますか？",x.r+"へいくまえに"+loc.r+"でまちあわせです。どこであいますか？","ก่อนเดินทางไป"+x.th+" นัดพบที่"+loc.th+" พบกันที่ไหน?","Before going to "+x.en+", we'll meet at "+loc.en+". Where will we meet?"),locations,i,"で会います。"],
 [qq(x.j+"行きの切符を"+num.j+"買います。いくつ必要ですか？",x.r+"いきのきっぷを"+num.r+"かいます。いくつひつようですか？","จะซื้อตั๋วไป"+x.th+" "+num.th+" ต้องการกี่ใบ?","We'll buy "+num.en+" tickets to "+x.en+". How many do we need?"),nums,i,"お願いします。"],
 [Q("@へ行くなら、切符を見せてください。何を見せますか？","@へいくなら、きっぷをみせてください。なにをみせますか？","ถ้าจะไป@ กรุณาแสดงตั๋ว คุณจะแสดงอะไร?","If you're going to @, please show your ticket. What will you show?"),[L("切符","きっぷ","ตั๋ว","ticket"),L("本","ほん","หนังสือ","book"),L("傘","かさ","ร่ม","umbrella")],0,"を見せます。"]
 ],
 aoi:[
 [Q("今日の授業は@です。何を勉強しますか？","きょうのじゅぎょうは@です。なにをべんきょうしますか？","คาบวันนี้คือ@ จะเรียนอะไร?","Today's class is @. What are we studying?"),items,i,"を勉強します。"],
 [qq(x.j+"の授業は"+t.j+"からです。何時からですか？",x.r+"のじゅぎょうは"+t.r+"からです。なんじからですか？","คาบ"+x.th+"เริ่ม"+t.th+" เริ่มกี่โมง?","The "+x.en+" class starts at "+t.en+". When does it start?"),times,i,"からです。"],
 [qq(d.j+"は"+x.j+"の試験です。何曜日ですか？",d.r+"は"+x.r+"のしけんです。なんようびですか？","สอบ"+x.th+"วัน"+d.th+" สอบวันไหน?","The "+x.en+" test is on "+d.en+". Which day?"),days,i%7,"です。"],
 [qq(x.j+"の教室は"+f.j+"です。何階ですか？",x.r+"のきょうしつは"+f.r+"です。なんかいですか？","ห้องเรียน"+x.th+"อยู่"+f.th+" อยู่ชั้นไหน?","The "+x.en+" classroom is on "+f.en+". Which floor?"),floors,i,"です。"],
 [qq(x.j+"の復習を"+du.j+"します。何分しますか？",x.r+"のふくしゅうを"+du.r+"します。なんぷんしますか？","ทบทวน"+x.th+" "+du.th+" ทบทวนกี่นาที?","We'll review "+x.en+" for "+du.en+". How long?"),durations,i,"です。"],
 [qq(x.j+"の後、"+loc.j+"で会いましょう。どこで会いますか？",x.r+"のあと、"+loc.r+"であいましょう。どこであいますか？","หลังเรียน"+x.th+" นัดพบที่"+loc.th+" เจอกันที่ไหน?","After "+x.en+", let's meet at "+loc.en+". Where?"),locations,i,"で会います。"],
 [Q("@の宿題を忘れないでください。何の宿題ですか？","@のしゅくだいをわすれないでください。なんのしゅくだいですか？","อย่าลืมการบ้านวิชา@ การบ้านวิชาอะไร?","Don't forget your @ homework. Which subject?"),items,i,"の宿題です。"],
 [Q("@の授業にノートを持ってきてください。何を持ってきますか？","@のじゅぎょうにノートをもってきてください。なにをもってきますか？","นำสมุดมาเรียน@ ด้วย จะนำอะไรมา?","Bring a notebook to @ class. What will you bring?"),[L("ノート","ノート","สมุด","a notebook"),L("傘","かさ","ร่ม","an umbrella"),L("弁当","べんとう","ข้าวกล่อง","a lunch box")],0,"を持ってきます。"],
 [Q("明日は@を勉強してから休みましょう。先に何をしますか？","あしたは@をべんきょうしてからやすみましょう。さきになにをしますか？","พรุ่งนี้มาเรียน@ก่อนแล้วค่อยพัก จะทำอะไรก่อน?","Tomorrow we'll study @ and then rest. What will we do first?"),items,i,"を勉強します。"]
 ],
 ren:[
 [Q("今日は@が入荷しました。何が入荷しましたか？","きょうは@がにゅうかしました。なにがにゅうかしましたか？","วันนี้@เข้าร้านแล้ว สินค้าอะไรเข้าร้าน?","Today @ came into stock. What came in?"),items,i,"です。"],
 [qq(x.j+"は"+m.j+"です。いくらですか？",x.r+"は"+m.r+"です。いくらですか？",x.th+"ราคา "+m.th+" ราคาเท่าไร?",x.en+" costs "+m.en+". How much?"),money,i,"です。"],
 [qq(x.j+"を"+num.j+"買うんですね。いくつ買いますか？",x.r+"を"+num.r+"かうんですね。いくつかいますか？","จะซื้อ"+x.th+" "+num.th+" ใช่ไหม ซื้อกี่ชิ้น?","You're buying "+num.en+" of "+x.en+", right? How many?"),nums,i,"お願いします。"],
 [qq(x.j+"は"+f.j+"にあります。何階ですか？",x.r+"は"+f.r+"にあります。なんかいですか？",x.th+"อยู่"+f.th+" อยู่ชั้นไหน?",x.en+" is on "+f.en+". Which floor?"),floors,i,"です。"],
 [qq(d.j+"に"+x.j+"が届きます。何曜日に届きますか？",d.r+"に"+x.r+"がとどきます。なんようびにとどきますか？",x.th+"จะมาส่ง"+d.th+" มาวันไหน?",x.en+" will arrive on "+d.en+". Which day?"),days,i%7,"です。"],
 [qq(x.j+"のセールは"+t.j+"からです。何時からですか？",x.r+"のセールは"+t.r+"からです。なんじからですか？","ลดราคา"+x.th+"เริ่ม"+t.th+" เริ่มกี่โมง?","The sale on "+x.en+" starts at "+t.en+". When?"),times,i,"からです。"],
 [Q("@を買うならレジで払ってください。どこで払いますか？","@をかうならレジではらってください。どこではらいますか？","ถ้าซื้อ@ ให้จ่ายเงินที่แคชเชียร์ จ่ายที่ไหน?","If you buy @, pay at the register. Where do you pay?"),[L("レジ","レジ","แคชเชียร์","register"),L("駅","えき","สถานี","station"),L("公園","こうえん","สวน","park")],0,"で払います。"],
 [Q("@は袋に入れましょうか。何を袋に入れますか？","@はふくろにいれましょうか。なにをふくろにいれますか？","จะใส่@ลงถุงไหม จะใส่อะไรลงถุง?","Shall I put @ in a bag? What goes in the bag?"),items,i,"を入れます。"],
 [Q("レシートをお渡しします。@を買った後、何を受け取りますか？","レシートをおわたしします。@をかったあと、なにをうけとりますか？","จะให้ใบเสร็จ หลังซื้อ@ จะได้รับอะไร?","I'll give you a receipt. What do you receive after buying @?"),[L("レシート","レシート","ใบเสร็จ","receipt"),L("地図","ちず","แผนที่","map"),L("新聞","しんぶん","หนังสือพิมพ์","newspaper")],0,"を受け取ります。"]
 ],
 mei:[
 [Q("今日は@を探しましょう。何を探しますか？","きょうは@をさがしましょう。なにをさがしますか？","วันนี้มาหา@กัน จะหาอะไร?","Today let's look for @. What shall we look for?"),items,i,"を探します。"],
 [qq(x.j+"は"+f.j+"にあります。何階ですか？",x.r+"は"+f.r+"にあります。なんかいですか？",x.th+"อยู่"+f.th+" อยู่ชั้นไหน?",x.en+" is on "+f.en+". Which floor?"),floors,i,"です。"],
 [qq(x.j+"の返却日は"+d.j+"です。何曜日に返しますか？",x.r+"のへんきゃくびは"+d.r+"です。なんようびにかえしますか？","วันคืน"+x.th+"คือ"+d.th+" คืนวันไหน?","The return day for "+x.en+" is "+d.en+". Which day?"),days,i%7,"です。"],
 [qq(x.j+"を"+du.j+"読みましょう。何分読みますか？",x.r+"を"+du.r+"よみましょう。なんぷんよみますか？","มาอ่าน"+x.th+" "+du.th+" อ่านกี่นาที?","Let's read "+x.en+" for "+du.en+". How long?"),durations,i,"です。"],
 [qq(x.j+"の予約は"+t.j+"からです。何時からですか？",x.r+"のよやくは"+t.r+"からです。なんじからですか？","จอง"+x.th+"ได้ตั้งแต่"+t.th+" เริ่มกี่โมง?","Reservations for "+x.en+" start at "+t.en+". When?"),times,i,"からです。"],
 [Q("@を借りるには図書カードが必要です。何が必要ですか？","@をかりるにはとしょカードがひつようです。なにがひつようですか？","การยืม@ต้องใช้บัตรห้องสมุด ต้องใช้อะไร?","To borrow @, you need a library card. What do you need?"),[L("図書カード","としょカード","บัตรห้องสมุด","library card"),L("切符","きっぷ","ตั๋วรถไฟ","train ticket"),L("レシート","レシート","ใบเสร็จ","receipt")],0,"が必要です。"],
 [Q("@を読み終わったら返却してください。次に何をしますか？","@をよみおわったらへんきゃくしてください。つぎになにをしますか？","อ่าน@เสร็จแล้วกรุณาคืน ต่อไปจะทำอะไร?","When you finish reading @, return it. What will you do next?"),[L("返却","へんきゃく","คืนหนังสือ","return it"),L("購入","こうにゅう","ซื้อ","buy it"),L("予約","よやく","จอง","reserve it")],0,"します。"],
 [Q("@は静かな場所で読んでください。どんな場所で読みますか？","@はしずかなばしょでよんでください。どんなばしょでよみますか？","กรุณาอ่าน@ในที่เงียบสงบ จะอ่านในที่แบบไหน?","Please read @ in a quiet place. What kind of place?"),[L("静かな場所","しずかなばしょ","ที่เงียบสงบ","a quiet place"),L("にぎやかな場所","にぎやかなばしょ","ที่คึกคัก","a busy place"),L("暗い場所","くらいばしょ","ที่มืด","a dark place")],0,"で読みます。"],
 [Q("@は受付で借りられます。何を借りますか？","@はうけつけでかりられます。なにをかりますか？","ยืม@ได้ที่เคาน์เตอร์ จะยืมอะไร?","You can borrow @ at the desk. What will you borrow?"),items,i,"を借ります。"]
 ],
 yui:[
 [Q("今日は@をしましょう。何をしますか？","きょうは@をしましょう。なにをしますか？","วันนี้มา@กัน จะทำอะไร?","Today let's do @. What shall we do?"),items,i,"をします。"],
 [qq(x.j+"は"+t.j+"から始めましょう。何時に始めますか？",x.r+"は"+t.r+"からはじめましょう。なんじにはじめますか？","เริ่ม"+x.th+"ตอน"+t.th+" เริ่มกี่โมง?","Let's start "+x.en+" at "+t.en+". When?"),times,i,"からです。"],
 [qq(d.j+"に"+x.j+"をしましょう。何曜日ですか？",d.r+"に"+x.r+"をしましょう。なんようびですか？","มา"+x.th+"ใน"+d.th+" กัน วันไหน?","Let's do "+x.en+" on "+d.en+". Which day?"),days,i%7,"です。"],
 [qq(x.j+"の前に"+loc.j+"で会いましょう。どこで会いますか？",x.r+"のまえに"+loc.r+"であいましょう。どこであいますか？","ก่อน"+x.th+" เจอกันที่"+loc.th+" พบกันที่ไหน?","Before "+x.en+", let's meet at "+loc.en+". Where?"),locations,i,"で会います。"],
 [qq(x.j+"を"+du.j+"楽しみましょう。何分ですか？",x.r+"を"+du.r+"たのしみましょう。なんぷんですか？","มา"+x.th+"กัน "+du.th+" นานเท่าไร?","Let's enjoy "+x.en+" for "+du.en+". How long?"),durations,i,"です。"],
 [Q("@の後はお茶を飲みましょう。何を飲みますか？","@のあとはおちゃをのみましょう。なにをのみますか？","หลัง@มาดื่มชากัน จะดื่มอะไร?","After @, let's drink tea. What will we drink?"),[L("お茶","おちゃ","ชา","tea"),L("牛乳","ぎゅうにゅう","นม","milk"),L("水","みず","น้ำ","water")],0,"を飲みます。"],
 [Q("@に出かける前に帽子を持っていきましょう。何を持ちますか？","@にでかけるまえにぼうしをもっていきましょう。なにをもちますか？","ก่อนออกไป@ นำหมวกไปด้วย จะนำอะไรไป?","Before going out for @, take a hat. What will you take?"),[L("帽子","ぼうし","หมวก","a hat"),L("本","ほん","หนังสือ","a book"),L("皿","さら","จาน","a plate")],0,"を持ちます。"],
 [Q("雨なら@を明日にしましょう。いつしますか？","あめなら@をあしたにしましょう。いつしますか？","ถ้าฝนตกให้@พรุ่งนี้ จะทำเมื่อไร?","If it rains, let's do @ tomorrow. When?"),[L("明日","あした","พรุ่งนี้","tomorrow"),L("昨日","きのう","เมื่อวาน","yesterday"),L("今朝","けさ","เมื่อเช้า","this morning")],0,"です。"],
 [Q("@が終わったら写真を見せてください。何を見せますか？","@がおわったらしゃしんをみせてください。なにをみせますか？","เมื่อ@เสร็จ ขอให้ดูรูปหน่อย จะให้ดูอะไร?","After @, show me a photo. What will you show?"),[L("写真","しゃしん","รูปถ่าย","a photo"),L("切符","きっぷ","ตั๋ว","a ticket"),L("辞書","じしょ","พจนานุกรม","a dictionary")],0,"を見せます。"]
 ],
 taro:[
 [Q("いらっしゃい。今日のおすすめは@です。おすすめは何ですか？","いらっしゃい。きょうのおすすめは@です。おすすめはなんですか？","ยินดีต้อนรับ วันนี้แนะนำ@ แนะนำอะไร?","Welcome! Today's recommendation is @. What do I recommend?"),items,i,"です。"],
 [qq(x.j+"は"+m.j+"です。いくらですか？",x.r+"は"+m.r+"です。いくらですか？",x.th+"ราคา "+m.th+" ราคาเท่าไร?",x.en+" costs "+m.en+". How much?"),money,i,"です。"],
 [qq(x.j+"を"+num.j+"用意しました。いくつありますか？",x.r+"を"+num.r+"よういしました。いくつありますか？","เตรียม"+x.th+"ไว้ "+num.th+" มีกี่ชิ้น?","I prepared "+num.en+" of "+x.en+". How many?"),nums,i,"です。"],
 [qq(x.j+"の屋台は"+t.j+"に開きます。何時に開きますか？",x.r+"のやたいは"+t.r+"にひらきます。なんじにひらきますか？","ร้าน"+x.th+"เปิดตอน"+t.th+" เปิดกี่โมง?","The "+x.en+" stall opens at "+t.en+". When?"),times,i,"です。"],
 [qq(x.j+"の屋台は"+loc.j+"にあります。どこですか？",x.r+"のやたいは"+loc.r+"にあります。どこですか？","ร้าน"+x.th+"อยู่ที่"+loc.th+" อยู่ที่ไหน?","The "+x.en+" stall is at "+loc.en+". Where?"),locations,i,"です。"],
 [qq(x.j+"は"+d.j+"も売ります。何曜日に売りますか？",x.r+"は"+d.r+"もうります。なんようびにうりますか？",x.th+"ขายใน"+d.th+"ด้วย ขายวันไหน?",x.en+" is also sold on "+d.en+". Which day?"),days,i%7,"です。"],
 [Q("@を買う前に列に並んでください。最初に何をしますか？","@をかうまえにれつにならんでください。さいしょになにをしますか？","ก่อนซื้อ@ กรุณาต่อแถว จะทำอะไรก่อน?","Please queue before buying @. What will you do first?"),[L("列に並ぶ","れつにならぶ","ต่อแถว","queue"),L("帰る","かえる","กลับบ้าน","go home"),L("走る","はしる","วิ่ง","run")],0,""],
 [Q("@を買ったらお釣りを確認してください。何を確認しますか？","@をかったらおつりをかくにんしてください。なにをかくにんしますか？","เมื่อซื้อ@ให้ตรวจเงินทอน จะตรวจอะไร?","After buying @, check your change. What do you check?"),[L("お釣り","おつり","เงินทอน","change"),L("天気","てんき","อากาศ","weather"),L("宿題","しゅくだい","การบ้าน","homework")],0,"を確認します。"],
 [Q("@を袋に入れますね。何を入れますか？","@をふくろにいれますね。なにをいれますか？","จะใส่@ลงถุงนะ จะใส่อะไร?","I'll put @ in a bag. What goes in?"),items,i,"を入れます。"]
 ]};
 if(k===9){
  const prompt=Q("@の話は楽しかったですね。この後は何をしたいですか？","@のはなしはたのしかったですね。このあとはなにをしたいですか？","คุยเรื่อง@สนุกดีนะ ต่อไปอยากทำอะไร?","Talking about @ was fun. What would you like to do next?");
  return {q:prompt,choices:endingOptions,correct:null,afters:endingReplies,branch:true};
 }
 const [prompt,bank,c,ending]=rules[n.id][k];
 const endings={"へ行きます。":["へいきます。","ไป","go to "],"を勉強します。":["をべんきょうします。","เรียน","Study "],"の宿題です。":["のしゅくだいです。","การบ้าน","Homework for "],"を持ってきます。":["をもってきます。","นำ","Bring "],"を見せます。":["をみせます。","แสดง","Show "],"を探します。":["をさがします。","หา","Look for "],"を借ります。":["をかります。","ยืม","Borrow "],"をします。":["をします。","","Do "],"を飲みます。":["をのみます。","ดื่ม","Drink "],"を持ちます。":["をもちます。","นำ","Take "],"を入れます。":["をいれます。","ใส่","Put in "],"を受け取ります。":["をうけとります。","รับ","Receive "],"を確認します。":["をかくにんします。","ตรวจสอบ","Check "],"が必要です。":["がひつようです。","ต้องใช้","Need "],"で読みます。":["でよみます。","อ่านใน","Read in "],"で会います。":["であいます。","พบที่","Meet at "],"で払います。":["ではらいます。","จ่ายที่","Pay at "],"します。":["します。","",""],"からです。":["からです。","ตั้งแต่","From "],"かかります。":["かかります。","ใช้เวลา","Takes "],"お願いします。":["おねがいします。","ขอ ","Please, "],"です。":["です。","",""]};
 const make=a=>{const [read,th,en]=endings[ending]||["","",""];return L(a.j+ending,a.r+read,th+a.th,en+a.en)};
 const indices=[c,(c+1+(i%Math.max(1,bank.length-2)))%bank.length];if(indices[1]===c)indices[1]=(c+1)%bank.length;let c2=(indices[1]+1)%bank.length;while(indices.includes(c2))c2=(c2+1)%bank.length;indices.push(c2);
 const rot=(i+k)%3,choices=indices.map(z=>make(bank[z]));const shuffled=choices.slice(rot).concat(choices.slice(0,rot));
 return {q:prompt,choices:shuffled,correct:(3-rot)%3,after:baseReply[(i+k)%3]};
}
const conversationBooks=Object.fromEntries(NPC.map(n=>{
 const items=themes[n.id].items.map(a=>L(...a));let rows=[{q:n.q,choices:n.choices,correct:n.correct,after:n.after,afters:n.afters,branch:n.correct===null,topic:themes[n.id].label}];
 for(let i=0;i<10;i++)for(let k=0;k<10;k++){if(i===0&&k===0)continue;rows.push({...question(n,i,k,items),topic:[items[i].th,items[i].en]})}
 return [n.id,rows];
}));
