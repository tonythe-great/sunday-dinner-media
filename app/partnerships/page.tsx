import {Suspense} from "react";
import InquiryForm from "@/components/InquiryForm";
import {Button,PartnershipTypes} from "@/components/Sections";
import {clickEvent} from "@/lib/analytics";
import {pageJsonLd,pageMetadata} from "@/lib/seo";
import {PARTNER_LABEL} from "@/lib/site";

const page={
 path:"/partnerships/",
 title:"Brand Partnerships & Sponsorships | Sunday Dinner Worldwide",
 description:"Partner with Sunday Dinner through curated experiences, original media, event sponsorships and meaningful creative collaborations.",
 ogTitle:"Become Part of the Culture | Sunday Dinner Partnerships",
 ogDescription:"Connect your brand with entrepreneurs and corporate professionals through curated experiences, original content and creative partnerships."
};
export const metadata=pageMetadata(page);

const opportunities=["Event sponsorship","Original series sponsorship","Branded storytelling","Product integration","Creative collaborations","On-site brand experiences","Professional content opportunities"];

export default function Partnerships(){return <>
<script type="application/ld+json" dangerouslySetInnerHTML={{__html:pageJsonLd(page,"Partnerships")}}/>
<section className="section shell split page-hero">
 <div className="split-copy lp-prose">
  <p className="eyebrow">Sunday Dinner Partnerships</p>
  <h1>More Than Exposure. Meaningful Connections.</h1>
  <p>Partner with Sunday Dinner to connect your brand with entrepreneurs, corporate professionals and business leaders through curated experiences, original content and creative collaborations.</p>
  <p>We believe the strongest partnerships are built around shared values, relevant audiences and meaningful experiences.</p>
  <Button href="#inquiry" {...clickEvent("brand_partner_click","partnerships_hero")}>{PARTNER_LABEL}</Button>
 </div>
 <figure><div className="photo portrait"><img src="/images/people-photo.webp" alt="Guests laughing together around a candlelit dinner table" width="508" height="1024" fetchPriority="high"/></div><figcaption>Concept photography</figcaption></figure>
</section>

<section className="section band" aria-labelledby="opportunities-title">
 <div className="shell">
  <h2 id="opportunities-title" className="lp-center-title">Partnership Opportunities</h2>
  <PartnershipTypes/>
 </div>
</section>

<section className="section forest lp-for" aria-labelledby="why-title">
 <div className="shell lp-narrow">
  <p className="eyebrow">Why partner with Sunday Dinner?</p>
  <h2 id="why-title">Be Part of the Conversation.</h2>
  <p>Our approach brings brands into experiences and stories that matter to our community.</p>
  <p>Rather than treating sponsorship as simple logo placement, we explore thoughtful ways for partners to contribute to the experience.</p>
  <p>Potential partnership opportunities may include:</p>
  <ul className="lp-paths">{opportunities.map(o=><li key={o}>{o}</li>)}</ul>
  <p className="lp-note">All partnership opportunities are subject to availability, audience fit and agreed deliverables.</p>
 </div>
</section>

<section className="closing lp-final" aria-labelledby="partner-final">
 <div className="shell lp-narrow text-center">
  <h2 id="partner-final">Let’s Build Something Worth Talking About.</h2>
  <p>Tell us about your brand, your goals and how you would like to connect with our community.</p>
  <p>We’ll explore whether there is an opportunity to create something meaningful together.</p>
  <div className="lp-center"><div className="lp-apply"><Button href="#inquiry" variant="cream" {...clickEvent("brand_partner_click","partnerships_final_cta")}>{PARTNER_LABEL}</Button></div></div>
 </div>
</section>

<section id="inquiry" className="shell form-layout" aria-labelledby="inquiry-title">
 <div className="form-intro">
  <h2 id="inquiry-title">Let’s Explore a Partnership.</h2>
  <p>Tell us about your brand and what you’re looking to accomplish.</p>
 </div>
 <Suspense fallback={<p>Loading form…</p>}><InquiryForm kind="partner" recipient={process.env.NEXT_PUBLIC_INQUIRY_EMAIL||""}/></Suspense>
</section>
</>}
