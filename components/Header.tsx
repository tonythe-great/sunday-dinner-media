"use client";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {useEffect,useRef,useState} from "react";
import {clickEvent} from "@/lib/analytics";
import {APPLY_HREF,APPLY_LABEL,DIVISIONS,PARTNERSHIPS_HREF} from "@/lib/site";
export default function Header(){
 const [open,setOpen]=useState(false);
 const toggle=useRef<HTMLButtonElement>(null);
 const path=usePathname().replace(/\/$/,"");
 const close=()=>setOpen(false);
 useEffect(()=>{
  if(!open)return;
  const onKey=(e:KeyboardEvent)=>{if(e.key==="Escape"){setOpen(false);toggle.current?.focus()}};
  document.addEventListener("keydown",onKey);
  return ()=>document.removeEventListener("keydown",onKey);
 },[open]);
 return <header className="header"><div className="nav-shell">
  <Link href="/" aria-label="Sunday Dinner home" onClick={close} className="brand"><img src="/images/wordmark.png" alt="Sunday Dinner" width="142" height="65"/></Link>
  <button ref={toggle} type="button" className="menu-toggle" aria-label="Menu" aria-expanded={open} aria-controls="site-nav" onClick={()=>setOpen(!open)}><span aria-hidden>{open?"×":"☰"}</span></button>
  <nav id="site-nav" className={open?"nav open":"nav"} aria-label="Main navigation">
   {DIVISIONS.map(d=><Link key={d.name} href={d.href} aria-current={path===d.href?"page":undefined} onClick={close} {...clickEvent("division_click","header",d.name)}>{d.name}</Link>)}
   <Link href={PARTNERSHIPS_HREF} aria-current={path===PARTNERSHIPS_HREF?"page":undefined} onClick={close}>Partnerships</Link>
  </nav>
  <Link href={APPLY_HREF} className="btn btn-cream header-apply" {...clickEvent("membership_apply_click","header")}>{APPLY_LABEL}</Link>
 </div></header>
}
