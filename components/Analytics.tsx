"use client";
import {useEffect} from "react";
import {usePathname} from "next/navigation";
import {track} from "@/lib/analytics";
// One listener for every link marked with clickEvent(), so pages stay server-rendered.
export default function Analytics(){
 const pathname=usePathname();
 useEffect(()=>{if(pathname.replace(/\/$/,"")==="/studios")track("studios_view")},[pathname]);
 useEffect(()=>{
  function onClick(e:MouseEvent){
   const link=(e.target as Element).closest<HTMLAnchorElement>("a[data-event]");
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
 return null;
}
