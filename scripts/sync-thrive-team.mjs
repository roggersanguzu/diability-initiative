/** Sync the verified official team without replacing later admin edits. Run with --apply to persist. */
import nextEnv from '@next/env';
import dns from 'node:dns';
import {MongoClient} from 'mongodb';
import {readFile} from 'node:fs/promises';
nextEnv.loadEnvConfig(process.cwd());
dns.setServers((process.env.MONGODB_DNS_SERVERS||'1.1.1.1,8.8.8.8').split(','));
const client=new MongoClient(process.env.MONGODB_URI,{serverSelectionTimeoutMS:15000});
const leaders=JSON.parse(await readFile('src/data/leadership-profiles.json','utf8'));
const portraits=JSON.parse(await readFile('src/data/leadership-media.json','utf8'));
const officialSocials=[{name:'LinkedIn',url:'https://www.linkedin.com/company/e2einitiative/'},{name:'Facebook',url:'https://www.facebook.com/profile.php?id=61590989300842'}];
try{
 await client.connect();const db=client.db(process.env.MONGODB_DB||'thrive_disability');const collection=db.collection('platform_settings');const current=await collection.findOne({key:'dream-alive'});const changes={};
 if(!current?.leaders?.length||(current.leaders.length===2&&current.leaders.every(p=>['muntari-liman','ibrahim-tukur'].includes(p.id)&&!p.image))){changes.leaders=leaders;}
 if(current?.heroSlides?.length&&current.heroSlides[0].image!==portraits[1].url){changes['heroSlides.0.image']=portraits[1].url;changes['heroSlides.0.imageAlt']='Ibrahim Tukur, Co-founder and Program Manager of Thrive Disability Initiative';}
 const socials=[...(current?.socials||[{name:'WhatsApp',url:'https://wa.me/2347012257138'}])];for(const s of officialSocials)if(!socials.some(v=>v.url===s.url||v.name.toLowerCase()===s.name.toLowerCase()))socials.push(s);if(JSON.stringify(socials)!==JSON.stringify(current?.socials))changes.socials=socials;
 console.log('Verified team: '+leaders.length+' named profiles. Pending settings fields: '+Object.keys(changes).join(', '));
 if(process.argv.includes('--apply')){
  if(Object.keys(changes).length){const filter=current?{_id:current._id,leaders:current.leaders,heroSlides:current.heroSlides,socials:current.socials}:{key:'dream-alive'};const result=await collection.updateOne(filter,{$set:{key:'dream-alive',...changes}},{upsert:!current});if(current&&!result.matchedCount)throw Error('Settings changed concurrently. Read and retry.');}
  for(const [order,p] of portraits.entries())await db.collection('media').updateOne({sourceId:'official-team-'+leaders[order].id},{$set:{...p,sourceId:'official-team-'+leaders[order].id,order,kind:'leadership-portrait',storage:'cloudinary',organization:'Thrive Disability Initiative'}},{upsert:true});
  console.log('MongoDB settings and Cloudinary media metadata synchronized.');
 }else console.log('Dry run only. Add --apply to save.');
}finally{await client.close();}
