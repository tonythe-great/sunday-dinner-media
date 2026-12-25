import Link from "next/link";
import type {clickEvent} from "@/lib/analytics";
export function Button({href,children,variant="primary",...rest}:{href:string;children:React.ReactNode;variant?:string}&Partial<ReturnType<typeof clickEvent>>){return <Link className={"btn btn-"+variant} href={href} {...rest}>{children}</Link>}
export function Intro({eyebrow,title,children}:{eyebrow:string;title:string;children:React.ReactNode}){return <div className="intro shell"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><div className="lede">{children}</div></div>}
export function Closing(){return <section className="closing"><div className="shell text-center"><p className="eyebrow">Different Cities. Same Table.</p><h2>There's always room for one more.</h2><p>Come for the food. Stay for the conversation. Leave with something meaningful.</p><div className="actions justify-center"><Button href="/join" variant="cream">Save Me a Seat</Button><Button href="/partner" variant="outline-light">Partner With Us</Button></div><p className="signoff">See You Sunday.</p></div></section>}
export function Values(){return <section className="section values"><div className="shell"><div className="section-heading"><p className="eyebrow">Our philosophy</p><h2>What we bring to the table.</h2></div><div className="values-grid">{[["Gratitude","Appreciate how far you've come and the people who helped you get there."],["Growth","Stay curious, challenge your perspective, and never stop becoming."],["Vitality","Build a life as fulfilling personally as it is professionally."]].map(([h,t])=><article key={h}><h3>{h}</h3><p>{t}</p></article>)}</div><p className="values-note">We believe success means more when you have people to share it with.</p></div></section>}
export const faqs=[
 ["Is Sunday Dinner a networking event?","Not in the traditional sense. Sunday Dinner is a curated dining and conversation experience designed to help people build meaningful relationships naturally."],
 ["Do I have to own a business to attend?","No. We welcome entrepreneurs, professionals, creators, community leaders, and people who are intentional about their personal and professional growth."],
 ["How much does it cost to attend?","Pricing varies by experience, location, and included media deliverables. Full details are provided before you confirm your seat."],
 ["Can my organization host a private Sunday Dinner?","Yes. We create private and recurring experiences for organizations looking to strengthen their communities and increase engagement."],
 ["Will I receive photos and videos?","Media deliverables vary by experience. Included photography and video content will be communicated before booking."],
 ["Can my company sponsor an experience?","Yes. We offer sponsorship opportunities across our dining experiences, podcast, and digital content."],
 ["Where are Sunday Dinner experiences held?","We are based in Columbia, South Carolina, with plans for future experiences across the state."],
 ["How can I become a venue partner?","We welcome property owners, real estate professionals, hospitality businesses, and unique venues interested in hosting an experience."]];
export function FAQ({items=faqs}:{items?:string[][]}){return <section className="section faq shell" id="faq"><div><p className="eyebrow">Before you pull up a chair</p><h2>A few things to know.</h2></div><div>{items.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section>}

const partnerships=[
 ["Experience Partnerships","Become part of our private dinners, signature events and curated experiences.","Create meaningful connections through thoughtful brand integration and in-person experiences."],
 ["Media Partnerships","Support original conversations, interviews and content that highlight the people shaping business and culture.","Become part of stories that reflect your brand’s values and interests."],
 ["Creative Collaborations","Work with us to create meaningful brand experiences, exclusive products and original stories.","Bring your brand into the culture through thoughtful creative partnerships."]];
export function PartnershipTypes(){return <ul className="trio">{partnerships.map(([name,...text])=><li key={name}><h3>{name}</h3>{text.map(t=><p key={t}>{t}</p>)}</li>)}</ul>}
