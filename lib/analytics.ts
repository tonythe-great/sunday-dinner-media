// Conversion events. No analytics product is installed on this site yet: until an approved GA4 tag
// defines window.gtag, every call here does nothing and no data leaves the browser.
// Only send page paths and fixed labels. Never send names, emails or anything typed into a form.
type EventName="membership_apply_click"|"studios_view"|"brand_partner_click"|"sponsorship_form_start"|"authority_engine_click"|"division_click";
declare global{interface Window{gtag?:(command:"event",name:string,params:Record<string,string>)=>void}}
export function track(name:EventName,params:Record<string,string>={}){
 window.gtag?.("event",name,{page_path:window.location.pathname,...params});
}
/** Spread onto a link; components/Analytics.tsx reports the click. */
export function clickEvent(name:EventName,location:string,division?:string){
 return {"data-event":name,"data-location":location,...(division?{"data-division":division}:{})};
}
