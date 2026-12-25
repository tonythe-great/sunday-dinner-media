"use client";
import {useEffect,useRef,useState} from "react";
import Link from "next/link";
import {useSearchParams} from "next/navigation";
import {Choices,Field} from "@/components/FormFields";
import {track} from "@/lib/analytics";
import {budgets,partnershipTypes} from "@/lib/options";
const FAILED="We couldn’t send your inquiry right now. Please try again, or email us directly.";
// Sends to worker/index.ts, which checks every field again and emails the inquiry. Nothing is stored.
export default function PartnershipForm({recipient}:{recipient:string}){
 const type=useSearchParams().get("type")||"";
 const [state,setState]=useState<"idle"|"sending"|"sent">("idle");
 const [error,setError]=useState("");
 const started=useRef(false);
 const confirmation=useRef<HTMLDivElement>(null);
 useEffect(()=>{if(state==="sent")confirmation.current?.focus()},[state]);
 // Analytics learns only that a form was started or accepted, never what was entered.
 function start(){if(!started.current){started.current=true;track("sponsorship_form_start")}}
 async function submit(e:React.FormEvent<HTMLFormElement>){
  e.preventDefault();
  if(state==="sending")return;
  const body=JSON.stringify(Object.fromEntries(new FormData(e.currentTarget)));
  setState("sending");setError("");
  try{
   const res=await fetch("/api/partnership-inquiry",{method:"POST",headers:{"Content-Type":"application/json"},body,signal:AbortSignal.timeout(20000)});
   const result:{ok?:boolean;error?:string}=await res.json();
   if(res.ok&&result.ok){track("sponsorship_form_submit");setState("sent");return}
   setError(result.error||FAILED);
  }catch{setError(FAILED)}
  setState("idle");
 }
 if(state==="sent")return <div ref={confirmation} tabIndex={-1} className="form-card success" role="status"><h2>Thank you for reaching out.</h2><p>We’ve received your partnership inquiry and look forward to learning more about your brand.</p><p>Our team will review your information and contact you if there is an opportunity to explore a partnership.</p><p className="signoff">See You Sunday.</p></div>;
 return <form className="form-card" onSubmit={submit} onChange={start}>
  <div className="form-grid">
   <Field label="Full name" name="name" placeholder="First and last name" autoComplete="name"/>
   <Field label="Business email" type="email" name="email" placeholder="you@example.com" maxLength={254} autoComplete="email"/>
   <Field label="Company or organization" name="organization" autoComplete="organization"/>
   <Field label="Role or job title" name="jobTitle" autoComplete="organization-title"/>
   <Field label="Company website" name="website" type="url" placeholder="https://example.com" required={false} autoComplete="url"/>
   <Field label="Phone number" name="phone" type="tel" required={false} maxLength={40} autoComplete="tel"/>
  </div>
  <Choices legend="Partnership interest" name="partnershipType" values={partnershipTypes} initial={partnershipTypes.includes(type)?type:undefined}/>
  <Choices legend="Estimated budget" name="budget" values={budgets} required={false}/>
  <Field label="Preferred partnership timeline" name="timeline" required={false}/>
  <label className="field field-gap">Partnership goals<textarea name="goals" rows={5} required maxLength={2000} placeholder="Tell us about your goals."/></label>
  <label className="field field-gap">Additional information<span className="optional"> (optional)</span><textarea name="additional" rows={3} maxLength={2000}/></label>
  <div className="hidden-field" aria-hidden="true"><label>Leave this empty<input name="extra" tabIndex={-1} autoComplete="off"/></label></div>
  <p className="form-ack">By submitting this inquiry, you acknowledge our <Link href="/privacy">Privacy Policy</Link> and agree that Sunday Dinner may contact you regarding your partnership request.</p>
  <div role="alert">{error&&<p className="error">{error}</p>}</div>
  <button className="btn btn-primary submit" type="submit" disabled={state==="sending"}>{state==="sending"?"Sending…":"Submit Partnership Inquiry"}</button>
  {recipient&&<p className="form-note">Prefer to write directly? <a className="text-link" href={"mailto:"+recipient}>{recipient}</a></p>}
  <p className="form-note">Submitting an inquiry is not a booking or financial commitment.</p>
 </form>;
}
