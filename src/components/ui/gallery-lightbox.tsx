'use client';
import {useEffect,useRef} from 'react';
import {ChevronLeft,ChevronRight,X} from 'lucide-react';
import media from '@/data/thrive-media.json';
export default function GalleryLightbox({index,onChange,onClose}:{index:number|null;onChange:(i:number)=>void;onClose:()=>void}){
 const dialog=useRef<HTMLDialogElement>(null);
 useEffect(()=>{const d=dialog.current;if(index!==null&&!d?.open)d?.showModal();if(index===null&&d?.open)d.close();},[index]);
 function go(offset:number){if(index!==null)onChange((index+offset+media.length)%media.length);}
 return <dialog ref={dialog} className="thrive-lightbox" aria-label="Community photo preview" onClose={onClose} onClick={e=>{if(e.target===e.currentTarget)onClose();}} onKeyDown={e=>{if(e.key==='ArrowLeft')go(-1);if(e.key==='ArrowRight')go(1);}}><div className="lightbox-top"><span>THE THRIVE COMMUNITY</span><button aria-label="Close photo preview" onClick={onClose}><X/></button></div>{index!==null&&<img src={media[index].url} alt={`Portrait from Thrive’s shared community collection, photo ${index+1}`}/>}<div className="lightbox-controls"><button aria-label="Previous enlarged photo" onClick={()=>go(-1)}><ChevronLeft/></button><span aria-live="polite">{(index??0)+1} / {media.length}</span><button aria-label="Next enlarged photo" onClick={()=>go(1)}><ChevronRight/></button></div></dialog>;
}
