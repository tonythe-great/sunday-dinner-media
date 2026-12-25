// Conversion events for Google Analytics 4. Without NEXT_PUBLIC_GA_ID, or until a visitor accepts
// analytics, window.gtag does not exist, every call here does nothing and Google is never contacted.
// Only send page paths and fixed labels. Never send names, emails or anything typed into a form.
export const GA_ID=process.env.NEXT_PUBLIC_GA_ID||"";
type EventName="membership_apply_click"|"studios_view"|"brand_partner_click"|"sponsorship_form_start"|"sponsorship_form_submit"|"authority_engine_click"|"division_click";
declare global{interface Window{dataLayer?:unknown[];gtag?:(...args:unknown[])=>void}}
export function track(name:EventName,params:Record<string,string>={}){
 window.gtag?.("event",name,{page_path:window.location.pathname,...params});
}
/** Spread onto a link; components/Analytics.tsx reports the click. */
export function clickEvent(name:EventName,location:string,division?:string){
 return {"data-event":name,"data-location":location,...(division?{"data-division":division}:{})};
}
/** Loads Google Analytics. Call only after the visitor has accepted. */
export function loadGoogleAnalytics(){
 if(window.gtag)return;
 const queue:unknown[]=window.dataLayer=window.dataLayer||[];
 // Google's tag requires the arguments object itself, not an array.
 window.gtag=function(){queue.push(arguments)};
 window.gtag("js",new Date());
 window.gtag("config",GA_ID,{allow_google_signals:false,allow_ad_personalization_signals:false});
 const script=document.createElement("script");
 script.async=true;script.src="https://www.googletagmanager.com/gtag/js?id="+GA_ID;
 document.head.append(script);
}
export function deleteAnalyticsCookies(){
 const names=document.cookie.split("; ").map(c=>c.split("=")[0]).filter(n=>n.startsWith("_ga"));
 const parts=location.hostname.split(".");
 for(const name of names)for(const domain of ["",...parts.slice(0,-1).map((_,i)=>"; domain=."+parts.slice(i).join("."))])
  document.cookie=name+"=; path=/; max-age=0"+domain;
}
