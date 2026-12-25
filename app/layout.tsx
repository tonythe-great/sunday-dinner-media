import type {Metadata} from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Analytics from "@/components/Analytics";
import "./globals.css";
import {INSTAGRAM_URL} from "@/lib/site";
const ORGANIZATION={"@context":"https://schema.org","@type":"Organization",name:"Sunday Dinner",url:"https://sundaydinnerworldwide.com",logo:"https://sundaydinnerworldwide.com/images/wordmark.png",sameAs:[INSTAGRAM_URL]};
export const metadata:Metadata={
 title:{default:"Sunday Dinner — A Private Community for Entrepreneurs & Corporate Professionals",template:"%s | Sunday Dinner"},
 description:"Good Company Changes Everything. A private social community for entrepreneurs and corporate professionals who want more out of life, not just work.",
 metadataBase:new URL(process.env.NEXT_PUBLIC_SITE_URL||"http://localhost:3000"),
 openGraph:{title:"Sunday Dinner — Good Company Changes Everything.",description:"Good Company Changes Everything. A private social community for entrepreneurs and corporate professionals who want more out of life, not just work.",type:"website",siteName:"Sunday Dinner",images:[{url:"/images/hero.webp",alt:"An intimate dining table with guests in conversation"}]},
 twitter:{card:"summary_large_image",title:"Sunday Dinner — Good Company Changes Everything.",description:"Good Company Changes Everything. A private social community for entrepreneurs and corporate professionals who want more out of life, not just work.",images:["/images/hero.webp"]},
 icons:{icon:"/images/profile.webp"}
};
export default function RootLayout({children}:{children:React.ReactNode}){
 return <html lang="en"><body><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(ORGANIZATION)}}/><a href="#main" className="skip">Skip to content</a><Header/><main id="main">{children}</main><Footer/><Analytics/></body></html>
}
