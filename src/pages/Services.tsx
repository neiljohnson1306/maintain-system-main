import { useParams, Link } from 'react-router-dom'
import { Check } from 'lucide-react'
import { services } from '../data/site'
import { industryData, slugify } from '../data/content'
import { Hero, Section, Ph, Cta, Card } from '../components/Ui'
import { NotFound } from './Other'
export function Services(){return(<><Hero title="Services" lead="Six service areas, from strategy to day-to-day support." trail={[['Services']]}/>
<Section><Ph>Proposed portfolio. Confirm before presenting as established capabilities.</Ph><div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{services.map(s=><Card key={s.slug} to={s.slug} title={s.title} text={s.summary}/>)}</div></Section><Cta/></>)}
export function ServiceDetail(){const {slug,sub}=useParams();const s=services.find(x=>x.slug===slug);if(!s)return <NotFound/>
 const item=sub?s.items.find(i=>slugify(i)===sub):undefined;if(sub&&!item)return <NotFound/>
 const title=item??s.title
 return(<><Hero title={title} lead={item?`Part of ${s.title}.`:s.summary} trail={item?[['Services','/services'],[s.title,`/services/${s.slug}`],[item]]:[['Services','/services'],[s.title]]}/>
 <Section title="Overview"><Ph>Overview copy for {title}.</Ph></Section>
 <Section tint title={item?'Related capabilities':'Key capabilities'}><ul className="grid gap-3 md:grid-cols-2">{s.items.map(i=><li key={i}><Link to={`/services/${s.slug}/${slugify(i)}`} className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm hover:shadow-md"><Check className="h-5 w-5 text-brand"/>{i}</Link></li>)}</ul></Section>
 <Section title="Business challenges"><Ph>Challenges clients face in this area.</Ph></Section>
 <Section tint title="Our delivery approach"><ol className="grid gap-4 md:grid-cols-4">{['Discover','Design','Deliver','Support'].map((t,i)=><li key={t} className="rounded-2xl bg-white p-5 shadow-sm"><span className="text-sm font-bold text-brand">Step {i+1}</span><p className="mt-1 text-lg font-bold">{t}</p></li>)}</ol></Section>
 <Section title="Technology ecosystem"><Ph>Verified technologies and partners only.</Ph></Section>
 <Section tint title="Related industries"><div className="flex flex-wrap gap-3">{industryData.slice(0,4).map(i=><Link key={i.slug} to={`/industries/${i.slug}`} className="rounded-full bg-white px-5 py-2 text-sm shadow-sm hover:text-brand">{i.title}</Link>)}</div></Section>
 <Cta text={`Talk to us about ${title}`}/></>)}
