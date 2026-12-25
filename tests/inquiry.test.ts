import {test} from "node:test";
import assert from "node:assert/strict";
import worker from "../worker/index.ts";

const URL_="https://site.test/api/partnership-inquiry";
const valid={name:"Ada Lee",email:"ada@brand.com",organization:"Brand Co",jobTitle:"CMO",partnershipType:"Product integration",goals:"Meet people.\nHost a dinner."};
function setup({allowed=true,fails=false}={}){
 const sent:Record<string,unknown>[]=[];
 const env={ASSETS:{fetch:async()=>new Response("asset")},INQUIRY_LIMIT:{limit:async()=>({success:allowed})},INQUIRY_FROM:"from@site.test",INQUIRY_TO:"to@site.test",
  INQUIRY_EMAIL:{send:async(m:Record<string,unknown>)=>{if(fails)throw Object.assign(new Error("ada@brand.com"),{code:"E_TEST"});sent.push(m)}}};
 const post=(body:unknown,headers:Record<string,string>={})=>worker.fetch(new Request(URL_,{method:"POST",headers:{Origin:"https://site.test","Content-Type":"application/json",...headers},body:typeof body==="string"?body:JSON.stringify(body)}),env);
 return {env,post,sent};
}

test("emails a valid inquiry with the visitor as reply-to",async()=>{
 const {post,sent}=setup();const res=await post(valid);
 assert.equal(res.status,200);assert.deepEqual(await res.json(),{ok:true});
 assert.equal(sent.length,1);assert.equal(sent[0].to,"to@site.test");assert.equal(sent[0].replyTo,"ada@brand.com");
 assert.match(String(sent[0].text),/Meet people\.\nHost a dinner\./);
});
test("rejects missing and invalid fields without sending",async()=>{
 const {post,sent}=setup();
 for(const bad of [{name:" "},{email:"nope"},{email:"a@b.com,c@d.com"},{jobTitle:""},{partnershipType:"Anything"},{budget:"$1"},{website:"javascript:alert(1)"},{goals:"x".repeat(2001)},{name:["a"]},{extra:"bot"}])
  assert.equal((await post({...valid,...bad})).status,400,JSON.stringify(bad).slice(0,60));
 assert.equal((await post("{")).status,400);assert.equal((await post("null")).status,400);assert.equal(sent.length,0);
});
test("keeps line breaks out of single-line fields",async()=>{
 const {post,sent}=setup();await post({...valid,organization:"Brand\r\nBcc: x@y.com"});
 assert.equal(sent[0].subject,"Partnership inquiry: Brand Bcc: x@y.com");
});
test("rejects other sites, other formats, other methods and oversized bodies",async()=>{
 const {post,env,sent}=setup();
 assert.equal((await post(valid,{Origin:"https://evil.test"})).status,403);
 assert.equal((await post(valid,{"Content-Type":"text/plain"})).status,403);
 assert.equal((await worker.fetch(new Request(URL_),env)).status,405);
 assert.equal((await post({...valid,additional:"x".repeat(20_001)})).status,413);
 assert.equal(sent.length,0);
});
test("limits repeated attempts",async()=>{const {post,sent}=setup({allowed:false});assert.equal((await post(valid)).status,429);assert.equal(sent.length,0)});
test("reports a failed email as a failure and logs no personal details",async t=>{
 const log=t.mock.method(console,"error",()=>{});const {post}=setup({fails:true});
 assert.equal((await post(valid)).status,502);assert.doesNotMatch(JSON.stringify(log.mock.calls.map(c=>c.arguments)),/ada|brand/i);
});
test("serves everything else from static files",async()=>{
 const {env}=setup();assert.equal(await (await worker.fetch(new Request("https://site.test/studios/"),env)).text(),"asset");
 assert.equal((await worker.fetch(new Request("https://site.test/api/other"),env)).status,404);
});
