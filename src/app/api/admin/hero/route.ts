import {NextResponse} from 'next/server';
import {getSessionUser} from '@/lib/auth';
import {getDatabase} from '@/lib/db';
import {sameOrigin,rateLimited,clientKey} from '@/lib/request-security';
import {validateHeroSlides,type HeroSlide} from '@/lib/hero-slides';
import {getPlatformSettings} from '@/lib/opportunities';
import {defaultHeroSlides} from '@/lib/hero-slides';

export async function GET(){
  try{
    if(!await getSessionUser())return NextResponse.json({error:'Sign in to view hero settings.'},{status:401});
    const settings=await getPlatformSettings();
    return NextResponse.json({slides:settings.heroSlides||defaultHeroSlides},{headers:{'Cache-Control':'no-store'}});
  }catch{return NextResponse.json({error:'Hero settings are temporarily unavailable.'},{status:503});}
}

export async function PUT(request:Request){
  if(!sameOrigin(request))return NextResponse.json({error:'Invalid origin.'},{status:403});
  try{
    const user=await getSessionUser();
    if(!user)return NextResponse.json({error:'Sign in to manage hero slides.'},{status:401});
    if(rateLimited(`hero:${clientKey(request)}`,30,600000))return NextResponse.json({error:'Please wait before saving again.'},{status:429});
    if(Number(request.headers.get('content-length')||0)>30000)return NextResponse.json({error:'Slide content is too large.'},{status:413});
    const body=await request.json().catch(()=>null);const error=validateHeroSlides(body?.slides);
    if(error)return NextResponse.json({error},{status:400});
    const slides=(body.slides as HeroSlide[]).map(s=>Object.fromEntries(['id','eyebrow','title','highlight','description','image','imageAlt','buttonLabel','buttonHref'].map(key=>[key,s[key as keyof HeroSlide].trim()])));
    const db=await getDatabase();if(!db)throw Error();
    await db.collection('platform_settings').updateOne({key:'dream-alive'},{$set:{heroSlides:slides,heroUpdatedAt:new Date().toISOString(),heroUpdatedBy:user.email}},{upsert:true});
    return NextResponse.json({success:true});
  }catch{return NextResponse.json({error:'Unable to save hero slides. Please try again.'},{status:503});}
}
