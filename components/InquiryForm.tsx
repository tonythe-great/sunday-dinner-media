"use client";
import {useState} from "react";
import Link from "next/link";
import {useSearchParams} from "next/navigation";
import {guestRoles,stages,interests,partnershipTypes,budgets} from "@/lib/options";
function Field({label,name,type="text",required=true,placeholder,maxLength=200}:{label:string;name:string;type?:string;required?:boolean;placeholder?:string;maxLength?:number}){return <label className="field">{label}{!required&&<span className="optional"> (optional)</span>}<input type={type} name={name} required={required} placeholder={placeholder} maxLength={maxLength}/></label>}
function Choices({legend,name,values,initial,checkbox=false}:{legend:string;name:string;values:string[];initial?:string;checkbox?:boolean}){return <fieldset><legend>{legend}</legend><div className="choice-grid">{values.map(value=><label className="option" key={value}><input type={checkbox?"checkbox":"radio"} name={name} value={value} required={!checkbox} defaultChecked={initial===value}/><span>{value}</span></label>)}</div></fieldset>}
export default function InquiryForm({kind,recipient}:{kind:"guest"|"partner";recipient:string}){
 const search=useSearchParams();const type=search.get("type")||"";
 const [draft,setDraft]=useState<{subject:string;body:string;href:string}|null>(null);
 const [message,setMessage]=useState("");
 const [copyStatus,setCopyStatus]=useState("");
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
     "Full name: "+value("name"),"Work email: "+value("email"),"Organization: "+value("organization"),
     "Website: "+(value("website")||"Not provided"),"Partnership type: "+value("partnershipType"),"Budget: "+value("budget"),"Goals: "+value("goals")
   ];
   const body=["Hello Sunday Dinner,","",...lines,"","I agree that Sunday Dinner may contact me about this request.","","Thank you."].join("\r\n");
   const href="mailto:"+recipient+"?subject="+encodeURIComponent(subject)+"&body="+encodeURIComponent(body);
   setDraft({subject,body,href});setCopyStatus("");
 }
 if(!recipient)return <div className="form-card" role="status"><h2>Inquiries opening soon.</h2><p>Our contact address is being finalized. Please check back shortly.</p></div>;
 if(draft)return <div className="form-card success" role="status"><p className="eyebrow">Your draft is ready</p><h2>Let's start a conversation.</h2><p>Open your email app and send the prepared message to <strong>{recipient}</strong>. Nothing has been sent or saved by the website.</p><div className="actions"><a className="btn btn-primary" href={draft.href}>Open Email App</a><button className="btn btn-outline" type="button" onClick={async()=>{try{await navigator.clipboard.writeText(draft.body);setCopyStatus("Message copied. Paste it into your own email app.")}catch{setCopyStatus("Select and copy the message below.")}}}>Copy Message</button></div><p className="form-note" role="status">{copyStatus}</p><label className="field">Your message<textarea readOnly rows={8} value={draft.body}/></label><p className="form-note">Subject: {draft.subject}</p><button className="btn btn-outline" onClick={()=>{setDraft(null);setCopyStatus("")}}>Start a new inquiry</button><p className="signoff">See You Sunday.</p></div>;
 return <form className="form-card" onSubmit={submit}>
 <p className="preview-note">Prepare your inquiry, then send it from your own email app. This website does not store your information.</p>
 <div className="form-grid"><Field label="Full name" name="name" placeholder="First and last name"/><Field label={kind==="guest"?"Email address":"Work email"} type="email" name="email" placeholder="you@example.com" maxLength={254}/>{kind==="guest"?<><Field label="City" name="city" placeholder="Where are you based?"/><Field label="Instagram or LinkedIn" name="profile" required={false} placeholder="Profile or handle"/></>:<><Field label="Organization" name="organization" placeholder="Organization name"/><Field label="Organization website" name="website" type="url" placeholder="https://example.com" required={false}/></>}</div>
 {kind==="guest"?<><Choices legend="Which best describes you?" name="role" values={guestRoles}/><Choices legend="What stage are you in?" name="stage" values={stages}/><Choices legend="What brings you to the table? (Select at least one)" name="interests" values={interests} checkbox/></>:<><Choices legend="How would you like to partner?" name="partnershipType" values={partnershipTypes} initial={partnershipTypes.includes(type)?type:undefined}/><Choices legend="Estimated budget" name="budget" values={budgets}/><label className="field">What would you like to accomplish?<textarea name="goals" rows={5} required maxLength={800} placeholder="Tell us about your goals."/></label></>}
 <label className="option consent"><input name="consent" value="yes" type="checkbox" required/><span>I agree that Sunday Dinner may contact me about this request. I've read the <Link href="/privacy">privacy and media notice</Link>.</span></label>
 {message&&<p className="error" role="alert">{message}</p>}
 <button className="btn btn-primary submit" type="submit">Prepare Email</button><p className="form-note">Prefer to write directly? <a className="text-link" href={"mailto:"+recipient}>{recipient}</a></p>
 <p className="form-note">{kind==="guest"?"Submitting your interest does not guarantee a reservation. Experiences are intentionally curated and seating is limited.":"Submitting an inquiry is not a booking or financial commitment."}</p>
 </form>
}
