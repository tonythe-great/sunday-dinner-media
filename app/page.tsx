import type {Metadata} from "next";
import {Button,FAQ} from "@/components/Sections";
import {APPLY_HREF,APPLY_LABEL,APPLY_NOTE} from "@/lib/site";

export const metadata:Metadata={
 title:{absolute:"Sunday Dinner — A Private Community for Entrepreneurs & Corporate Professionals"},
 description:"Good Company Changes Everything. A private social community for entrepreneurs and corporate professionals who want more out of life, not just work.",
 alternates:{canonical:"/"}
};

function Apply({variant="primary",label=APPLY_LABEL,note=APPLY_NOTE}:{variant?:string;label?:string;note?:string}){
 return <div className="lp-apply"><Button href={APPLY_HREF} variant={variant}>{label}</Button><p className="lp-note">{note}</p></div>;
}

const offers=[
 {name:"The Table",status:"First dinners coming soon",text:"Intimate dinners, interesting people and conversations that go beyond small talk."},
 {name:"The Experiences",status:"First experiences coming soon",text:"Private celebrations, creative workshops and memorable social events."},
 {name:"The Originals",status:"Coming soon",text:"Real stories from the people shaping business, culture and community."},
 {name:"The Lifestyle",status:"Coming soon",text:"Limited-edition collections and creative collaborations inspired by our community."}
];

// Brand content cards. The images are crops of the site's concept photography (labelled under the
// cards); replace them with real Sunday Dinner photos when available. Without an image, a card
// shows a brand-colour frame.
const content:{name:string;text:string;tone:string;image?:string;alt?:string}[]=[
 {name:"Professional Headshots",tone:"forest",image:"/images/card-headshots.webp",alt:"Concept photograph of a smiling guest in a green blouse at a candlelit dinner",text:"Elevated photography for LinkedIn, websites and personal branding."},
 {name:"30-Second Reels",tone:"burgundy",image:"/images/card-reels.webp",alt:"Concept photograph of a guest in a dark blazer laughing at a dinner table",text:"Short-form videos showcasing your expertise, business and story."},
 {name:"Lifestyle Photography",tone:"sand",image:"/images/card-lifestyle.webp",alt:"Concept photograph of guests talking over dinner in a warmly lit dining room",text:"Authentic, elevated content for your personal and professional brand."},
 {name:"Founder & Professional Spotlights",tone:"ink",image:"/images/card-spotlights.webp",alt:"Concept photograph of two leather armchairs and microphones set up for a conversation",text:"Opportunities to share your story and showcase your work across Sunday Dinner's media channels."}
];

const pillars=[
 ["Connect","Build meaningful relationships with entrepreneurs and corporate professionals."],
 ["Collaborate","Exchange ideas, share expertise and discover new opportunities."],
 ["Create","Build your personal brand through professional content and increased visibility."]
];

const faqs:[string,string][]=[
 ["Do I have to own a business?","No. Sunday Dinner welcomes entrepreneurs and corporate professionals across different industries and career stages."],
 ["Can I attend alone?","Absolutely. Our experiences are designed to help people meet and connect naturally."],
 ["Is Sunday Dinner a networking event?","Not in the traditional sense. We focus on genuine relationships, shared experiences and meaningful conversations."],
 ["Why do I need to apply?","Your application helps us understand your interests and thoughtfully curate our community and experiences."],
 ["Is Sunday Dinner a dating community?","No. Sunday Dinner is a social community for people regardless of relationship status."],
 ["Will I be photographed or recorded?","Some experiences may include photography or filming. Guests will receive relevant information about media participation and consent before those experiences."]
];

const steps=[
 ["01","Tell Us About Yourself","Complete a short application so we can get to know you."],
 ["02","Get Reviewed","We review your application based on your interests and alignment with our community."],
 ["03","Receive Your Invitation","Approved applicants receive an invitation to join."],
 ["04","Take Your Seat","Discover experiences, meet new people and become part of the community."]
];

export default function Home(){return <>
{/* 1 — Hero */}
<section className="hero lp-hero">
 <div className="hero-image" role="img" aria-label="Illustrative candlelit dinner gathering"/>
 <div className="hero-inner shell"><div className="hero-copy">
  <p className="eyebrow">Good food. Real conversations. Meaningful connections.</p>
  <h1>Good Company Changes Everything.</h1>
  <p>A private social community for entrepreneurs and corporate professionals who want more out of life, not just work.</p>
  <div className="lp-apply lp-apply-hero"><Button href={APPLY_HREF} variant="cream">{APPLY_LABEL}</Button><p className="lp-note">{APPLY_NOTE}</p></div>
  <p className="lp-tagline">Different Cities. Same Table.</p>
 </div></div>
 <div className="hero-caption shell">Concept photography</div>
</section>

{/* 2 — Emotional connection */}
<section className="section shell split lp-split">
 <div className="photo portrait"><img src="/images/table-photo.webp" alt="A candlelit dinner table set with cream linens and olive branches" width="508" height="1024" loading="lazy"/></div>
 <div className="split-copy lp-prose">
  <h2>There&apos;s More to Life Than Work.</h2>
  <p className="lp-lead">You&apos;ve built a career. You&apos;re chasing goals. You&apos;re creating a life you&apos;re proud of.</p>
  <p>But when was the last time you met someone new, had a conversation worth remembering or experienced something different?</p>
  <p>Sunday Dinner creates space for those moments.</p>
  <dl className="lp-pillars">{pillars.map(([t,d])=><div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
  <p>No forced networking. No elevator pitches.</p>
  <p className="lp-kicker">Just good company.</p>
 </div>
</section>

{/* 3 — What we offer */}
<section className="section lp-offer-wrap" aria-labelledby="offer-title">
 <div className="shell">
  <h2 id="offer-title" className="lp-center-title">Something Worth Showing Up For.</h2>
  <div className="lp-offers">{offers.map((o,i)=><article key={o.name}>
   <span className="lp-num" aria-hidden>{["I","II","III","IV"][i]}</span>
   <h3>{o.name}</h3>
   <p className="lp-status">{o.status}</p>
   <p>{o.text}</p>
  </article>)}</div>
 </div>
</section>

{/* 3b — Brand content (an added benefit of select experiences) */}
<section className="section lp-content" aria-labelledby="content-title">
 <div className="shell">
  <div className="lp-content-intro">
   <p className="eyebrow">The Sunday Dinner Experience</p>
   <h2 id="content-title">Build Your Network. Build Your Brand.</h2>
   <p>The right room should do more than introduce you to the right people. Select Sunday Dinner experiences include professional photography and video content designed to help you build your personal brand, showcase your expertise and increase your visibility.</p>
   <p className="lp-status">Coming with our first experiences</p>
  </div>
  <ul className="lp-content-grid">{content.map((c,i)=><li key={c.name}>
   <div className={"lp-content-frame lp-tone-"+c.tone}>{c.image?<img src={c.image} alt={c.alt??""} loading="lazy"/>:<span aria-hidden>{String(i+1).padStart(2,"0")}</span>}</div>
   <h3>{c.name}</h3>
   <p>{c.text}</p>
  </li>)}</ul>
  <p className="lp-content-note">Concept photography. Content offerings vary by experience.</p>
  <div className="lp-content-close">
   <p className="lp-kicker">Meaningful connections. Valuable conversations. Content worth sharing.</p>
   <Apply label="Apply for Access" note="Application and approval required."/>
  </div>
 </div>
</section>

{/* 4 — Who we are for */}
<section className="section forest lp-for" aria-labelledby="for-title">
 <div className="shell lp-narrow">
  <h2 id="for-title">Different Perspectives. Shared Values.</h2>
  <p>You don&apos;t have to work in the same industry, come from the same background or be at the same stage of life.</p>
  <p>Sunday Dinner brings together entrepreneurs and corporate professionals who value meaningful relationships, new experiences and personal growth.</p>
  <ul className="lp-paths">
   <li>The founder building their first company.</li>
   <li>The professional preparing for their next promotion.</li>
   <li>The executive leading a team.</li>
   <li>The creative turning an idea into a business.</li>
  </ul>
  <p className="lp-same">You just have to value good company.</p>
  <Apply variant="cream"/>
 </div>
</section>

{/* 5 — Membership */}
<section id="membership" className="section shell split lp-split lp-membership">
 <div className="split-copy lp-prose">
  <p className="eyebrow">Membership</p>
  <h2>There&apos;s Intention Behind Every Invitation.</h2>
  <p>We take the time to understand who you are, what you value and what you&apos;re looking for in a community.</p>
  <div className="lp-table-qs">
   <div><h3>What Do You Bring to the Table?</h3><p>Your experiences, knowledge, interests and unique perspective.</p></div>
   <div><h3>What Do You Need From the Table?</h3><p>New friendships, fresh perspectives, opportunities or simply good company.</p></div>
  </div>
  <p>Your answers help us thoughtfully curate experiences and bring together people who can add value to each other&apos;s lives.</p>
  <p className="lp-kicker">Every Seat Has a Purpose.</p>
  <Apply/>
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
 </div>
</section>

{/* 8 — Partnerships */}
<section className="section lp-partners" aria-labelledby="partners-title">
 <div className="shell lp-narrow">
  <p className="eyebrow">Partnerships</p>
  <h2 id="partners-title">Become Part of the Culture.</h2>
  <p>We partner with brands, organizations, and personalities to create experiences and tell stories that connect with entrepreneurs and corporate professionals.</p>
  <p>Through branded experiences, original content, and creative collaborations, we help our partners build meaningful relationships with an ambitious audience.</p>
 </div>
</section>

{/* 9 — Questions */}
<FAQ items={faqs}/>

{/* 10 — Final CTA */}
<section className="closing lp-final" aria-labelledby="final-title">
 <div className="shell lp-narrow text-center">
  <h2 id="final-title">Good Company Is Worth Finding.</h2>
  <p>Whether you&apos;re building a business, advancing your career, or entering your next chapter, there&apos;s value in being surrounded by people who understand the journey.</p>
  <p className="lp-kicker">Find your people. Take your seat.</p>
  <div className="lp-founding">
   <p className="eyebrow">Founding community</p>
   <h3>It Starts in Columbia.</h3>
   <p>We&apos;re building our founding community in Columbia, South Carolina, bringing together entrepreneurs and corporate professionals who believe good company changes everything.</p>
   <p>Be part of the beginning.</p>
  </div>
  <div className="lp-center"><Apply variant="cream"/></div>
  <p className="signoff">See You Sunday.</p>
 </div>
</section>
</>}
