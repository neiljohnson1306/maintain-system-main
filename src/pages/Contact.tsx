import { useState, FormEvent } from 'react'
import { Hero } from '../components/Ui'
import { services, site } from '../data/site'
type S='idle'|'sending'|'ok'|'error'|'unconfigured'
export default function Contact(){
 const [status,setStatus]=useState<S>('idle');const [errs,setErrs]=useState<Record<string,string>>({})
 async function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();const f=e.currentTarget;const d=new FormData(f);const er:Record<string,string>={}
  if(!String(d.get('name')).trim())er.name='Enter your full name.'
  if(!/^\S+@\S+\.\S+$/.test(String(d.get('email'))))er.email='Enter a valid business email.'
  if(!String(d.get('message')).trim())er.message='Enter a message.'
  if(!d.get('consent'))er.consent='Please agree before sending.'
  setErrs(er);if(Object.keys(er).length)return
  if(!site.formspreeId){setStatus('unconfigured');return}
  setStatus('sending')
  try{const r=await fetch(`https://formspree.io/f/${site.formspreeId}`,{method:'POST',body:d,headers:{Accept:'application/json'}});if(r.ok){setStatus('ok');f.reset()}else setStatus('error')}catch{setStatus('error')}}
 const inp='mt-1 w-full rounded-xl border border-slate/30 px-4 py-3'
 const F=({n,l,t='text',req=false}:{n:string;l:string;t?:string;req?:boolean})=><div><label htmlFor={n} className="text-sm font-medium">{l}{req&&' *'}</label><input id={n} name={n} type={t} className={inp} aria-invalid={!!errs[n]}/>{errs[n]&&<p role="alert" className="text-sm text-red-600">{errs[n]}</p>}</div>
 return(<><Hero title="Contact Us" lead="Tell us about your goals and we will get back to you." trail={[['Contact Us']]}/>
 <div className="mx-auto max-w-2xl px-5 py-14">
 <form onSubmit={submit} noValidate className="mt-8 space-y-5"><F n="name" l="Full name" req/><F n="email" l="Business email" t="email" req/><F n="company" l="Company"/><F n="phone" l="Phone" t="tel"/>
  <div><label htmlFor="service" className="text-sm font-medium">Service interested in</label><select id="service" name="service" className={inp}><option value="">Select</option>{services.map(s=><option key={s.slug}>{s.title}</option>)}</select></div>
  <div><label htmlFor="message" className="text-sm font-medium">Message *</label><textarea id="message" name="message" rows={5} className={inp}/>{errs.message&&<p role="alert" className="text-sm text-red-600">{errs.message}</p>}</div>
  <div><label className="flex gap-3 text-sm"><input type="checkbox" name="consent" className="mt-1 h-5 w-5"/>I agree to be contacted about my enquiry.</label>{errs.consent&&<p role="alert" className="text-sm text-red-600">{errs.consent}</p>}</div>
  <button disabled={status==='sending'} className="rounded-full bg-brand px-8 py-3.5 font-semibold text-white disabled:opacity-60">{status==='sending'?'Sending…':'Send message'}</button>
  <div aria-live="polite">{status==='ok'&&<p className="text-green-700">Thanks, your message was sent.</p>}{status==='error'&&<p className="text-red-600">Your message was not sent. Try again or email us.</p>}{status==='unconfigured'&&<p className="text-amber-700">Form not connected yet. Set VITE_FORMSPREE_ID to enable sending.</p>}</div></form></div></>)}
