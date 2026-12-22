import type {Metadata} from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";
import {INSTAGRAM_URL} from "@/lib/site";
const ORGANIZATION={"@context":"https://schema.org","@type":"Organization",name:"Sunday Dinner",url:"https://sundaydinnerworldwide.com",logo:"https://sundaydinnerworldwide.com/images/wordmark.png",sameAs:[INSTAGRAM_URL]};
export const metadata:Metadata={
 title:{default:"Sunday Dinner — A Private Community for Entrepreneurs & Corporate Professionals",template:"%s | Sunday Dinner"},
 description:"Sunday Dinner is a private lifestyle community and media brand for entrepreneurs and corporate professionals. Curated experiences, original stories and exceptional company. Membership is by application and approval.",
 metadataBase:new URL(process.env.NEXT_PUBLIC_SITE_URL||"http://localhost:3000"),
 openGraph:{title:"Sunday Dinner — Where Ambition Meets Community.",description:"Curated experiences. Original stories. Exceptional company. A private community for entrepreneurs and corporate professionals. Membership is by application and approval.",type:"website",siteName:"Sunday Dinner",images:[{url:"/images/hero.webp",alt:"An intimate dining table with guests in conversation"}]},
 twitter:{card:"summary_large_image",title:"Sunday Dinner — Where Ambition Meets Community.",description:"Curated experiences. Original stories. Exceptional company. A private community for entrepreneurs and corporate professionals. Membership is by application and approval.",images:["/images/hero.webp"]},
 icons:{icon:"/images/profile.webp"}
};
export default function RootLayout({children}:{children:React.ReactNode}){
 return <html lang="en"><body><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(ORGANIZATION)}}/><a href="#main" className="skip">Skip to content</a><Header/><main id="main">{children}</main><Footer/></body></html>
}
