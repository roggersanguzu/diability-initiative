'use client';
import {useEffect,useState} from 'react';
import {ArrowDown,ArrowRight,ArrowUpRight,ChevronLeft,ChevronRight,Pause,Play} from 'lucide-react';
import {defaultHeroSlides,type HeroSlide} from '@/lib/hero-slides';
import {useExperience} from './experience-provider';

export default function ThriveHero({slides=defaultHeroSlides,onContact}:{slides?:HeroSlide[];onContact:()=>void}){
  const items=slides.length?slides:defaultHeroSlides;
  const [index,setIndex]=useState(0),[paused,setPaused]=useState(false),[hovered,setHovered]=useState(false),[focused,setFocused]=useState(false),[systemReduced,setSystemReduced]=useState(true);
  const {preferences}=useExperience();const current=items[index%items.length];
  const reduced=preferences.reducedMotion||systemReduced;
  useEffect(()=>{const m=matchMedia('(prefers-reduced-motion: reduce)');const sync=()=>setSystemReduced(m.matches);sync();m.addEventListener('change',sync);return()=>m.removeEventListener('change',sync);},[]);
  useEffect(()=>{if(paused||hovered||focused||reduced||items.length<2)return;const timer=setInterval(()=>{if(!document.hidden)setIndex(i=>(i+1)%items.length);},8000);return()=>clearInterval(timer);},[paused,hovered,focused,reduced,items.length]);
  function go(next:number){setPaused(true);setIndex((next+items.length)%items.length);}
  return <section id="home" className="thrive-hero" aria-label="Thrive highlights" data-hero-motion={reduced?"off":"on"} aria-roledescription="carousel" onMouseEnter={()=>setHovered(true)} onMouseLeave={()=>setHovered(false)} onFocusCapture={()=>setFocused(true)} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget as Node))setFocused(false);}}>
    <div className="thrive-hero-photograph" key={current.id+'-image'}><img src={current.image} alt={current.imageAlt} fetchPriority={index===0?'high':'auto'}/></div>
    <div className="thrive-hero-shade" aria-hidden="true"/>
    <div className="thrive-container hero-editorial-layout" aria-live={paused||reduced?'polite':'off'}>
      <div className="thrive-hero-copy" key={current.id+'-copy'}><span className="thrive-eyebrow"><span/>{current.eyebrow}</span><h1 aria-label={`${current.title.replace(/\n/g,' ')} ${current.highlight}`}><span className="hero-title-visual" aria-hidden="true">{current.title.split('\n').map((line,i)=><span className="hero-title-line" key={i} style={{'--line-delay':`${i*.12}s`} as React.CSSProperties}>{line}</span>)}<em className="hero-written-word">{Array.from(current.highlight).map((character,i)=><span key={i} style={{'--letter-delay':`${.3+i*.055}s`} as React.CSSProperties}>{character===' '? '\u00a0':character}</span>)}</em></span></h1><p>{current.description}</p><div className="thrive-hero-actions"><a className="thrive-button" href={current.buttonHref}>{current.buttonLabel}<ArrowUpRight size={18}/></a><button className="thrive-text-button" onClick={onContact}>Partner with Thrive<ArrowRight size={17}/></button></div><div className="hero-evidence"><a href="#impact"><strong>150<span>+</span></strong><span>Deaf students empowered</span></a><a href="#programs"><strong>50<span>+</span></strong><span>University students supported</span></a><a href="#leadership"><strong>80<span>%</span></strong><span>Youth-led leadership</span></a></div></div>
      <div className="hero-editorial-caption"><span>PEOPLE. DIGNITY. POSSIBILITY.</span><p>Led by lived experience.<br/>Rooted in community.</p><a href="#community">Meet the Thrive community<ArrowUpRight size={17}/></a></div>
    </div>
    <div className="thrive-hero-bottom thrive-container"><a href="#about" className="hero-scroll-cue"><ArrowDown size={15}/>Explore our story</a><div className="hero-carousel-controls"><button aria-label="Previous hero slide" onClick={()=>go(index-1)}><ChevronLeft size={17}/></button><div className="hero-dots">{items.map((s,i)=><button key={s.id} aria-label={`Show hero slide ${i+1}: ${s.eyebrow}`} aria-current={index%items.length===i?'true':undefined} onClick={()=>go(i)}><span/></button>)}</div><button aria-label="Next hero slide" onClick={()=>go(index+1)}><ChevronRight size={17}/></button><span className="hero-slide-count">{String(index%items.length+1).padStart(2,'0')} / {String(items.length).padStart(2,'0')}</span>{!reduced&&items.length>1&&<button aria-label={paused?'Play hero carousel':'Pause hero carousel'} onClick={()=>setPaused(!paused)}>{paused?<Play size={14}/>:<Pause size={14}/>}</button>}</div><span className="hero-bottom-statement">NOTHING ABOUT US, WITHOUT US.</span></div>
  </section>;
}
