import type {Metadata} from "next";
import Link from "next/link";
import {Button} from "@/components/Sections";
import {APPLY_HREF,APPLY_LABEL,APPLY_NOTE} from "@/lib/site";

export const metadata:Metadata={
 title:{absolute:"Sunday Dinner — A Private Community for Entrepreneurs & Corporate Professionals"},
 description:"Sunday Dinner is a private lifestyle community and media brand for entrepreneurs and corporate professionals. Curated experiences, original stories and exceptional company. Membership is by application and approval.",
 alternates:{canonical:"/"}
};

function Apply({variant="primary"}:{variant?:string}){
 return <div className="lp-apply"><Button href={APPLY_HREF} variant={variant}>{APPLY_LABEL}</Button><p className="lp-note">{APPLY_NOTE}</p></div>;
}

const offers=[
 {name:"Experiences",status:"First experiences coming soon",text:"From intimate dinners and private celebrations to creative workshops and signature events, we create moments worth showing up for."},
 {name:"Originals",status:"Coming soon",text:"Meet the people behind the businesses, careers, and accomplishments through original interviews, conversations, and lifestyle features."},
 {name:"Lifestyle",status:"Coming soon",text:"Limited-edition merchandise and creative collaborations inspired by ambition, culture, and community."}
];

const steps=[
 ["01","Apply","Tell us a little about yourself, your professional background, and what you value in a community."],
 ["02","Get Reviewed","We review your application to ensure alignment with our community and its values."],
 ["03","Receive Your Invitation","Approved applicants receive an invitation to join Sunday Dinner."],
 ["04","Take Your Seat","Discover member experiences, build meaningful relationships, and become part of the community."]
];

export default function Home(){return <>
{/* 1 — Hero */}
<section className="hero lp-hero">
 <div className="hero-image" role="img" aria-label="Illustrative candlelit dinner gathering"/>
 <div className="hero-inner shell"><div className="hero-copy">
  <p className="eyebrow">A private community for entrepreneurs &amp; corporate professionals</p>
  <h1>Where Ambition Meets Community.</h1>
  <p>Curated experiences. Original stories. Exceptional company.</p>
  <div className="lp-apply lp-apply-hero"><Button href={APPLY_HREF} variant="cream">{APPLY_LABEL}</Button><p className="lp-note">{APPLY_NOTE}</p></div>
  <p className="lp-tagline">Different Cities. Same Table.</p>
 </div></div>
 <div className="hero-caption shell">Concept photography</div>
</section>

{/* 2 — Emotional connection */}
<section className="section shell split lp-split">
 <div className="photo portrait"><img src="/images/table-photo.webp" alt="A candlelit dinner table set with cream linens and olive branches" width="508" height="1024" loading="lazy"/></div>
 <div className="split-copy lp-prose">
  <h2>Life Beyond the Boardroom.</h2>
  <p className="lp-lead">You work hard. You build businesses. You advance your career. You make things happen.</p>
  <p>But life is about more than what you do for a living.</p>
  <p>Sunday Dinner brings entrepreneurs and corporate professionals together to enjoy the journey, build meaningful relationships, and create memories outside of work.</p>
  <p>No forced networking. No elevator pitches.</p>
  <p className="lp-kicker">Just good company.</p>
 </div>
</section>

{/* 3 — What we offer */}
<section className="section lp-offer-wrap" aria-labelledby="offer-title">
 <div className="shell">
  <h2 id="offer-title" className="lp-center-title">Some Moments Are Worth Being in the Room For.</h2>
  <div className="lp-offers">{offers.map((o,i)=><article key={o.name}>
   <span className="lp-num" aria-hidden>{["I","II","III"][i]}</span>
   <h3>{o.name}</h3>
   <p className="lp-status">{o.status}</p>
   <p>{o.text}</p>
  </article>)}</div>
 </div>
</section>

{/* 4 — Who we are for */}
<section className="section forest lp-for" aria-labelledby="for-title">
 <div className="shell lp-narrow">
  <h2 id="for-title">Different Paths. Shared Ambition.</h2>
  <ul className="lp-paths">
   <li>The founder building their first company.</li>
   <li>The professional preparing for their next promotion.</li>
   <li>The executive leading a team.</li>
   <li>The creative turning an idea into a business.</li>
  </ul>
  <p>Different backgrounds. Different industries. Different journeys.</p>
  <p className="lp-same">Same Table.</p>
  <Apply variant="cream"/>
 </div>
</section>

{/* 5 — Membership */}
<section id="membership" className="section shell split lp-split lp-membership">
 <div className="split-copy lp-prose">
  <p className="eyebrow">Membership</p>
  <h2>Not Just Any Table.</h2>
  <p>Sunday Dinner is a private community for entrepreneurs and corporate professionals who value ambition, meaningful relationships, and life beyond work.</p>
  <p>We intentionally bring together people from different industries, backgrounds, and walks of life who share similar values.</p>
  <p>We don&apos;t expect everyone to have the same story. We simply believe everyone should bring something meaningful to the table.</p>
  <p className="lp-kicker">Membership is by application and approval.</p>
  <div className="lp-apply"><Button href={APPLY_HREF}>{APPLY_LABEL}</Button></div>
 </div>
 <div className="photo portrait"><img src="/images/people-photo.webp" alt="Concept photograph of guests laughing together around a candlelit dinner table" width="508" height="1024" loading="lazy"/></div>
</section>

{/* 6 — How membership works */}
<section className="section lp-steps-wrap" aria-labelledby="steps-title">
 <div className="shell">
  <h2 id="steps-title" className="lp-center-title">Your Seat Starts Here.</h2>
  <ol className="lp-steps">{steps.map(([n,h,t])=><li key={n}><span className="lp-step-num" aria-hidden>{n}</span><h3>{h}</h3><p>{t}</p></li>)}</ol>
  <div className="lp-center"><Apply/></div>
 </div>
</section>

{/* 7 — Originals */}
<section className="section shell split lp-split" aria-labelledby="originals-title">
 <div className="photo portrait"><img src="/images/podcast-photo.webp" alt="Concept photograph of two leather armchairs and microphones in a warmly lit study" width="508" height="1024" loading="lazy"/></div>
 <div className="split-copy lp-prose">
  <p className="eyebrow">Sunday Dinner Originals · Coming soon</p>
  <h2 id="originals-title">Behind Every Title Is a Story.</h2>
  <p>We highlight the people building businesses, leading organizations, shaping culture, and making an impact in their communities.</p>
  <p className="lp-kicker">Because who you are is more interesting than what you do.</p>
  <Link href="/podcast" className="text-link">Discover Originals</Link>
 </div>
</section>

{/* 8 — Partnerships */}
<section className="section lp-partners" aria-labelledby="partners-title">
 <div className="shell lp-narrow">
  <p className="eyebrow">Partnerships</p>
  <h2 id="partners-title">Become Part of the Culture.</h2>
  <p>We partner with brands, organizations, and personalities to create experiences and tell stories that connect with entrepreneurs and corporate professionals.</p>
  <p>Through branded experiences, original content, and creative collaborations, we help our partners build meaningful relationships with an ambitious audience.</p>
  <Button href="/partner" variant="outline">Become a Partner</Button>
 </div>
</section>

{/* 9 — Final CTA */}
<section className="closing lp-final" aria-labelledby="final-title">
 <div className="shell lp-narrow text-center">
  <h2 id="final-title">Good Company Is Worth Finding.</h2>
  <p>Whether you&apos;re building a business, advancing your career, or entering your next chapter, there&apos;s value in being surrounded by people who understand the journey.</p>
  <p className="lp-kicker">Find your people. Take your seat.</p>
  <div className="lp-center"><Apply variant="cream"/></div>
  <p className="signoff">See You Sunday.</p>
 </div>
</section>
</>}
