// Runs only for /api/* (see run_worker_first in wrangler.jsonc). Every other address is a static file.
import {inquiryEmail,parseInquiry} from "./inquiry.ts";

type Env={
 ASSETS:{fetch(request:Request):Promise<Response>};
 INQUIRY_EMAIL:{send(message:{from:{email:string;name:string};to:string;subject:string;text:string;replyTo:string}):Promise<unknown>};
 INQUIRY_LIMIT:{limit(options:{key:string}):Promise<{success:boolean}>};
 INQUIRY_FROM:string;
 INQUIRY_TO:string;
};
const MAX_BYTES=20_000;
const reply=(status:number,error?:string)=>Response.json(error?{error}:{ok:true},{status,headers:{"Cache-Control":"no-store"}});
const UNAVAILABLE="We couldn’t send your inquiry right now. Please try again, or email us directly.";

async function partnershipInquiry(request:Request,env:Env):Promise<Response>{
 if(request.method!=="POST")return reply(405,"Method not allowed.");
 // Only this site's own pages may submit. Requiring JSON also blocks plain cross-site form posts.
 if(request.headers.get("Origin")!==new URL(request.url).origin||!request.headers.get("Content-Type")?.startsWith("application/json"))return reply(403,"This request was not accepted.");
 const {success}=await env.INQUIRY_LIMIT.limit({key:request.headers.get("CF-Connecting-IP")??"unknown"});
 if(!success)return reply(429,"Too many attempts. Please wait a minute and try again.");
 if(Number(request.headers.get("Content-Length"))>MAX_BYTES)return reply(413,"Your inquiry is too long.");
 const body=await request.text();
 if(body.length>MAX_BYTES)return reply(413,"Your inquiry is too long.");
 let input:unknown;
 try{input=JSON.parse(body)}catch{return reply(400,"Please complete the form and try again.")}
 const result=parseInquiry(input);
 if("error" in result)return reply(400,result.error);
 try{
  await env.INQUIRY_EMAIL.send({from:{email:env.INQUIRY_FROM,name:"Sunday Dinner Website"},to:env.INQUIRY_TO,...inquiryEmail(result.inquiry)});
 }catch(error){
  // Log the failure code only, never what the visitor wrote.
  console.error("Partnership inquiry email failed",(error as {code?:string}).code??"unknown");
  return reply(502,UNAVAILABLE);
 }
 return reply(200);
}

const worker={
 async fetch(request:Request,env:Env):Promise<Response>{
  const {pathname}=new URL(request.url);
  if(pathname==="/api/partnership-inquiry"){
   try{return await partnershipInquiry(request,env)}catch{console.error("Partnership inquiry endpoint failed");return reply(500,UNAVAILABLE)}
  }
  if(pathname.startsWith("/api/"))return reply(404,"Not found.");
  return env.ASSETS.fetch(request);
 }
};
export default worker;
