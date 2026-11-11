import Image from 'next/image';
import Link from 'next/link';
export default function Brand({inverse=false}:{inverse?:boolean}) {return <Link href="/" className={`portal-brand thrive-brand ${inverse?'portal-brand-inverse':''}`} aria-label="Thrive Disability Initiative home"><span className="thrive-logo"><Image src="/image.png" width={78} height={78} alt="" priority/></span><span className="thrive-wordmark">THRIVE<small>DISABILITY INITIATIVE</small></span></Link>;}
