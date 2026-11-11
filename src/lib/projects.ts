import archive from '@/data/project-archive.json';
import portraits from '@/data/leadership-media.json';
export type Project={id:string;title:string;category:string;location:string;summary:string;detail:string;source:string;images:{url:string;caption:string}[]};
export const defaultProjects:Project[]=[
 {id:'hadejia-mentorship',title:'Learning together in Hadejia',category:'Mentorship',location:'Hadejia, Jigawa State',summary:'Deaf pupils explored teamwork, shared ideas, and presented their work during a school mentorship programme in June 2026.',detail:'The sessions encouraged collaboration, communication, and confidence at the School for the Hearing Impaired.',source:'https://www.linkedin.com/company/e2einitiative/',images:[{url:archive.url,caption:archive.caption},{url:portraits[1].url,caption:'Ibrahim Tukur, Thrive Program Manager'}]},
 {id:'niamey-career-guidance',title:'Career guidance and rights awareness',category:'Education',location:'Niamey, Niger Republic',summary:'A one-day programme brought together 20 Deaf students and youths to explore career choices and disability rights.',detail:'Participants shared experiences, asked questions, and considered their education and employment aspirations at the School for the Deaf of Niamey.',source:'https://www.linkedin.com/company/e2einitiative/',images:[{url:portraits[8].url,caption:'Ahmed Musa Zubairu, Country Representative of Niger'},{url:archive.url,caption:archive.caption}]},
 {id:'sign-language-advocacy',title:'Standing together for sign language',category:'Advocacy',location:'Abuja, Nigeria',summary:'Thrive joined the Deaf community at the Nigerian Sign Language Convention 2.0 and national rally in 2026.',detail:'The team supported calls for sign language recognition and equal access to communication and education.',source:'https://www.linkedin.com/company/e2einitiative/',images:[{url:portraits[0].url,caption:'Mutari Liman, Thrive Executive Director'},{url:archive.url,caption:archive.caption}]},
];
export function validateProjects(value:unknown):string|null{
 if(!Array.isArray(value)||value.length>20)return 'Provide up to twenty projects.';
 const ids=new Set<string>();
 for(const p of value){if(!p||typeof p!=='object')return 'Provide valid projects.';
  for(const [key,max] of [['id',80],['title',140],['category',60],['location',120],['summary',500],['detail',3000]] as const)if(typeof p[key]!=='string'||!p[key].trim()||p[key].length>max)return `Provide ${key} (up to ${max} characters).`;
  if(!/^[a-zA-Z0-9_-]+$/.test(p.id)||ids.has(p.id))return 'Project IDs must be unique.';ids.add(p.id);
  try{if(new URL(p.source).protocol!=='https:')return 'Use an HTTPS source link.';}catch{return 'Provide a source link.';}
  if(!Array.isArray(p.images)||p.images.length!==2)return 'Add two project images.';
  for(const img of p.images){try{const u=new URL(img.url);if(u.protocol!=='https:'||u.hostname!=='res.cloudinary.com'||!u.pathname.includes('/image/upload/'))return 'Upload project images to Cloudinary.';}catch{return 'Provide valid images.';}if(typeof img.caption!=='string'||!img.caption.trim()||img.caption.length>200)return 'Describe each project image.';}
 }return null;
}
