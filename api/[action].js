// Independent Vercel multiplayer backend; supports Redis Cloud REDIS_URL and Upstash REST environment variables.
// No credentials are stored in this repository. Redis commands take constant, bounded inputs.
const SCRIPT = `
local room=KEYS[1]
local messages=KEYS[2]
local sequence=KEYS[3]
local a=ARGV[1]
local b=cjson.decode(ARGV[2])
local now=tonumber(ARGV[3])
local raw=redis.call('HGET',room,b.id)
local p=nil
if raw then p=cjson.decode(raw) end
if a=='join' then
 if p and p.token~=b.token then return cjson.encode({error='Session conflict',status=403}) end
 p=b.pose
 p.token=b.token;p.updated=now;p.sent=0;p.tw=0;p.tc=0
 if redis.call('HLEN',room)>=80 and not raw then
  local all=redis.call('HGETALL',room)
  for i=1,#all,2 do
   local v=cjson.decode(all[i+1])
   if v.updated<now-12000 then redis.call('HDEL',room,all[i]) end
  end
  if redis.call('HLEN',room)>=80 then return cjson.encode({error='Room full',status=429}) end
 end
 redis.call('HSET',room,b.id,cjson.encode(p))
 redis.call('EXPIRE',room,120)
 return cjson.encode({ok=true,room=b.room})
end
if not p or p.token~=b.token then return cjson.encode({error='Join again',status=401}) end
if a=='leave' then redis.call('HDEL',room,b.id);return cjson.encode({ok=true}) end
if a=='sync' then
 if now-p.updated>=300 then
  local v=b.pose;v.token=p.token;v.sent=p.sent;v.tw=p.tw;v.tc=p.tc;v.updated=now
  redis.call('HSET',room,b.id,cjson.encode(v));p=v
  redis.call('EXPIRE',room,120)
 end
 local all=redis.call('HGETALL',room);local people={}
 for i=1,#all,2 do
  local v=cjson.decode(all[i+1])
  if v.updated>=now-12000 then
   if #people<40 then v.token=nil;v.sent=nil;v.tw=nil;v.tc=nil;table.insert(people,v) end
  else redis.call('HDEL',room,all[i]) end
 end
 local msgs=redis.call('LRANGE',messages,0,79);local out={}
 for i=#msgs,1,-1 do
  local m=cjson.decode(msgs[i])
  if m.seq>b.after and m.created>now-7200000 then table.insert(out,m) end
 end
 return cjson.encode({ok=true,players=people,messages=out,room=b.room})
end
if a=='chat' then
 if now-p.sent<1600 then return cjson.encode({error='Please wait before sending again',status=429}) end
 p.sent=now;redis.call('HSET',room,b.id,cjson.encode(p))
 local seq=redis.call('INCR',sequence);redis.call('EXPIRE',sequence,86400)
 local m={seq=seq,player=b.id,name=p.name,original=b.original,japanese=b.japanese,meaning=b.meaning,emote=b.emote,created=now}
 redis.call('LPUSH',messages,cjson.encode(m));redis.call('LTRIM',messages,0,79);redis.call('EXPIRE',messages,7200)
 return cjson.encode({ok=true})
end
if a=='translate' then
 if now-p.sent<1600 or (now-p.tw<5000 and p.tc>=2) then return cjson.encode({error='Translation rate limit',status=429}) end
 if now-p.tw>=5000 then p.tw=now;p.tc=1 else p.tc=p.tc+1 end
 redis.call('HSET',room,b.id,cjson.encode(p))
 return cjson.encode({ok=true})
end
return cjson.encode({error='Not found',status=404})
`;
const txt=(s,n)=>typeof s==='string'?s.replace(/[\u0000-\u001f\u007f]/g,' ').trim().slice(0,n):'';
const valid=s=>typeof s==='string'&&/^[0-9a-f-]{36}$/.test(s);
const num=(v,a,b)=>Number.isFinite(v)?Math.min(b,Math.max(a,v)):0;
const emote=s=>['wave','bow','cheer','heart','dance'].includes(s)?s:'';
function respond(res,status,obj){res.setHeader('Cache-Control','no-store');return res.status(status).json(obj)}
// Reuse a bounded Redis Cloud connection in warm Vercel functions.
let cloudRedis;
function cloudConnection(url) {
 if(!cloudRedis||cloudRedis.status==='end') {
  const Redis=require('ioredis');
  cloudRedis=new Redis(url,{connectTimeout:5000,commandTimeout:7500,maxRetriesPerRequest:1,retryStrategy:times=>times<=1?150:null});
  cloudRedis.on('error',()=>{}); // Never log credentials or the connection URL.
 }
 return cloudRedis;
}
async function evalStore(args,cloudUrl,url,token) {
 if(cloudUrl) return await cloudConnection(cloudUrl).eval(...args.slice(1));
 const r=await fetch(url,{method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify(args),signal:AbortSignal.timeout(8000)});
 if(!r.ok)throw Error('Redis unavailable');
 const data=await r.json();if(data.error)throw Error('Redis error');
 return data.result;
}
module.exports=async function handler(req,res){
 if(req.method!=='POST')return respond(res,405,{error:'POST required'});
 const url=process.env.UPSTASH_REDIS_REST_URL||process.env.KV_REST_API_URL;
 const token=process.env.UPSTASH_REDIS_REST_TOKEN||process.env.KV_REST_API_TOKEN;
 const cloudUrl=process.env.REDIS_URL;
 if(!cloudUrl&&(!url||!token))return respond(res,503,{error:'Online database not configured'});
 const a=String(req.query.action||'');
 if(!['join','sync','chat','translate','leave'].includes(a))return respond(res,404,{error:'Not found'});
 let b=req.body;
 try{if(typeof b==='string')b=JSON.parse(b);if(!b||JSON.stringify(b).length>4000)return respond(res,400,{error:'Invalid request'})}catch{return respond(res,400,{error:'Invalid request'})}
 if(!valid(b.id)||!valid(b.token))return respond(res,400,{error:'Invalid session'});
 const room=txt(b.room,30).toLowerCase().replace(/[^a-z0-9_-]/g,'')||'sakura';
 const pose={id:b.id,name:txt(b.name,20)||'Sora',avatar:Math.round(num(b.avatar,0,4)),outfit:Math.round(num(b.outfit,0,5)),x:num(b.x,-17,17),z:num(b.z,-11,66),height:num(b.height,0,2),face:num(b.face,-20,20),moving:!!b.moving,running:!!b.running,emote:emote(b.emote)};
 const data={id:b.id,token:b.token,room,pose,after:Math.floor(num(b.after,0,9e12)),original:txt(b.original,140),japanese:txt(b.japanese,220),meaning:txt(b.meaning,220),emote:emote(b.emote)};
 if(a==='chat'&&!data.original)return respond(res,400,{error:'Empty message'});
 if(a==='translate'&&(!txt(b.text,140)||!['th','en','ja'].includes(b.source)||!['th','en','ja'].includes(b.target)))return respond(res,400,{error:'Invalid translation request'});
 try{
  const k='sakura:v1:{'+room+'}';
  const raw=await evalStore(['EVAL',SCRIPT,3,k+':players',k+':messages',k+':seq',a,JSON.stringify(data),Date.now()],cloudUrl,url,token);
  const out=JSON.parse(raw);if(!out.ok)return respond(res,out.status||400,{error:out.error});
  if(a==='sync'){if(!Array.isArray(out.players))out.players=[];if(!Array.isArray(out.messages))out.messages=[]}
  if(a==='translate'){
   let q=txt(b.text,140);if(b.source===b.target)return respond(res,200,{translation:q});
   const u=new URL('https://api.mymemory.translated.net/get');u.searchParams.set('q',q);u.searchParams.set('langpair',b.source+'|'+b.target);
   const t=await fetch(u,{signal:AbortSignal.timeout(7000)});const j=await t.json();
   if(!t.ok||Number(j.responseStatus)!==200||!j.responseData?.translatedText)return respond(res,503,{error:'Translation unavailable'});
   return respond(res,200,{translation:txt(j.responseData.translatedText,220)});
  }
  return respond(res,200,out)
 }catch(e){console.error('Sakura multiplayer:',a,e?.name||'Error');return respond(res,503,{error:'Online service unavailable'})}
};
