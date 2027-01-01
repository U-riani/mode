// HTTP integration checks against the production build (not browser/device tests).
import {test,before,after} from 'node:test';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {setTimeout as delay} from 'node:timers/promises';
const origin='http://127.0.0.1:43127';
let server,logs='';
before(async()=>{
 server=spawn(process.execPath,['node_modules/next/dist/bin/next','start','--hostname','127.0.0.1','--port','43127'],{stdio:['ignore','pipe','pipe']});
 for(const stream of [server.stdout,server.stderr])stream.on('data',chunk=>{logs+=String(chunk)});
 for(let i=0;i<80;i++){
  if(server.exitCode!==null)throw Error('Next server exited: '+logs);
  try{const res=await fetch(origin+'/',{signal:AbortSignal.timeout(2000)});await res.text();if(res.ok)return}catch{}
  await delay(250);
 }
 throw Error('Next server was not ready: '+logs);
});
after(async()=>{
 if(!server||server.exitCode!==null)return;
 await new Promise(resolve=>{server.once('exit',resolve);server.kill();});
});
test('direct product URL renders a dedicated product destination',async()=>{
 const res=await fetch(origin+'/products/35');
 assert.equal(res.status,200);
 const html=await res.text();
 assert.match(html,/<h1[^>]*>Washed black oversized jeans<\/h1>/);
 assert.match(html,/Browse Shop/);
 assert.match(html,/Make an offer|Add to bag|Auction room/);
});
test('legacy and zero-padded product URLs redirect to a single stable path',async()=>{
 for(const path of ['/?product=35&search=denim','/products/035']){
  const res=await fetch(origin+path,{redirect:'manual'});
  assert.ok([307,308].includes(res.status),path+' '+res.status);
  const destination=new URL(res.headers.get('location'),origin);
  assert.equal(destination.pathname,'/products/35');
  assert.equal(destination.search,'');
 }
});
test('unknown and malformed IDs render an unavailable product destination',async()=>{
 for(const path of ['/products/999999999','/products/abc','/products/0','/products/unavailable','/?product=abc']){
  const res=await fetch(origin+path);
  assert.equal(res.status,404,path);
  const html=await res.text();
  assert.match(html,/<h1[^>]*>Product unavailable<\/h1>/);
  assert.match(html,/Browse Shop/);
 }
});
