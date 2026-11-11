export type Leader={id:string;name:string;role:string;tier:string;bio:string;focus:string;image:string};
/** Names and roles checked against the organization's public site, 9 November 2026. */
export const defaultLeadership:Leader[]=[
 {id:'muntari-liman',name:'Muntari Liman',role:'Co-Founder',tier:'Founding leadership',bio:'Muntari’s work centres on disability rights, community-led advocacy, and removing barriers to inclusion.',focus:'Disability rights & inclusive communities',image:''},
 {id:'ibrahim-tukur',name:'Ibrahim Tukur',role:'Co-Founder',tier:'Founding leadership',bio:'Ibrahim advocates for economic empowerment and social justice, creating pathways for persons with disabilities to participate and lead.',focus:'Economic empowerment & social justice',image:''},
];
export function validateLeadership(value:unknown):string|null{
 if(!Array.isArray(value)||value.length<1||value.length>20)return 'Provide between one and twenty leadership profiles.';
 const ids=new Set<string>();
 for(const p of value){if(!p||typeof p!=='object')return 'Provide valid leadership profiles.';
  for(const [key,max] of [['id',80],['name',100],['role',100],['tier',100],['bio',1500],['focus',150]] as const){if(typeof p[key]!=='string'||!p[key].trim()||p[key].length>max)return `Provide ${key} (up to ${max} characters).`;}
  if(!/^[a-zA-Z0-9_-]+$/.test(p.id)||ids.has(p.id))return 'Profile IDs must be unique.';ids.add(p.id);
  if(typeof p.image!=='string')return 'Provide a profile image or leave it empty.';
  if(p.image){try{const u=new URL(p.image);if(u.protocol!=='https:'||u.hostname!=='res.cloudinary.com'||!u.pathname.includes('/image/upload/'))return 'Upload confirmed portraits to Cloudinary.';}catch{return 'Provide a valid Cloudinary portrait.';}}
 }
 return null;
}
