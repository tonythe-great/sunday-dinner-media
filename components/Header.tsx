import Link from "next/link";
import {APPLY_HREF,APPLY_LABEL} from "@/lib/site";
// Public site is limited to the home page and the membership application.
// The other pages still exist in the code; public/_redirects sends them to the home page.
export default function Header(){
 return <header className="header"><div className="nav-shell"><Link href="/" aria-label="Sunday Dinner home" className="brand"><img src="/images/wordmark.png" alt="Sunday Dinner" width="142" height="65"/></Link><Link href={APPLY_HREF} className="btn btn-cream header-apply">{APPLY_LABEL}</Link></div></header>
}
