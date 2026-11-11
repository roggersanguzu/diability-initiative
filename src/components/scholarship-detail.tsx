"use client";
import {useState} from 'react';
import Link from 'next/link';
import {ArrowLeft,ArrowUpRight,MapPin,Share2} from 'lucide-react';
import type {Opportunity} from '@/lib/opportunities';
import Brand from './ui/brand';
import ContactDrawer from './ui/contact-drawer';
export default function ScholarshipDetail({post}:{post:Opportunity;count:number;siteUrl:string}){
 const [contact,setContact]=useState(false),[notice,setNotice]=useState('');
 async function share(){try{await navigator.clipboard.writeText(window.location.href);setNotice('Link copied.');}catch{setNotice('You can copy the page address from your browser.');}}
 return <div className="thrive-site"><header className="thrive-header"><div className="thrive-container"><Brand/><Link href="/" className="thrive-text-button"><ArrowLeft size={16}/>Back to Thrive</Link></div></header><main id="main-content"><article className="thrive-container thrive-section thrive-post"><span className="thrive-eyebrow">{post.category} · {post.organization}</span><h1>{post.title}</h1><p className="post-summary">{post.summary}</p><span className="post-location"><MapPin size={16}/>{post.location}</span>{post.image&&<img className="post-cover" src={post.image} alt={post.title}/>}<div className="post-prose">{post.description}</div>{post.eligibility&&<section><h2>Who can participate</h2><div className="post-prose">{post.eligibility}</div></section>}{post.benefits&&<section><h2>What to expect</h2><div className="post-prose">{post.benefits}</div></section>}{post.deadline&&<p>Closing date: {post.deadline}</p>}{post.deadlineNote&&<p>{post.deadlineNote}</p>}<div className="post-actions"><a className="thrive-button" href={post.url} target="_blank" rel="noopener noreferrer">Find out more<ArrowUpRight size={17}/></a><button className="thrive-text-button" onClick={()=>setContact(true)}>Ask our team<ArrowUpRight size={16}/></button><button className="thrive-text-button" onClick={share}>Share<Share2 size={16}/></button></div><p role="status">{notice}</p></article></main><footer className="thrive-footer"><div className="thrive-container footer-bottom"><span>© {new Date().getFullYear()} Thrive Disability Initiative</span><a href="mailto:info@thrivedisability.org">info@thrivedisability.org</a></div></footer><ContactDrawer open={contact} onClose={()=>setContact(false)}/></div>;
}
