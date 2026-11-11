import Image from 'next/image';
export default function CustomSpinner({label='Preparing your experience...',compact=false}:{label?:string;compact?:boolean}){
  if(compact)return <span className="thrive-inline-loading" role="status"><span aria-hidden="true"/>{label}</span>;
  return <div className="thrive-loading-screen" role="status" aria-live="polite"><div className="thrive-loading-mark"><Image src="/image.png" width={112} height={112} alt="" priority/><span aria-hidden="true"/></div><span className="thrive-loading-eyebrow">THRIVE DISABILITY INITIATIVE</span><h2>Every possibility begins<br/>with a little connection.</h2><p>{label}</p><div className="thrive-loading-track" aria-hidden="true"><span/></div><small>INCLUSION. EMPOWERMENT. OPPORTUNITY.</small></div>;
}
