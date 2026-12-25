import {Button} from "@/components/Sections";
import {clickEvent} from "@/lib/analytics";
import {pageJsonLd,pageMetadata} from "@/lib/seo";
import {AUTHORITY_ENGINE_LABEL,NAUTIQ_URL,authorityEngineHref} from "@/lib/site";

const page={
 path:"/studios/",
 title:"Sunday Dinner Studios | Professional Media & Brand Storytelling",
 description:"Sunday Dinner Studios helps founders, businesses and brands share their expertise through professional video production, photography and original storytelling.",
 ogTitle:"Behind Every Great Brand Is a Story | Sunday Dinner Studios",
 ogDescription:"Professional media, founder interviews and brand storytelling from the creative production division of Sunday Dinner Media."
};
export const metadata=pageMetadata(page);

// Production capabilities, not packages: no pricing or per-service inquiry links.
const capabilities=[
 ["Founder Interviews","Professional conversations that highlight your experience, perspective and expertise."],
 ["Educational Content","Clear, engaging content that helps audiences understand what you know and why it matters."],
 ["Brand Storytelling","Visual stories that communicate your company’s identity, purpose and values."],
 ["Professional Video Production","Thoughtfully produced video content designed around your brand and audience."],
 ["Business & Lifestyle Photography","Professional imagery that captures the people, culture and personality behind your business."],
 ["Commercial Content Production","Media created to support business communication, brand visibility and approved marketing campaigns."]
];

function AuthorityEngine({placement,variant}:{placement:Parameters<typeof authorityEngineHref>[0];variant?:string}){
 return <Button href={authorityEngineHref(placement)} variant={variant} {...clickEvent("authority_engine_click",placement)}>{AUTHORITY_ENGINE_LABEL}</Button>;
}

// An "Our Work" section belongs after the Nautiq section once there is real, approved work to show.
export default function Studios(){return <>
<script type="application/ld+json" dangerouslySetInnerHTML={{__html:pageJsonLd(page,"Studios")}}/>
<section className="section shell split page-hero">
 <div className="split-copy lp-prose">
  <p className="eyebrow">Sunday Dinner Studios</p>
  <h1>Behind Every Great Brand Is a Story.</h1>
  <p>We help founders, businesses and organizations share their expertise, tell their stories and connect with the people who matter.</p>
  <p>From professional interviews and educational content to brand photography and commercial video production, we create media that reflects who you are and what you stand for.</p>
  <p className="lp-kicker">Your story. Our production.</p>
  <AuthorityEngine placement="studios"/>
 </div>
 <figure><div className="photo portrait"><img src="/images/podcast-photo.webp" alt="Two leather armchairs and microphones set up for an interview in a warmly lit study" width="508" height="1024" fetchPriority="high"/></div><figcaption>Concept photography</figcaption></figure>
</section>

<section className="section band" aria-labelledby="create-title">
 <div className="shell">
  <div className="lp-content-intro">
   <p className="eyebrow">What We Create</p>
   <h2 id="create-title">Stories Worth Sharing.</h2>
   <p>Great content starts with understanding who you are, what you believe and why your audience should care.</p>
   <p>We bring those stories to life through professional production and thoughtful storytelling.</p>
  </div>
  <ul className="trio">{capabilities.map(([name,text])=><li key={name}><h3>{name}</h3><p>{text}</p></li>)}</ul>
 </div>
</section>

<section className="section forest lp-for" aria-labelledby="approach-title">
 <div className="shell lp-narrow">
  <p className="eyebrow">Our Approach</p>
  <h2 id="approach-title">More Than a Camera. More Than Content.</h2>
  <p>We believe the best content begins with a meaningful story.</p>
  <p>Our approach combines creative direction, professional production and a clear understanding of the people you’re trying to reach.</p>
  <p>From the initial conversation to the final edit, every project is built around communicating your message with purpose.</p>
  <p className="lp-same">You bring the expertise.<br/>We bring it to life.</p>
 </div>
</section>

<section className="section shell split lp-split split-top" aria-labelledby="nautiq-title">
 <div>
  <p className="eyebrow">Where Creativity Meets Technology</p>
  <h2 id="nautiq-title">Great Content Should Lead Somewhere.</h2>
 </div>
 <div className="split-copy lp-prose">
  <p>Getting people interested in your business is only the beginning.</p>
  <p>Through our partnership with Nautiq AI, we connect professional storytelling with technology designed to help businesses turn attention into qualified opportunities.</p>
  <p>Sunday Dinner Studios creates the content.</p>
  <p>Nautiq AI builds the systems that help turn interest into action.</p>
  <p>Together, we support the Authority Engine, a customer acquisition partnership designed for established business advisory firms.</p>
  <p className="lp-kicker">Get Seen. Build Trust. Get Booked.</p>
  <div className="lp-apply"><AuthorityEngine placement="studios_partnership"/><p className="lp-note">In partnership with Nautiq AI.</p></div>
 </div>
</section>

<section className="closing lp-final" aria-labelledby="studios-final">
 <div className="shell lp-narrow text-center">
  <h2 id="studios-final">Your Expertise Deserves to Be Seen.</h2>
  <p>If you’re an established advisory firm looking to build authority and create new business opportunities, discover how professional media and modern technology can work together.</p>
  <div className="lp-center"><div className="lp-apply"><AuthorityEngine placement="studios_final_cta" variant="cream"/><p className="lp-note">Sunday Dinner Studios × Nautiq AI</p></div></div>
 </div>
</section>
<div className="credit"><div className="shell"><p>Professional media production by Sunday Dinner Studios.</p><p>Customer acquisition technology in partnership with <a href={NAUTIQ_URL}>Nautiq AI</a>.</p></div></div>
</>}
