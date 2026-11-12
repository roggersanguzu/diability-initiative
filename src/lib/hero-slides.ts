import media from '@/data/thrive-media.json';
import leadershipMedia from '@/data/leadership-media.json';

export type HeroSlide = {
  id: string; eyebrow: string; title: string; highlight: string; description: string;
  image: string; imageAlt: string; buttonLabel: string; buttonHref: string;
};
export const defaultHeroSlides: HeroSlide[] = [
  {id:'possibility',eyebrow:'ABILITY. OPPORTUNITY. POSSIBILITY.',title:'A world where\neveryone can',highlight:'thrive.',description:'Potential has no limits. Opportunity shouldn’t either. We empower persons with disabilities with the skills, confidence, and support to build a future of their own.',image:leadershipMedia[1].url,imageAlt:'Ibrahim Tukur, Co-founder and Program Manager of Thrive Disability Initiative',buttonLabel:'Discover our work',buttonHref:'/#programs'},
  {id:'independence',eyebrow:'SKILLS TODAY. POSSIBILITIES TOMORROW.',title:'Build confidence.\nUnlock your',highlight:'potential.',description:'Practical skills, personal guidance, and a community that believes in you. Explore pathways to greater independence and meaningful participation.',image:leadershipMedia[0].url,imageAlt:'Mutari Liman, Co-founder and Executive Director of Thrive Disability Initiative',buttonLabel:'Explore our programs',buttonHref:'/#programs'},
  {id:'together',eyebrow:'NOTHING ABOUT US, WITHOUT US.',title:'A shared voice.\nAn inclusive',highlight:'future.',description:'Led by lived experience and strengthened by collaboration. Join us in building communities where persons with disabilities help shape what comes next.',image:media[0].url,imageAlt:'Portrait from the organization’s shared photo collection',buttonLabel:'Meet our community',buttonHref:'/#community'},
];
export function safeSlideLink(value: unknown): value is string {
  if(typeof value!=='string'||value.length>2048)return false;
  if(/^\/(?!\/)[^\\\s]*$/.test(value))return true;
  try{return new URL(value).protocol==='https:';}catch{return false;}
}
export function validateHeroSlides(value: unknown): string | null {
  if(!Array.isArray(value)||value.length<1||value.length>8)return 'Provide between one and eight hero slides.';
  const ids=new Set<string>();
  for(const slide of value){
    if(!slide||typeof slide!=='object')return 'Each slide must include its content.';
    for(const [key,max] of [['id',80],['eyebrow',100],['title',100],['highlight',40],['description',500],['imageAlt',180],['buttonLabel',60]] as const){
      if(typeof slide[key]!=='string'||!slide[key].trim()||slide[key].length>max)return `Provide ${key} (up to ${max} characters).`;
    }
    if(!/^[a-zA-Z0-9_-]+$/.test(slide.id)||ids.has(slide.id))return 'Slide IDs must be unique letters, numbers, hyphens or underscores.';
    ids.add(slide.id);
    if(!safeSlideLink(slide.buttonHref))return 'Use an internal path or an HTTPS link for the slide button.';
    try {const image=new URL(slide.image);if(image.protocol!=='https:'||image.hostname!=='res.cloudinary.com'||!image.pathname.includes('/image/upload/'))return 'Upload slide images to Cloudinary.';}catch{return 'Choose a valid Cloudinary image.';}
  }
  return null;
}
