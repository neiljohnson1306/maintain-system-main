import { Link } from 'react-router-dom'
import { useEffect, useState, ReactNode } from 'react'
import { ArrowUp, ChevronRight } from 'lucide-react'
import Seo from './Seo'
export function Crumbs({trail}:{trail:[string,string?][]}){return(<nav aria-label="Breadcrumb" className="text-sm text-white/60"><ol className="flex flex-wrap items-center gap-1"><li><Link to="/" className="hover:text-white">Home</Link></li>
{trail.map(([l,to],i)=><li key={l} className="flex items-center gap-1"><ChevronRight className="h-3 w-3"/>{to?<Link to={to} className="hover:text-white">{l}</Link>:<span aria-current={i===trail.length-1?'page':undefined} className="text-white">{l}</span>}</li>)}</ol></nav>)}
export function Hero({title,lead,trail,desc,children}:{title:string;lead?:string;trail:[string,string?][];desc?:string;children?:ReactNode}){return(<>
<Seo title={title} description={desc??lead??title}/>
<section className="relative overflow-hidden bg-gradient-to-br from-navy via-navy2 to-[#12356f] text-white">
<div aria-hidden className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-cyan/25 blur-3xl"/>
<div aria-hidden className="absolute inset-0 opacity-[.06]" style={{backgroundImage:'linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)',backgroundSize:'48px 48px'}}/>
<div className="relative mx-auto max-w-7xl px-5 py-16 md:py-24"><Crumbs trail={trail}/><h1 className="mt-5 max-w-3xl text-4xl font-extrabold leading-tight md:text-6xl">{title}</h1>{lead&&<p className="mt-4 max-w-2xl text-lg text-white/75">{lead}</p>}{children}</div></section></>)}
export const Section=({title,children,tint}:{title?:string;children:ReactNode;tint?:boolean})=><section className={tint?'bg-mist':''}><div className="mx-auto max-w-7xl px-5 py-14">{title&&<h2 className="mb-6 text-2xl font-bold md:text-3xl">{title}</h2>}{children}</div></section>
export const Ph=({children}:{children:ReactNode})=><p className="rounded-xl border border-dashed border-brand/40 bg-brand/5 p-4 text-sm text-slate">PLACEHOLDER: {children}</p>
export const Cta=({text='Tell us what you want to move forward'}:{text?:string})=><section className="bg-gradient-to-r from-brand to-[#1d4ed8] py-16 text-center text-white"><h2 className="mx-auto max-w-2xl px-5 text-3xl font-bold">{text}</h2><Link to="/contact" className="mt-6 inline-block rounded-full bg-white px-8 py-3.5 font-semibold text-brand">Let's Talk</Link></section>
export function BackToTop(){const [s,set]=useState(false);useEffect(()=>{const f=()=>set(scrollY>600);addEventListener('scroll',f);return()=>removeEventListener('scroll',f)},[])
 return s?<button aria-label="Back to top" onClick={()=>scrollTo({top:0,behavior:'smooth'})} className="fixed bottom-5 right-5 z-40 rounded-full bg-brand p-3 text-white shadow-lg"><ArrowUp/></button>:null}
export const Card=({to,title,text}:{to:string;title:string;text:string})=><Link to={to} className="group rounded-3xl border border-brand/10 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-brand/40 hover:shadow-lg"><h3 className="text-xl font-bold text-navy">{title}</h3><p className="mt-2 text-sm text-slate">{text}</p><span className="mt-4 inline-block text-sm font-semibold text-brand">Learn more</span></Link>
