"use client";
import {useEffect,useRef,useState} from "react";
import Link from "next/link";
import {useSearchParams} from "next/navigation";
import {guestRoles,stages,interests,partnershipTypes,budgets} from "@/lib/options";
import {track} from "@/lib/analytics";
function Field({label,name,type="text",required=true,placeholder,maxLength=200,autoComplete}:{label:string;name:string;type?:string;required?:boolean;placeholder?:string;maxLength?:number;autoComplete?:string}){return <label className="field">{label}{!required&&<span className="optional"> (optional)</span>}<input type={type} name={name} required={required} placeholder={placeholder} maxLength={maxLength} autoComplete={autoComplete}/></label>}
function Choices({legend,name,values,initial,checkbox=false,required=!checkbox}:{legend:string;name:string;values:string[];initial?:string;checkbox?:boolean;required?:boolean}){return <fieldset><legend>{legend}{!required&&!checkbox&&<span className="optional"> (optional)</span>}</legend><div className="choice-grid">{values.map(value=><label className="option" key={value}><input type={checkbox?"checkbox":"radio"} name={name} value={value} required={required} defaultChecked={initial===value}/><span>{value}</span></label>)}</div></fieldset>}
export default function InquiryForm({kind,recipient}:{kind:"guest"|"partner";recipient:string}){
 const search=useSearchParams();const type=search.get("type")||"";
 const [draft,setDraft]=useState<{subject:string;body:string;href:string}|null>(null);
 const [message,setMessage]=useState("");
 const [copyStatus,setCopyStatus]=useState("");
 const started=useRef(false);
 const draftCard=useRef<HTMLDivElement>(null);
 useEffect(()=>{if(draft)draftCard.current?.focus()},[draft]);
 // Reports only that the form was started, never what was entered.
 function start(){if(kind==="partner"&&!started.current){started.current=true;track("sponsorship_form_start")}}
 function submit(e:React.FormEvent<HTMLFormElement>){
   e.preventDefault();setMessage("");
   const form=new FormData(e.currentTarget);
   const selected=form.getAll("interests");
   if(kind==="guest"&&!selected.length){setMessage("Please select at least one interest.");return;}
   const value=(name:string)=>String(form.get(name)||"").trim();
   const subject=kind==="guest"?"Sunday Dinner — Guest inquiry":"Sunday Dinner — Partnership inquiry";
   const lines=kind==="guest"?[
     "Full name: "+value("name"),"Email: "+value("email"),"City: "+value("city"),
     "Profile: "+(value("profile")||"Not provided"),"Role: "+value("role"),"Stage: "+value("stage"),"Interests: "+selected.join(", ")
   ]:[
     "Full name: "+value("name"),"Business email: "+value("email"),"Company or organization: "+value("organization"),"Role or job title: "+value("jobTitle"),"Phone: "+(value("phone")||"Not provided"),
     "Website: "+(value("website")||"Not provided"),"Partnership interest: "+value("partnershipType"),"Estimated budget: "+(value("budget")||"Not provided"),"Preferred timeline: "+(value("timeline")||"Not provided"),"Goals: "+value("goals"),"Additional information: "+(value("additional")||"None")
   ];
   const body=["Hello Sunday Dinner,","",...lines,"","I agree that Sunday Dinner may contact me about this request.","","Thank you."].join("\r\n");
   const href="mailto:"+recipient+"?subject="+encodeURIComponent(subject)+"&body="+encodeURIComponent(body);
   setDraft({subject,body,href});setCopyStatus("");
 }
 if(!recipient)return <div className="form-card" role="status"><h2>Inquiries opening soon.</h2><p>Our contact address is being finalized. Please check back shortly.</p></div>;
 if(draft)return <div ref={draftCard} tabIndex={-1} className="form-card success" role="status"><p className="eyebrow">Your draft is ready</p><h2>Let's start a conversation.</h2><p>Open your email app and send the prepared message to <strong>{recipient}</strong>. Nothing has been sent or saved by the website.</p><div className="actions"><a className="btn btn-primary" href={draft.href}>Open Email App</a><button className="btn btn-outline" type="button" onClick={async()=>{try{await navigator.clipboard.writeText(draft.body);setCopyStatus("Message copied. Paste it into your own email app.")}catch{setCopyStatus("Select and copy the message below.")}}}>Copy Message</button></div><p className="form-note" role="status">{copyStatus}</p><label className="field">Your message<textarea readOnly rows={8} value={draft.body}/></label><p className="form-note">Subject: {draft.subject}</p><button className="btn btn-outline" onClick={()=>{setDraft(null);setCopyStatus("")}}>Start a new inquiry</button><p className="signoff">See You Sunday.</p></div>;
 return <form className="form-card" onSubmit={submit} onChange={start}>
 <p className="preview-note">Prepare your inquiry, then send it from your own email app. This website does not store your information.</p>
 <div className="form-grid"><Field label="Full name" name="name" placeholder="First and last name" autoComplete="name"/><Field label={kind==="guest"?"Email address":"Business email"} type="email" name="email" autoComplete="email" placeholder="you@example.com" maxLength={254}/>{kind==="guest"?<><Field label="City" name="city" placeholder="Where are you based?"/><Field label="Instagram or LinkedIn" name="profile" required={false} placeholder="Profile or handle"/></>:<><Field label="Company or organization" name="organization" autoComplete="organization"/><Field label="Role or job title" name="jobTitle" autoComplete="organization-title"/><Field label="Company website" name="website" type="url" placeholder="https://example.com" required={false} autoComplete="url"/><Field label="Phone number" name="phone" type="tel" required={false} maxLength={40} autoComplete="tel"/></>}</div>
 {kind==="guest"?<><Choices legend="Which best describes you?" name="role" values={guestRoles}/><Choices legend="What stage are you in?" name="stage" values={stages}/><Choices legend="What brings you to the table? (Select at least one)" name="interests" values={interests} checkbox/></>:<><Choices legend="Partnership interest" name="partnershipType" values={partnershipTypes} initial={partnershipTypes.includes(type)?type:undefined}/><Choices legend="Estimated budget" name="budget" values={budgets} required={false}/><Field label="Preferred partnership timeline" name="timeline" required={false}/><label className="field field-gap">Partnership goals<textarea name="goals" rows={5} required maxLength={800} placeholder="Tell us about your goals."/></label><label className="field field-gap">Additional information<span className="optional"> (optional)</span><textarea name="additional" rows={3} maxLength={500}/></label></>}
 {kind==="partner"?<p className="form-ack">By submitting this inquiry, you acknowledge our <Link href="/privacy">Privacy Policy</Link> and agree that Sunday Dinner may contact you regarding your partnership request.</p>:<label className="option consent"><input name="consent" value="yes" type="checkbox" required/><span>I agree that Sunday Dinner may contact me about this request. I've read the <Link href="/privacy">privacy and media notice</Link>.</span></label>}
 {message&&<p className="error" role="alert">{message}</p>}
 <button className="btn btn-primary submit" type="submit">Prepare Email</button><p className="form-note">Prefer to write directly? <a className="text-link" href={"mailto:"+recipient}>{recipient}</a></p>
 <p className="form-note">{kind==="guest"?"Submitting your interest does not guarantee a reservation. Experiences are intentionally curated and seating is limited.":"Submitting an inquiry is not a booking or financial commitment."}</p>
 </form>
}
