import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import { Services, ServiceDetail } from './pages/Services'
import { Industries, IndustryDetail, Solutions, SolutionDetail, Resources, ResourceDetail, About, Careers, Legal, NotFound } from './pages/Other'
import Contact from './pages/Contact'
export default function App(){return(<Routes><Route element={<Layout/>}>
<Route index element={<Home/>}/><Route path="services" element={<Services/>}/><Route path="services/:slug" element={<ServiceDetail/>}/><Route path="services/:slug/:sub" element={<ServiceDetail/>}/>
<Route path="industries" element={<Industries/>}/><Route path="industries/:slug" element={<IndustryDetail/>}/>
<Route path="solutions" element={<Solutions/>}/><Route path="solutions/:slug" element={<SolutionDetail/>}/>
<Route path="resources" element={<Resources/>}/><Route path="resources/:slug" element={<ResourceDetail/>}/>
<Route path="about" element={<About/>}/><Route path="careers" element={<Careers/>}/><Route path="contact" element={<Contact/>}/><Route path="legal/:doc" element={<Legal/>}/>
<Route path="*" element={<NotFound/>}/></Route></Routes>)}
