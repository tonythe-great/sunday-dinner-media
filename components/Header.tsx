"use client";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {useState} from "react";
const links=[["The Experience","/experience"],["For Organizations","/organizations"],["The Podcast","/podcast"],["Our Story","/about"]];
export default function Header(){
 const [open,setOpen]=useState(false); const pathname=usePathname();
 return <header className="header"><div className="nav-shell"><Link href="/" aria-label="Sunday Dinner home" onClick={()=>setOpen(false)} className="brand"><img src="/images/wordmark.png" alt="Sunday Dinner" width="142" height="65"/></Link><button className="menu-toggle" aria-expanded={open} aria-controls="site-nav" onClick={()=>setOpen(!open)}>{open?"Close":"Menu"} <span aria-hidden>{open?"×":"☰"}</span></button><nav id="site-nav" className={open?"nav open":"nav"} aria-label="Main navigation">{links.map(([name,url])=><Link key={url} href={url} aria-current={pathname===url?"page":undefined} onClick={()=>setOpen(false)}>{name}</Link>)}<Link href="/join" className="btn btn-cream" onClick={()=>setOpen(false)}>Save Me a Seat</Link></nav></div></header>
}
