import type {MetadataRoute} from "next";
export const dynamic="force-static";
export default function robots():MetadataRoute.Robots{const base=process.env.NEXT_PUBLIC_SITE_URL;return base&&process.env.NEXT_PUBLIC_INQUIRY_EMAIL&&process.env.SITE_PUBLIC==="true"?{rules:{userAgent:"*",allow:"/"},sitemap:base+"/sitemap.xml"}:{rules:{userAgent:"*",disallow:"/"}}}
