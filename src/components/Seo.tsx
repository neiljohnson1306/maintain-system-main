import { Helmet } from 'react-helmet-async'
export default function Seo({title,description}:{title:string;description:string}){
 const t=`${title} | Maintain System`
 return <Helmet><title>{t}</title><meta name="description" content={description}/><meta property="og:title" content={t}/><meta property="og:description" content={description}/><link rel="canonical" href={location.origin+location.pathname}/></Helmet>}
