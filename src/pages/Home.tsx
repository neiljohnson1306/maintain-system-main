import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import Seo from '../components/Seo'
import { services, industries, site } from '../data/site'
export default function Home(){return(<>
<Seo title="IT Solutions & Digital Transformation" description={site.intro}/>
<section className="relative overflow-hidden bg-navy text-white">
 <div aria-hidden className="absolute -right-32 -top-32 h-[34rem] w-[34rem] rounded-full bg-gradient-to-br from-brand to-cyan opacity-30 blur-3xl"/>
 <div aria-hidden className="absolute inset-0 opacity-[.07]" style={{backgroundImage:'linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)',backgroundSize:'48px 48px'}}/>
 <motion.div initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.7}} className="relative mx-auto max-w-7xl px-5 py-24 md:py-36">
  <h1 className="max-w-4xl text-5xl font-extrabold leading-[1.05] md:text-7xl">{site.tagline}</h1>
  <p className="mt-6 max-w-xl text-lg text-white/75">{site.intro}</p>
  <div className="mt-10 flex flex-wrap gap-4">
   <Link to="/services" className="rounded-full bg-brand px-7 py-3.5 font-semibold hover:bg-blue-500">Explore Our Services</Link>
   <Link to="/contact" className="rounded-full border border-white/30 px-7 py-3.5 font-semibold hover:bg-white/10">Let's Talk</Link></div>
 </motion.div></section>
<section className="mx-auto max-w-7xl px-5 py-20">
 <h2 className="max-w-2xl text-3xl font-bold md:text-4xl">What we do</h2>
 <div className="mt-10 grid gap-5 md:grid-cols-6">
  {services.map((s,i)=><Link key={s.slug} to={`/services/${s.slug}`} className={`group rounded-3xl p-7 ${i===0?'md:col-span-4 bg-navy2 text-white':i===1?'md:col-span-2 bg-mist':'md:col-span-2 bg-mist'} ${i===3?'md:col-span-4 bg-brand/10':''}`}>
   <h3 className="text-xl font-bold">{s.title}</h3><p className={`mt-2 text-sm ${i===0?'text-white/70':'text-slate'}`}>{s.summary}</p>
   <ArrowRight className="mt-6 h-5 w-5 transition group-hover:translate-x-1"/></Link>)}</div></section>
<section className="bg-mist py-20"><div className="mx-auto max-w-7xl px-5"><h2 className="text-3xl font-bold md:text-4xl">Industries we can serve</h2>
 <p className="mt-3 text-slate">Target sectors, to be confirmed against company experience.</p>
 <ul className="mt-8 flex flex-wrap gap-3">{industries.map(i=><li key={i} className="rounded-full bg-white px-5 py-2 text-sm shadow-sm">{i}</li>)}</ul></div></section>
<section className="bg-navy py-20 text-center text-white"><h2 className="text-3xl font-bold md:text-4xl">Tell us what you want to move forward</h2>
 <Link to="/contact" className="mt-8 inline-block rounded-full bg-cyan px-8 py-3.5 font-semibold text-navy">Let's Talk</Link></section></>)}
