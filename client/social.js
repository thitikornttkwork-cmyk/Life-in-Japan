/* Device-local avatar & actual shared room, with explicit online status. */
const profile={name:"Sora",avatar:0,outfit:0};
try{Object.assign(profile,JSON.parse(localStorage.getItem("sakura-profile")||"{}"));profile.avatar=(Number(profile.avatar)||0)%2;profile.outfit=Math.min(5,Math.max(0,Number(profile.outfit)||0));profile.name=String(profile.name||"Sora").slice(0,20)}catch{}
const remotePlayers=new Map(),chatItems=[],mutedPlayers=new Set();
const uuid=()=>crypto.randomUUID?crypto.randomUUID():Array.from({length:36},(_,i)=>[8,13,18,23].includes(i)?"-":"0123456789abcdef"[crypto.getRandomValues(new Uint8Array(1))[0]%16]).join("");
const playerId=uuid(),playerToken=uuid();
const roomParam=new URLSearchParams(location.search).get("room");let room=(roomParam||"sakura").toLowerCase().replace(/[^a-z0-9_-]/g,"").slice(0,30)||"sakura";
let joined=false,online=false,connecting=false,cursor=0,syncing=false,syncTimer,firstSync=true,sending=false,lastSend=0,chatSpeechQueue=[],chatReading=false;
const Quick=[
 {jp:"こんにちは！",th:"สวัสดี!",en:"Hello!",emote:"wave",icon:"👋"},
 {jp:"ありがとうございます！",th:"ขอบคุณมาก!",en:"Thank you!",emote:"bow",icon:"🙇"},
 {jp:"一緒に行きましょう。",th:"ไปด้วยกันเถอะ",en:"Let's go together.",emote:"cheer",icon:"✦"},
 {jp:"ちょっと待ってください。",th:"รอสักครู่",en:"Please wait a moment.",emote:"",icon:"⏳"},
 {jp:"どこへ行きますか？",th:"จะไปไหน?",en:"Where are you going?",emote:"",icon:"🗺"},
 {jp:"日本語を勉強しましょう。",th:"มาเรียนภาษาญี่ปุ่นกัน",en:"Let's study Japanese.",emote:"",icon:"📚"},
 {jp:"すてきですね！",th:"น่ารักจัง!",en:"That's lovely!",emote:"heart",icon:"♡"},
 {jp:"やったー！",th:"เย้!",en:"Hooray!",emote:"cheer",icon:"🎉"},
 {jp:"楽しいですね！",th:"สนุกจัง!",en:"This is fun!",emote:"dance",icon:"♫"},
 {jp:"またね！",th:"เจอกันใหม่นะ!",en:"See you!",emote:"wave",icon:"👋"},
 {jp:"すみません。",th:"ขอโทษนะ",en:"Excuse me.",emote:"bow",icon:"🙇"},
 {jp:"はい、わかりました。",th:"ค่ะ/ครับ เข้าใจแล้ว",en:"Yes, I understand.",emote:"",icon:"✓"},
 {jp:"おはようございます。",th:"สวัสดีตอนเช้า",en:"Good morning.",emote:"wave",icon:"☀"},
 {jp:"おやすみなさい。",th:"ราตรีสวัสดิ์",en:"Good night.",emote:"",icon:"☾"},
 {jp:"手伝ってください。",th:"ช่วยด้วยครับ/ค่ะ",en:"Please help me.",emote:"",icon:"🤝"},
 {jp:"大丈夫です。",th:"ไม่เป็นไร",en:"It's okay.",emote:"",icon:"✓"}
];
// Immediate, curated multilingual phrases; no network needed.
const LocalPhrases=[
["桜が好きです。","ฉันชอบดอกซากุระ","I like cherry blossoms."],
["今日はいい天気ですね。","วันนี้อากาศดีนะ","The weather is nice today."],
["元気ですか？","สบายดีไหม","How are you?"],
["元気です。","สบายดี","I'm fine."],
["初めまして。","ยินดีที่ได้รู้จัก","Nice to meet you."],
["友達になりませんか？","มาเป็นเพื่อนกันไหม","Do you want to be friends?"],
["私はタイから来ました。","ฉันมาจากประเทศไทย","I'm from Thailand."],
["日本が好きです。","ฉันชอบญี่ปุ่น","I like Japan."],
["日本語を勉強しています。","ฉันกำลังเรียนภาษาญี่ปุ่น","I'm learning Japanese."],
["もう一度言ってください。","ช่วยพูดอีกครั้งได้ไหม","Please say that again."],
["ゆっくり話してください。","กรุณาพูดช้าๆ","Please speak slowly."],
["わかりません。","ฉันไม่เข้าใจ","I don't understand."],
["これは何ですか？","นี่คืออะไร","What is this?"],
["駅はどこですか？","สถานีอยู่ที่ไหน","Where is the station?"],
["一緒に写真を撮りましょう。","มาถ่ายรูปด้วยกันเถอะ","Let's take a picture together."],
["ここで待っています。","ฉันจะรอที่นี่","I'll wait here."],
["ついてきてください。","ตามฉันมานะ","Please follow me."],
["私は迷いました。","ฉันหลงทาง","I'm lost."],
["お腹が空きました。","ฉันหิว","I'm hungry."],
["喉が渇きました。","ฉันหิวน้ำ","I'm thirsty."],
["何を食べたいですか？","อยากกินอะไร","What do you want to eat?"],
["おいしいです！","อร่อยมาก","It's delicious!"],
["猫が好きです。","ฉันชอบแมว","I like cats."],
["犬が好きです。","ฉันชอบสุนัข","I like dogs."],
["きれいですね。","สวยจังเลยนะ","It's beautiful."],
["気をつけて！","ระวังนะ","Be careful!"],
["頑張って！","สู้ๆ นะ","Good luck!"],
["おめでとうございます！","ยินดีด้วย","Congratulations!"],
["また明日。","เจอกันพรุ่งนี้","See you tomorrow."],
["お疲れ様です。","เหนื่อยหน่อยนะ","Thanks for your hard work."],
["はい。","ใช่","Yes."],
["いいえ。","ไม่ใช่","No."]
].map(([jp,th,en])=>({jp,th,en})).concat(
NPC.flatMap(n=>[n.q,...n.choices,n.after].filter(Boolean)),
vocabulary.flatMap(w=>[w,w.example]).filter(Boolean)
).map(p=>({...p,jp:p.jp||p.j}));
const norm=s=>s.toLowerCase().trim().replace(/[！!。.?？,，]+$/g,"").replace(/\s+/g," ");
function exactPhrase(q){const n=norm(q);let p=Quick.find(p=>[p.jp,p.th,p.en].some(s=>norm(s)===n));if(p)return p;let extra={"หวัดดี":0,"hello":0,"hi":0,"hey":0,"ขอบคุณ":1,"thank you":1,"thanks":1,"ไปกันเถอะ":2,"let's go":2,"รอแป๊บ":3,"wait":3,"น่ารัก":6,"cute":6,"เย้":7,"yay":7,"บาย":9,"bye":9,"ขอโทษ":10,"sorry":10,"good morning":12,"good night":13,"help":14};return Quick[extra[n]]||LocalPhrases.find(p=>[p.jp,p.th,p.en].some(s=>typeof s==="string"&&norm(s)===n))||null}
function setOnline(ok,msg){online=!!ok;$("onlineBadge").classList.toggle("live",online);$("onlineBadge").textContent=online?"● "+(remotePlayers.size+1)+" online":"○ "+(connecting?"Connecting":"Offline");$("roomStatus").textContent=msg||(online?"● "+(remotePlayers.size+1)+" online":"Offline");if(!online)remotePlayers.clear()}
function state(){return {id:playerId,token:playerToken,room,name:profile.name,avatar:profile.avatar,outfit:profile.outfit,x:G.x,z:G.z,height:G.height,face:G.face,moving:G.walking,running:G.running,emote:G.emoteUntil>performance.now()?G.emote:""}}
async function post(path,body){if(location.protocol==="file:")throw Error("Offline file · open online link");const response=await fetch("/api/"+path,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({...state(),...body}),signal:AbortSignal.timeout(10000)});let data;try{data=await response.json()}catch{throw Error("Server unavailable")}if(!response.ok)throw Error(data.error||"Server unavailable");return data}
async function join(next=room){if(connecting)return;connecting=true;joined=false;remotePlayers.clear();cursor=0;firstSync=true;chatItems.length=0;$("chatLog").replaceChildren();$("chatPreview").replaceChildren();room=next.toLowerCase().replace(/[^a-z0-9_-]/g,"").slice(0,30)||"sakura";$("roomName").value=room;setOnline(false);try{let r=await post("join",{});room=r.room;joined=true;setOnline(true);await sync()}catch(e){setOnline(false,e.message);$("chatStatus").textContent=tr("ยังเชื่อมห้องไม่ได้ · ","Room unavailable · ")+e.message}finally{connecting=false;if(!joined)setOnline(false)}}
async function sync(){if(syncing||!joined)return;syncing=true;try{let r=await post("sync",{after:cursor});let present=new Set();for(let p of r.players){if(p.id===playerId)continue;present.add(p.id);let old=remotePlayers.get(p.id);if(old){Object.assign(old,{...p,tx:p.x,tz:p.z,th:p.height,x:old.x,z:old.z,height:old.height,bubble:old.bubble,bubbleUntil:old.bubbleUntil});}else remotePlayers.set(p.id,{...p,tx:p.x,tz:p.z,th:p.height})}for(let id of remotePlayers.keys())if(!present.has(id))remotePlayers.delete(id);for(let m of r.messages){cursor=Math.max(cursor,m.seq);if(mutedPlayers.has(m.player))continue;addMessage(m,!firstSync&&m.player!==playerId)}firstSync=false;setOnline(true)}catch(e){joined=false;setOnline(false,e.message)}finally{syncing=false}}
function smoothRemote(dt){for(let p of remotePlayers.values()){let k=Math.min(1,dt*5),ox=p.x,oz=p.z;p.x+=(p.tx-p.x)*k;p.z+=(p.tz-p.z)*k;p.height+=(p.th-p.height)*k;let dist=Math.hypot(p.x-ox,p.z-oz);p.stride=(p.stride||0)+dist*(p.running?.68:.85);p.moving=dist>Math.max(.001,dt*.055);if(p.moving)p.face=Math.atan2(p.x-ox,p.z-oz)}}
function addMessage(m,read){if(chatItems.some(x=>x.seq===m.seq))return;chatItems.push(m);if(chatItems.length>100)chatItems.shift();let line=document.createElement("article");line.className="chat-item";let name=document.createElement("strong");name.textContent=m.name+(m.player===playerId?" · You":"");line.append(name);let a=document.createElement("span");a.className="original";a.textContent=m.original;line.append(a);if(m.japanese){let b=document.createElement("button");b.className="jp-chat";b.textContent=m.japanese+" ♪";b.style.cssText="background:none;border:0;text-align:left;padding:0;font-weight:500";b.onclick=()=>speak(m.japanese,true);line.append(b)}let known=exactPhrase(m.japanese||m.original);let meaning=known?known[prefs.lang||"th"]:m.meaning;if(meaning){let c=document.createElement("span");c.className="meaning";c.textContent=meaning;line.append(c)}if(m.player!==playerId){let mute=document.createElement("button");mute.textContent="Mute";mute.className="mute-player";mute.style.cssText="font-size:10px;padding:2px 5px;justify-self:start";mute.onclick=()=>{mutedPlayers.add(m.player);for(let e of $("chatLog").querySelectorAll("[data-player]"))if(e.dataset.player===m.player)e.remove();notify(tr("ปิดข้อความผู้เล่นนี้","Player muted"))};line.append(mute)}line.dataset.player=m.player;$("chatLog").append(line);while($("chatLog").children.length>100)$("chatLog").firstChild.remove();$("chatLog").scrollTop=$("chatLog").scrollHeight;if(read){let t=document.createElement("div");t.className="toast-chat";t.textContent=m.name+" · "+(m.japanese||m.original);let st=document.createElement("span");st.textContent=meaning||m.original;t.append(st);$("chatPreview").append(t);while($("chatPreview").children.length>3)$("chatPreview").firstChild.remove();setTimeout(()=>t.remove(),6500);playFX("message");if(prefs.chatVoice&&m.japanese&&(!visible("dialogue")&&!visible("studyPanel")))speak(m.japanese,true)}if(m.player===playerId){G.bubble=m.japanese||m.original;G.bubbleUntil=Date.now()+6000}else{let p=remotePlayers.get(m.player);if(p){p.bubble=m.japanese||m.original;p.bubbleUntil=Date.now()+6500}}}
function doEmote(name){G.emote=name;G.emoteUntil=performance.now()+3500;if(name==="cheer")jump()}
async function sendMessage(original,japanese,meaning,emote=""){if(sending||Date.now()-lastSend<1600){$("chatStatus").textContent=tr("รอสักครู่ก่อนส่งอีกครั้ง","Please wait before sending again.");return}if(!original)return;if(!joined){$("chatStatus").textContent=tr("ไม่ได้เชื่อมออนไลน์ · ใช้ท่าทางและฟังเสียงได้ในเครื่อง","Offline · local emotes and speech still work");if(emote)doEmote(emote);if(japanese)speak(japanese,true);return}sending=true;lastSend=Date.now();$("sendChat").disabled=true;try{await post("chat",{original,japanese,meaning,emote});if(emote)doEmote(emote);if(japanese)speak(japanese,true);playFX("tap");$("chatStatus").textContent=tr("ส่งแล้ว","Sent.");$("chatInput").value="";await sync()}catch(e){$("chatStatus").textContent=e.message}finally{sending=false;$("sendChat").disabled=false}}
function quick(p,withEmote=false){let original=p[prefs.lang]||p.en;sendMessage(original,p.jp,original,withEmote?p.emote:"")}
async function translateLocal(text,source,target){if(source===target)return text;const known=exactPhrase(text);if(known)return known[target==="ja"?"jp":target];if("Translator" in self){try{let av=await Translator.availability({sourceLanguage:source,targetLanguage:target});if(av==="available"||av==="downloadable"||av==="downloading"){let translator=await Translator.create({sourceLanguage:source,targetLanguage:target});try{return await translator.translate(text)}finally{translator.destroy?.()}}}catch{}}if(!prefs.translateConsent)throw Error(tr("เปิดอนุญาตแปลข้อความภายนอกก่อน หรือใช้ Quick chat","Enable external translation or use Quick chat."));return (await post("translate",{text,source,target})).translation}
async function submitTyped(e){e.preventDefault();if(sending)return;const original=$("chatInput").value.trim();if(!original)return;let source=$("chatLang").value,known=exactPhrase(original);if(known){await sendMessage(original,known.jp,known[prefs.lang]||known.en);return}let ja="",meaning=original;try{$("chatStatus").textContent=tr("กำลังแปล…","Translating…");$("sendChat").disabled=true;ja=source==="ja"?original:await translateLocal(original,source,"ja");if(source!==(prefs.lang||"th")){try{meaning=await translateLocal(original,source,prefs.lang||"th")}catch{meaning=""}}}catch(e){await sendMessage(original,"","");$("chatStatus").textContent=tr("ส่งต้นฉบับแล้ว · ไม่สามารถแปลได้","Original sent · translation unavailable");$("sendChat").disabled=false;return}await sendMessage(original,ja,meaning);$("sendChat").disabled=false}
$("chatForm").onsubmit=submitTyped;
Quick.forEach(p=>{let b=document.createElement("button");b.type="button";let t=document.createElement("span");t.textContent=p.icon+" "+p.jp;let sm=document.createElement("small");sm.textContent=p[prefs.lang]||p.th;b.append(t,sm);b.onclick=()=>quick(p);$("quickChats").append(b)});
const extraMotions=[["sit",{jp:"休憩しましょう。",th:"พักสักหน่อย",en:"Take a break",icon:"☕"}],["spin",{jp:"くるっと回ろう！",th:"หมุนตัว",en:"Twirl",icon:"↻"}],["stretch",{jp:"体を伸ばしましょう。",th:"ยืดตัว",en:"Stretch",icon:"🙆"}]];
for(let [type,p] of [["wave",Quick[0]],["bow",Quick[1]],["cheer",Quick[7]],["heart",Quick[6]],["dance",Quick[8]],...extraMotions]){let b=document.createElement("button");b.type="button";let e=document.createElement("span");e.className="emoji";e.textContent=p.icon;let j=document.createElement("strong");j.textContent=p.jp;let sm=document.createElement("small");sm.textContent=p[prefs.lang]||p.th;b.append(e,j,sm);b.onclick=()=>{close("emotePanel");doEmote(type);quick({...p,emote:type},true)};$("emoteChoices").append(b)}
$("emote").onclick=()=>open("emotePanel");$("chatToggle").onclick=$("onlineBadge").onclick=()=>{open("chatPanel");$("roomName").value=room;$("chatLang").value=prefs.lang||"th";$("agreeTranslate").checked=prefs.translateConsent;refreshChatLanguage();$("chatMute").textContent=prefs.chatVoice?"Voice on":"Voice off";if(!joined)join(room)};
function refreshChatLanguage(){Array.from($("quickChats").children).forEach((b,i)=>b.querySelector("small").textContent=Quick[i][prefs.lang]||Quick[i].th);let a=[Quick[0],Quick[1],Quick[7],Quick[6],Quick[8],...extraMotions.map(x=>x[1])];Array.from($("emoteChoices").children).forEach((b,i)=>b.querySelector("small").textContent=a[i]?.[prefs.lang]||a[i]?.th||b.querySelector("small").textContent)}
$("joinRoom").onclick=()=>join($("roomName").value);$("copyRoom").onclick=async()=>{let url=new URL(location.href);url.searchParams.set("room",room);try{await navigator.clipboard.writeText(url.href);$("chatStatus").textContent=tr("คัดลอกลิงก์แล้ว","Invite link copied")}catch{$("chatStatus").textContent=url.href}};
$("chatMute").onclick=()=>{prefs.chatVoice=!prefs.chatVoice;persist();$("chatMute").textContent=prefs.chatVoice?"Voice on":"Voice off";$("chatVoice").checked=prefs.chatVoice};
$("chatClear").onclick=()=>{$("chatLog").replaceChildren();$("chatPreview").replaceChildren()};$("agreeTranslate").onchange=e=>{prefs.translateConsent=e.target.checked;persist()};
let draft={...profile};
function avatarPath(v){return "https://thai-language-world.vercel.app/adventures/theme/ja-hero-"+(v%2)+"-0.webp"}
function preview(){let p=$("avatarPreview");p.src=avatarPath(draft.avatar);p.style.filter=draft.outfit?"hue-rotate("+[0,45,100,175,235,310][draft.outfit]+"deg)":"none";$("previewName").textContent=$("playerName").value||"Sora";Array.from($("avatarChoices").children).forEach((b,i)=>b.classList.toggle("active",draft.avatar===i));Array.from($("outfitChoices").children).forEach((b,i)=>b.classList.toggle("active",draft.outfit===i))}
for(let i=0;i<2;i++){let b=document.createElement("button"),img=document.createElement("img");img.src=avatarPath(i);img.alt="Style "+(i+1);b.append(img);b.onclick=()=>{draft.avatar=i;preview()};$("avatarChoices").append(b)}
["#4d8986","#ada267","#7aab70","#8798d3","#ce83c4","#d59080"].forEach((c,i)=>{let b=document.createElement("button");b.style.background=c;b.setAttribute("aria-label","Outfit colour "+(i+1));b.onclick=()=>{draft.outfit=i;preview()};$("outfitChoices").append(b)});
$("wardrobe").onclick=()=>{draft={...profile};$("playerName").value=profile.name;preview();open("characterPanel")};$("playerName").oninput=preview;$("saveCharacter").onclick=()=>{Object.assign(profile,draft,{name:$("playerName").value.trim().slice(0,20)||"Sora"});try{localStorage.setItem("sakura-profile",JSON.stringify(profile))}catch{}close("characterPanel");notify(tr("บันทึกตัวละครแล้ว","Character saved"));sync()};
$("run").onclick=()=>{G.runToggle=!G.runToggle;$("run").classList.toggle("active",G.runToggle)};$("jump").onclick=jump;
const music=$("music");let audioUnlocked=false,fxBank=new Map(),footTimer,musicStarting=false;
function musicButton(){const b=$("audioToggle");if(!b)return;b.textContent=music.paused?"🔇":"🔊";b.title=music.paused?"Start music":"Mute music";b.setAttribute("aria-label",b.title)}
function unlockAudio(){audioUnlocked=true;music.volume=Number(prefs.music);if(prefs.music>0&&music.paused&&!musicStarting){musicStarting=true;music.play().catch(()=>{}).finally(()=>{musicStarting=false;musicButton()})}musicButton()}
document.addEventListener("pointerdown",e=>{if(!e.target.closest("#audioToggle"))unlockAudio()},{capture:true});document.addEventListener("keydown",e=>{if(!e.target.closest("#audioToggle"))unlockAudio()},{capture:true});music.addEventListener("playing",musicButton);music.addEventListener("pause",musicButton);music.addEventListener("error",musicButton);
$("audioToggle").onclick=()=>{if(!music.paused){prefs.music=0;music.pause()}else{prefs.music=.45;music.volume=.45;unlockAudio()}$("musicVolume").value=prefs.music;persist();musicButton()};
function playFX(key){if(!audioUnlocked||!prefs.fx)return;let a=fxBank.get(key);if(!a){a=new Audio("assets/"+key+".mp3");fxBank.set(key,a)}a.volume=prefs.fx;a.currentTime=0;a.play().catch(()=>{})}
function refreshAudioSettings(){$("musicVolume").value=prefs.music;$("fxVolume").value=prefs.fx;$("sensitivity").value=prefs.sensitivity;$("invertLook").checked=prefs.invertLook;$("chatVoice").checked=prefs.chatVoice}
$("musicVolume").oninput=e=>{prefs.music=+e.target.value;music.volume=prefs.music;if(prefs.music===0)music.pause();else unlockAudio();persist();musicButton()};$("fxVolume").oninput=e=>{prefs.fx=+e.target.value;persist()};$("sensitivity").oninput=e=>{prefs.sensitivity=+e.target.value;persist()};$("invertLook").onchange=e=>{prefs.invertLook=e.target.checked;persist()};$("chatVoice").onchange=e=>{prefs.chatVoice=e.target.checked;persist()};
refreshAudioSettings();setInterval(()=>{if(G.walking&&!G.paused&&G.height<.02)playFX("step")},480);setOnline(false);$("roomName").value=room;
let lastRetry=0;setInterval(()=>{if(joined)sync();else if(!connecting&&prefs.lang&&Date.now()-lastRetry>12000){lastRetry=Date.now();join(room)}},2600);
if(prefs.lang)join(room);window.addEventListener("pagehide",()=>{try{navigator.sendBeacon("/api/leave",new Blob([JSON.stringify(state())],{type:"application/json"}))}catch{}});

