import env from "@next/env"; const {loadEnvConfig}=env;
loadEnvConfig(process.cwd(),false);
const email=process.env.NEXT_PUBLIC_INQUIRY_EMAIL||"";
const site=process.env.NEXT_PUBLIC_SITE_URL||"";
const valid=/^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)&&!/@(?:example\.(?:com|org|net)|[^@]+\.invalid)$/i.test(email);
let canonical=false;try{const u=new URL(site);canonical=u.protocol==="https:"&&u.origin===site}catch{}
if(!valid||!canonical||process.env.SITE_PUBLIC!=="true"){
 console.error("Launch blocked: configure the confirmed real inquiry email, HTTPS canonical origin (no trailing slash), and SITE_PUBLIC=true.");
 process.exit(1)
}
const ga=process.env.NEXT_PUBLIC_GA_ID||"";
if(ga&&!/^G-[A-Z0-9]{6,}$/.test(ga)){console.error("Launch blocked: NEXT_PUBLIC_GA_ID must look like G-XXXXXXXXXX.");process.exit(1)}
console.log("Launch configuration validated.");
