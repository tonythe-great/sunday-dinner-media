"use client";
import Link from "next/link";
import {useEffect,useState} from "react";
import {usePathname} from "next/navigation";
import {GA_ID,deleteAnalyticsCookies,loadGoogleAnalytics,track} from "@/lib/analytics";
const KEY="sd-analytics";
type Choice="accepted"|"declined";
function save(choice:Choice){try{localStorage.setItem(KEY,choice)}catch{/* storage blocked: ask again next visit */}}
function saved(){try{const v=localStorage.getItem(KEY);return v==="accepted"||v==="declined"?v:null}catch{return null}}
// Asks before any analytics loads, and reports links marked with clickEvent() so pages stay
// server-rendered. The footer's "Cookie choices" button reopens the question.
export default function Analytics(){
 const pathname=usePathname();
 const [choice,setChoice]=useState<Choice|null>(null);
 const [asking,setAsking]=useState(false);
 useEffect(()=>{if(!GA_ID)return;const v=saved();setChoice(v);setAsking(!v)},[]);
 // Must stay above the studios_view effect so the tag exists before the first event.
 useEffect(()=>{if(GA_ID&&choice==="accepted")loadGoogleAnalytics()},[choice]);
 useEffect(()=>{if(choice==="accepted"&&pathname.replace(/\/$/,"")==="/studios")track("studios_view")},[pathname,choice]);
 useEffect(()=>{
  function onClick(e:MouseEvent){
   const target=e.target as Element;
   if(target.closest("[data-cookie-choices]")){setAsking(true);return}
   const link=target.closest<HTMLAnchorElement>("a[data-event]");
   if(!link)return;
   const {event,location,division}=link.dataset;
   const params:Record<string,string>={cta_location:location??""};
   if(division)params.division_name=division;
   if(event==="authority_engine_click")params.destination_domain=link.hostname;
   track(event as Parameters<typeof track>[0],params);
  }
  // Capture phase: read the page path before client-side navigation changes it.
  document.addEventListener("click",onClick,true);
  return ()=>document.removeEventListener("click",onClick,true);
 },[]);
 function decide(next:Choice){
  save(next);setAsking(false);
  // A loaded tag cannot be unloaded, so withdrawing clears its cookies and reloads without it.
  if(next==="declined"&&window.gtag){deleteAnalyticsCookies();window.location.reload();return}
  setChoice(next);
 }
 if(!asking)return null;
 return <section className="consent-bar" aria-label="Analytics cookies"><div className="shell">
  <p>May we use Google Analytics cookies to see how the site is used? <Link href="/privacy">Privacy</Link></p>
  <div><button type="button" className="btn btn-outline-light" onClick={()=>decide("declined")}>Decline</button><button type="button" className="btn btn-outline-light" onClick={()=>decide("accepted")}>Accept</button></div>
 </div></section>;
}
