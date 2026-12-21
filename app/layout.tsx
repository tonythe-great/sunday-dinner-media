import type {Metadata} from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";
export const metadata:Metadata={
 title:{default:"Sunday Dinner — Good Food. Better Conversations.",template:"%s | Sunday Dinner"},
 description:"Sunday Dinner is a private lifestyle community and media brand for entrepreneurs and corporate professionals. Curated experiences, original stories and exceptional company. Membership is by application and approval.",
 metadataBase:new URL(process.env.NEXT_PUBLIC_SITE_URL||"http://localhost:3000"),
 openGraph:{title:"Different Cities. Same Table.",description:"Good people. Good food. Meaningful conversations. Find your seat at Sunday Dinner.",type:"website",siteName:"Sunday Dinner",images:[{url:"/images/hero.webp",alt:"An intimate dining table with guests in conversation"}]},
 twitter:{card:"summary_large_image",title:"Sunday Dinner — Different Cities. Same Table.",images:["/images/hero.webp"]},
 icons:{icon:"/images/profile.webp"}
};
export default function RootLayout({children}:{children:React.ReactNode}){
 return <html lang="en"><body><a href="#main" className="skip">Skip to content</a><Header/><main id="main">{children}</main><Footer/></body></html>
}
