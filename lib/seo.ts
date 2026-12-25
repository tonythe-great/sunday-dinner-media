import type {Metadata} from "next";
const SITE="https://sundaydinnerworldwide.com";
type Page={path:string;title:string;description:string;ogTitle:string;ogDescription:string};
// Paths end in "/" because the host redirects to the trailing-slash address.
export function pageMetadata({path,title,description,ogTitle,ogDescription}:Page):Metadata{
 return {title:{absolute:title},description,alternates:{canonical:path},
  openGraph:{title:ogTitle,description:ogDescription,url:path,type:"website",siteName:"Sunday Dinner",images:[{url:"/images/hero.webp",alt:"An intimate dining table with guests in conversation"}]},
  twitter:{card:"summary_large_image",title:ogTitle,description:ogDescription,images:["/images/hero.webp"]}};
}
export function pageJsonLd({path,title,description}:Page,name:string){
 return JSON.stringify({"@context":"https://schema.org","@graph":[
  {"@type":"WebPage",name:title,description,url:SITE+path},
  {"@type":"BreadcrumbList",itemListElement:[
   {"@type":"ListItem",position:1,name:"Home",item:SITE+"/"},
   {"@type":"ListItem",position:2,name,item:SITE+path}]}]});
}
