import ThriveSite from '@/components/thrive-site';
import { getOpportunities, getPlatformSettings, defaultSettings } from '@/lib/opportunities';
import {siteUrl} from '@/lib/site-url';
import {faqs} from '@/data/thrive-faqs';
export const metadata={alternates:{canonical:'/'}};
export const dynamic = 'force-dynamic';
export default async function Home() {
 const [posts,settings] = await Promise.all([getOpportunities(),getPlatformSettings().catch(()=>defaultSettings)]);
 const structured={"@context":"https://schema.org","@graph":[
 {"@type":"NGO","@id":`${siteUrl}/#organization`,name:"Thrive Disability Initiative",url:siteUrl,logo:`${siteUrl}/image.png`,description:"Empowering persons with disabilities through capacity building, mentorship, coaching, and skill development.",telephone:"+2347012257138",email:"info@thrivedisability.org",address:{"@type":"PostalAddress",streetAddress:"NO. 25, Naibawa Quarters, Yandutse Ward",addressLocality:"Rigim",addressRegion:"Jigawa State",addressCountry:"NG"},areaServed:{"@type":"Place",name:"Northwestern Nigeria"}},
 {"@type":"WebSite","@id":`${siteUrl}/#website`,url:siteUrl,name:"Thrive Disability Initiative",publisher:{"@id":`${siteUrl}/#organization`},inLanguage:"en"},
 {"@type":"FAQPage","@id":`${siteUrl}/#faq`,mainEntity:faqs.map(([q,a])=>({"@type":"Question",name:q,acceptedAnswer:{"@type":"Answer",text:a}}))}
 ]};
 return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(structured).replace(/</g,'\\u003c')}}/><ThriveSite projects={settings?.projects} leaders={settings?.leaders} socials={settings?.socials} heroSlides={settings?.heroSlides} posts={posts.filter(p=>!p.catalogue).slice(0,6)}/></>;
}
