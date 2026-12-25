// Server-side rules for the partnership form. Anyone can call the endpoint directly, so nothing the
// browser checked is trusted here.
import {budgets,partnershipTypes} from "../lib/options.ts";

type Rule={label:string;max:number;required?:boolean;multiline?:boolean;oneOf?:string[];pattern?:RegExp};
const rules:Record<string,Rule>={
 name:{label:"Full name",max:200,required:true},
 email:{label:"Business email",max:254,required:true,pattern:/^[^\s@<>",;:]+@[^\s@<>",;:]+\.[^\s@<>",;:.]{2,}$/},
 organization:{label:"Company or organization",max:200,required:true},
 jobTitle:{label:"Role or job title",max:200,required:true},
 website:{label:"Company website",max:200,pattern:/^https?:\/\/\S+$/i},
 phone:{label:"Phone number",max:40},
 partnershipType:{label:"Partnership interest",max:100,required:true,oneOf:partnershipTypes},
 budget:{label:"Estimated budget",max:100,oneOf:budgets},
 timeline:{label:"Preferred partnership timeline",max:200},
 goals:{label:"Partnership goals",max:2000,required:true,multiline:true},
 additional:{label:"Additional information",max:2000,multiline:true}
};
export type Inquiry=Record<string,string>;

export function parseInquiry(input:unknown):{inquiry:Inquiry}|{error:string}{
 if(typeof input!=="object"||input===null)return {error:"Please complete the form and try again."};
 const data=input as Record<string,unknown>;
 // "extra" is a hidden field that people never see. Only automated form fillers complete it.
 if(data.extra)return {error:"We couldn’t accept this inquiry."};
 const inquiry:Inquiry={};
 for(const [key,rule] of Object.entries(rules)){
  const raw=data[key]??"";
  if(typeof raw!=="string")return {error:`${rule.label} is not valid.`};
  // Line breaks survive only in the long text fields, so no value can forge another line of the email.
  const value=(rule.multiline?raw.replace(/\r\n?/g,"\n").replace(/[^\P{C}\n]/gu,""):raw.replace(/\p{C}+/gu," ")).trim();
  if(!value){if(rule.required)return {error:`${rule.label} is required.`};inquiry[key]="";continue}
  if(value.length>rule.max)return {error:`${rule.label} is too long.`};
  if((rule.oneOf&&!rule.oneOf.includes(value))||(rule.pattern&&!rule.pattern.test(value)))return {error:`${rule.label} is not valid.`};
  inquiry[key]=value;
 }
 return {inquiry};
}

export function inquiryEmail(inquiry:Inquiry){
 const line=(key:string)=>`${rules[key].label}: ${inquiry[key]||"Not provided"}`;
 const text=[
  "New partnership inquiry from sundaydinnerworldwide.com","",
  ...Object.keys(rules).filter(key=>!rules[key].multiline).map(line),"",
  `${rules.goals.label}:`,inquiry.goals,"",
  `${rules.additional.label}:`,inquiry.additional||"Not provided","",
  "Reply to this email to answer them directly."
 ].join("\n");
 return {subject:`Partnership inquiry: ${inquiry.organization}`,text,replyTo:inquiry.email};
}
