import {NextResponse} from 'next/server';
import {isAdmin} from '@/lib/auth';
import {getDatabase} from '@/lib/db';
import {sameOrigin,rateLimited,clientKey} from '@/lib/request-security';
import {getPlatformSettings} from '@/lib/opportunities';
import {defaultLeadership,validateLeadership,type Leader} from '@/data/leadership';
export async function GET(){
 try{if(!await isAdmin())return NextResponse.json({error:'Only the super administrator can manage leadership.'},{status:403});const settings=await getPlatformSettings();return NextResponse.json({leaders:settings.leaders||defaultLeadership},{headers:{'Cache-Control':'no-store'}});}catch{return NextResponse.json({error:'Leadership settings are temporarily unavailable.'},{status:503});}
}
export async function PUT(request:Request){
 if(!sameOrigin(request))return NextResponse.json({error:'Invalid origin.'},{status:403});
 try{if(!await isAdmin())return NextResponse.json({error:'Only the super administrator can manage leadership.'},{status:403});if(rateLimited(`leadership:${clientKey(request)}`,20,600000))return NextResponse.json({error:'Please wait before saving again.'},{status:429});if(Number(request.headers.get('content-length')||0)>60000)return NextResponse.json({error:'Leadership content is too large.'},{status:413});const body=await request.json().catch(()=>null);const error=validateLeadership(body?.leaders);if(error)return NextResponse.json({error},{status:400});const leaders=(body.leaders as Leader[]).map(p=>Object.fromEntries(['id','name','role','tier','bio','focus','image'].map(k=>[k,p[k as keyof Leader].trim()])));const db=await getDatabase();if(!db)throw Error();await db.collection('platform_settings').updateOne({key:'dream-alive'},{$set:{leaders,leadershipUpdatedAt:new Date().toISOString()}},{upsert:true});return NextResponse.json({success:true});}catch{return NextResponse.json({error:'Unable to save leadership profiles.'},{status:503});}
}
