import {NextResponse}from'next/server';
import{getSessionUser}from'@/lib/auth';
import{getDatabase}from'@/lib/db';
import{sameOrigin,rateLimited,clientKey}from'@/lib/request-security';
import{getPlatformSettings}from'@/lib/opportunities';
import{defaultProjects,validateProjects,type Project}from'@/lib/projects';
export async function GET(){try{if(!await getSessionUser())return NextResponse.json({error:'Sign in to view projects.'},{status:401});return NextResponse.json({projects:(await getPlatformSettings()).projects||defaultProjects},{headers:{'Cache-Control':'no-store'}});}catch{return NextResponse.json({error:'Projects are temporarily unavailable.'},{status:503});}}
export async function PUT(request:Request){
 if(!sameOrigin(request))return NextResponse.json({error:'Invalid origin.'},{status:403});
 try{const user=await getSessionUser();if(!user)return NextResponse.json({error:'Sign in to manage projects.'},{status:401});if(rateLimited(`projects:${clientKey(request)}`,30,600000))return NextResponse.json({error:'Please wait before saving again.'},{status:429});if(Number(request.headers.get('content-length')||0)>150000)return NextResponse.json({error:'Project content is too large.'},{status:413});const body=await request.json().catch(()=>null);const error=validateProjects(body?.projects);if(error)return NextResponse.json({error},{status:400});const projects=(body.projects as Project[]).map(p=>({id:p.id.trim(),title:p.title.trim(),category:p.category.trim(),location:p.location.trim(),summary:p.summary.trim(),detail:p.detail.trim(),source:p.source.trim(),images:p.images.map(i=>({url:i.url.trim(),caption:i.caption.trim()}))}));const db=await getDatabase();if(!db)throw Error();await db.collection('platform_settings').updateOne({key:'dream-alive'},{$set:{projects,projectsUpdatedAt:new Date().toISOString(),projectsUpdatedBy:user.email}},{upsert:true});return NextResponse.json({success:true});}catch{return NextResponse.json({error:'Unable to save projects. Please try again.'},{status:503});}
}
