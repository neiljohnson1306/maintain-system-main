import { useState, useEffect } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { Menu, X, ChevronDown } from 'lucide-react'
import { services, site } from '../data/site'
import { BackToTop } from './Ui'
const nav=[['/','Home'],['/services','Services'],['/industries','Industries'],['/solutions','Solutions'],['/resources','Resources'],['/about','About Us'],['/contact','Contact Us']]
const logo=`${import.meta.env.BASE_URL}logo.svg`
export default function Layout(){
 const [open,setOpen]=useState(false);const {pathname}=useLocation()
 useEffect(()=>{setOpen(false);window.scrollTo(0,0)},[pathname])
 const cls=({isActive}:{isActive:boolean})=>`px-3 py-2 text-sm font-medium ${isActive?'text-cyan':'text-white/80 hover:text-white'}`
 return(<>
 <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:p-3">Skip to content</a>
 <header className="sticky top-0 z-40 bg-navy/95 backdrop-blur text-white">
  <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5">
   <Link to="/" aria-label="Maintain System home"><img src={logo} alt="" className="h-8 invert-0" style={{filter:'brightness(0) invert(1)'}}/></Link>
   <nav className="hidden lg:flex items-center" aria-label="Main">
    {nav.map(([to,l])=> l==='Services'?
     <div key={to} className="group relative"><NavLink to={to} className={cls}>{l}<ChevronDown className="ml-1 inline h-4 w-4"/></NavLink>
      <div className="invisible absolute left-0 top-full w-80 rounded-2xl bg-navy2 p-3 opacity-0 shadow-xl group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
       {services.map(s=><Link key={s.slug} to={`/services/${s.slug}`} className="block rounded-lg px-3 py-2 text-sm text-white/80 hover:bg-white/10 hover:text-white">{s.title}</Link>)}</div></div>
     :<NavLink key={to} to={to} end={to==='/'} className={cls}>{l}</NavLink>)}
    <Link to="/contact" className="ml-4 rounded-full bg-brand px-5 py-2 text-sm font-semibold hover:bg-blue-500">Let's Talk</Link>
   </nav>
   <button className="lg:hidden p-2" aria-label={open?'Close menu':'Open menu'} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
  </div>
  {open&&<nav className="lg:hidden border-t border-white/10 bg-navy px-5 pb-6" aria-label="Mobile">
   {nav.map(([to,l])=><Link key={to} to={to} className="block py-3 text-lg">{l}</Link>)}
   <Link to="/contact" className="mt-3 block rounded-full bg-brand py-3 text-center font-semibold">Let's Talk</Link></nav>}
 </header>
 <main id="main"><Outlet/></main>
 <footer className="bg-navy text-white/70"><div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-3">
  <div><p className="font-display text-xl font-bold text-white">{site.name}</p><p className="mt-3 max-w-xs text-sm">{site.tagline}</p></div>
  <div><p className="font-semibold text-white">Services</p><ul className="mt-3 space-y-2 text-sm">{services.map(s=><li key={s.slug}><Link to={`/services/${s.slug}`}>{s.title}</Link></li>)}</ul></div>
  <div><p className="font-semibold text-white">Company</p><ul className="mt-3 space-y-2 text-sm"><li><Link to="/about">About Us</Link></li><li><Link to="/industries">Industries</Link></li><li><Link to="/careers">Careers</Link></li><li><Link to="/contact">Contact Us</Link></li><li><Link to="/legal/privacy">Privacy</Link></li><li><Link to="/legal/cookies">Cookies</Link></li><li><Link to="/legal/terms">Terms</Link></li></ul></div>
 </div><p className="border-t border-white/10 py-5 text-center text-xs">© {new Date().getFullYear()} {site.name}</p></footer><BackToTop/></>)}
