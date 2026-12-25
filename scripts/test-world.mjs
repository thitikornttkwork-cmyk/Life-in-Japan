import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const window={};
const context=vm.createContext({window,document:{querySelector:()=>({getContext:()=>({setTransform(){}}),style:{}})},Image:class{},innerWidth:1200,innerHeight:720,devicePixelRatio:1,addEventListener(){},requestAnimationFrame(){},performance:{now:()=>0},console});
for(const f of ['full-vocab.js','data.js','dialogues.js','world.js'])vm.runInContext(fs.readFileSync('client/'+f,'utf8'),context,{filename:f});
const stats=vm.runInContext(`(()=>{
 const start=residents.map(n=>[n.x,n.z]);const first=pets.map(n=>[n.x,n.z]);
 G.x=0;G.z=-10;G.paused=false;
 let moved=new Set(),petMoved=new Set();
 for(let i=0;i<2400;i++){moveTown(.033);for(let j=0;j<residents.length;j++)if(Math.hypot(residents[j].x-start[j][0],residents[j].z-start[j][1])>.2)moved.add(j);for(let j=0;j<pets.length;j++)if(Math.hypot(pets[j].x-first[j][0],pets[j].z-first[j][1])>.2)petMoved.add(j)}
 return {npc:NPC.length,walkers:walkers.length,animals:pets.length,types:new Set(pets.map(p=>p.type)).size,moved:moved.size,petMoved:petMoved.size,questNearby:NPC.every(n=>Math.abs(n.z-n.homeZ)<=1.56),words:vocabulary.length,conversations:Object.values(conversationBooks).map(a=>a.length),props:props.length};
})()`,context);
console.log(stats);
assert.equal(stats.npc,6);assert.equal(stats.walkers,18);assert.equal(stats.animals,12);assert.equal(stats.types,5);
assert(stats.moved>=20);assert(stats.petMoved>=10);assert(stats.questNearby);assert.equal(stats.words,2965);assert(stats.conversations.every(n=>n===100));
assert.equal(fs.readdirSync('client/assets').filter(x=>/^(walk|pet|decor)-/.test(x)).length,53);
console.log('PASS: autonomous residents, animals, dialogue counts and city artwork');
