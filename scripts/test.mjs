import {DatabaseSync} from "node:sqlite";
import {readFile} from "node:fs/promises";
import assert from "node:assert/strict";
import {randomUUID} from "node:crypto";
import worker from "../dist/server/index.js";
const sql=new DatabaseSync(":memory:");sql.exec(await readFile("drizzle/0000_sakura_online.sql","utf8"));
class Statement{constructor(query,values=[]){this.q=query;this.v=values}bind(...v){return new Statement(this.q,v)}async first(){return sql.prepare(this.q).get(...this.v)||null}async run(){return sql.prepare(this.q).run(...this.v)}async all(){return {results:sql.prepare(this.q).all(...this.v)}}}
const DB={prepare:q=>new Statement(q),batch:async stmts=>Promise.all(stmts.map(s=>/^(SELECT)/i.test(s.q)?s.all():s.run()))};
const req=async(path,body)=>{let r=await worker.fetch(new Request("https://test.example"+path,{method:body?"POST":"GET",headers:{"content-type":"application/json"},body:body?JSON.stringify(body):undefined}),{DB});return {status:r.status,body:body?await r.json():await r.arrayBuffer()}};
const a={id:randomUUID(),token:randomUUID(),room:"test",name:"Sora",x:1,z:2,avatar:0,outfit:1},b={id:randomUUID(),token:randomUUID(),room:"test",name:"Aoi",x:3,z:4,avatar:1};
assert.equal((await req("/api/join",a)).status,200);assert.equal((await req("/api/join",b)).status,200);
let s=await req("/api/sync",a);assert.equal(s.body.players.length,2);assert(!s.body.players.some(p=>p.token));
assert.equal((await req("/api/chat",{...a,original:"Hello",japanese:"こんにちは",meaning:"สวัสดี",emote:"wave"})).status,200);
s=await req("/api/sync",b);assert.equal(s.body.messages.length,1);assert.equal(s.body.messages[0].japanese,"こんにちは");
assert.equal((await req("/api/chat",{...a,original:"spam"})).status,429);
assert.equal((await req("/api/sync",{...a,token:b.token})).status,401);
assert.equal((await req("/api/leave",a)).status,200);s=await req("/api/sync",b);assert.equal(s.body.players.length,1);
assert.equal((await req("/")).status,200);assert.equal((await req("/assets/music.mp3")).status,200);
console.log("PASS: two-player presence, chat, session auth, rate limit, leave, static and music routes");
