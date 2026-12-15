import { Link, useParams } from 'react-router-dom'
import { useState } from 'react'
import { Search, Share2, Clock } from 'lucide-react'
import { industryData, solutions, resources, resourceTypes, readingTime } from '../data/content'
import { Hero, Section, Ph, Cta, Card } from '../components/Ui'
export function NotFound(){return(<><Hero title="Page not found" lead="That page does not exist or has moved." trail={[['Not found']]}/><Section><Link to="/" className="rounded-full bg-brand px-6 py-3 font-semibold text-white">Back to home</Link></Section></>)}
export function Industries(){return(<><Hero title="Industries" lead="Sectors where we can apply our technology services." trail={[['Industries']]}/><Section><Ph>Target sectors, not claims of established expertise.</Ph><div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{industryData.map(i=><Card key={i.slug} to={i.slug} title={i.title} text={i.blurb}/>)}</div></Section><Cta/></>)}
export function IndustryDetail(){const {slug}=useParams();const i=industryData.find(x=>x.slug===slug);if(!i)return <NotFound/>
 return(<><Hero title={i.title} lead={i.blurb} trail={[['Industries','/industries'],[i.title]]}/><Section title="Industry challenges"><Ph>Challenges in {i.title}.</Ph></Section><Section tint title="How we can help"><Ph>Relevant services and solutions.</Ph></Section><Cta/></>)}
export function Solutions(){return(<><Hero title="Technology Solutions" lead="The platforms and technologies we work with." trail={[['Solutions']]}/><Section><div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{solutions.map(s=><Card key={s.slug} to={s.slug} title={s.title} text={s.blurb}/>)}</div><div className="mt-6"><Ph>Partner pages only after partnerships are verified. No partner logos shown.</Ph></div></Section><Cta/></>)}
export function SolutionDetail(){const {slug}=useParams();const s=solutions.find(x=>x.slug===slug);if(!s)return <NotFound/>
 return(<><Hero title={s.title} lead={s.blurb} trail={[['Solutions','/solutions'],[s.title]]}/><Section title="What this covers"><ul className="grid gap-3 md:grid-cols-3">{s.items.map(t=><li key={t} className="rounded-2xl bg-mist p-5 font-semibold">{t}</li>)}</ul></Section><Cta/></>)}
export function Resources(){const [q,setQ]=useState('');const [t,setT]=useState('All')
 const list=resources.filter(r=>(t==='All'||r.type===t)&&(r.title+r.excerpt).toLowerCase().includes(q.toLowerCase()))
 return(<><Hero title="Resources" lead="Insights, articles, case studies and updates." trail={[['Resources']]}/><Section><Ph>All items below are sample content.</Ph>
 <div className="mt-6 flex flex-col gap-4 md:flex-row"><label className="relative flex-1"><span className="sr-only">Search resources</span><Search className="absolute left-3 top-3.5 h-5 w-5 text-slate"/><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search" className="w-full rounded-full border border-slate/30 py-3 pl-11 pr-4"/></label>
 <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">{['All',...resourceTypes].map(c=><button key={c} aria-pressed={t===c} onClick={()=>setT(c)} className={`rounded-full px-4 py-2 text-sm font-medium ${t===c?'bg-brand text-white':'bg-mist'}`}>{c}</button>)}</div></div>
 <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{list.map(r=><Card key={r.slug} to={r.slug} title={r.title} text={`${r.type} · ${readingTime(r)} min read. ${r.excerpt}`}/>)}</div>{!list.length&&<p className="mt-8 text-slate">No results. Try another search or category.</p>}</Section></>)}
export function ResourceDetail(){const {slug}=useParams();const r=resources.find(x=>x.slug===slug);const [msg,setMsg]=useState('');if(!r)return <NotFound/>
 const share=async()=>{try{if(navigator.share)await navigator.share({title:r.title,url:location.href});else{await navigator.clipboard.writeText(location.href);setMsg('Link copied')}}catch{}}
 return(<><Hero title={r.title} lead={r.excerpt} trail={[['Resources','/resources'],[r.title]]}><p className="mt-4 flex items-center gap-2 text-sm text-white/70"><Clock className="h-4 w-4"/>{readingTime(r)} min read · {r.type}</p></Hero>
 <Section><article className="mx-auto max-w-2xl space-y-5 text-lg leading-8">{r.body.map((b,i)=><p key={i}>{b}</p>)}<button onClick={share} className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white"><Share2 className="h-4 w-4"/>Share</button> <span role="status" className="text-sm text-slate">{msg}</span></article></Section>
 <Section tint title="Related"><div className="grid gap-5 md:grid-cols-3">{resources.filter(x=>x.slug!==r.slug&&x.type===r.type||x.slug!==r.slug).slice(0,3).map(x=><Card key={x.slug} to={`/resources/${x.slug}`} title={x.title} text={x.excerpt}/>)}</div></Section></>)}
export function About(){return(<><Hero title="About Maintain System" lead="A technology partner focused on keeping businesses moving." trail={[['About Us']]}/>
{['Company overview','Our story','Our mission','Our vision','Our values','Our approach','Why choose Maintain System','Leadership and team'].map((h,i)=><Section key={h} title={h} tint={i%2===1}><Ph>Content for "{h}" to be supplied. No names or history are invented.</Ph></Section>)}
<Cta text="Interested in joining us?"/></>)}
export function Careers(){return(<><Hero title="Careers" lead="Build and maintain technology that matters." trail={[['Careers']]}/>
{['Working at Maintain System','Company culture','Benefits','Career opportunities'].map((h,i)=><Section key={h} title={h} tint={i%2===1}><Ph>{h} content to be supplied. No vacancies are listed until real roles exist.</Ph></Section>)}
<Cta text="Interested in working with us? Get in touch."/></>)}
const legal:Record<string,string>={privacy:'Privacy Policy',cookies:'Cookie Policy',terms:'Terms of Use'}
export function Legal(){const {doc}=useParams();const t=legal[doc??''];if(!t)return <NotFound/>
 return(<><Hero title={t} trail={[[t]]}/><Section><Ph>{t} text must be provided or reviewed by a legal professional before launch.</Ph></Section></>)}
