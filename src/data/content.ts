import { industries, services } from './site'
export const slugify=(s:string)=>s.toLowerCase().replace(/&/g,'and').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')
const focus:Record<string,string>={'Financial Services':'Secure, auditable systems and reliable reporting.','Banking and Insurance':'Core system modernisation and resilient integrations.','Manufacturing':'Connected operations, asset management and plant data.','Healthcare':'Dependable systems, data protection and joined-up records.','Retail and E-commerce':'Fast storefronts, unified customer data and stable operations.','Energy and Utilities':'Asset management, field service and operational continuity.','Logistics and Transportation':'Visibility across fleets, depots and supply chains.','Professional Services':'Efficient delivery platforms, CRM and secure collaboration.','Public Sector':'Accessible digital services and long-term maintainability.'}
export const industryData=industries.map(t=>({slug:slugify(t),title:t,blurb:focus[t]}))
export const solutions=[
{slug:'enterprise-platforms',title:'Enterprise Platforms',blurb:'Core platforms that run the business.',items:['Enterprise applications','Workflow platforms','Asset and service management']},
{slug:'cloud-technologies',title:'Cloud Technologies',blurb:'Flexible, secure and cost-aware cloud.',items:['Cloud migration','Hybrid environments','Cost optimisation']},
{slug:'data-platforms',title:'Data Platforms',blurb:'Trusted data ready for analysis.',items:['Data pipelines','Warehouses and lakes','Dashboards']},
{slug:'ai-and-automation',title:'AI and Automation',blurb:'Practical AI and process automation.',items:['Intelligent automation','AI assistants','Document processing']},
{slug:'crm-and-erp',title:'CRM and ERP',blurb:'Customer and operations systems that connect.',items:['CRM implementation','ERP implementation','Migration and support']},
{slug:'integration-and-apis',title:'Integration and APIs',blurb:'Systems that talk to each other.',items:['API design','System integration','Event-driven integration']},
{slug:'infrastructure-and-security',title:'Infrastructure and Security',blurb:'Resilient foundations protected by design.',items:['Infrastructure management','Security assessment','Backup and recovery']}]
export type Resource={slug:string;type:string;title:string;excerpt:string;date:string;body:string[]}
// SAMPLE CONTENT: replace with real company content.
const p=(t:string)=>[`${t} This is sample content to be replaced with genuine Maintain System material.`,'Organisations get the most from technology when strategy, delivery and support are planned together rather than handled in separate phases.','Start with a clear business outcome, choose the simplest architecture that meets it, and plan for ongoing maintenance from day one.']
export const resources:Resource[]=[
{slug:'planning-a-cloud-migration',type:'Insight',title:'Planning a cloud migration without disruption',excerpt:'A practical sequence for moving workloads safely.',date:'2026-01-10',body:p('Cloud migrations succeed when they are staged.')},
{slug:'why-maintenance-matters',type:'Blog',title:'Why maintenance is part of the build',excerpt:'Software ages. Plan for it early.',date:'2026-01-24',body:p('Maintenance is cheaper when designed in.')},
{slug:'integration-patterns',type:'Article',title:'Choosing an integration pattern',excerpt:'APIs, events or batch: how to decide.',date:'2026-02-05',body:p('Integration style shapes reliability.')},
{slug:'ai-in-operations',type:'Trend',title:'AI in everyday operations',excerpt:'Where automation pays off first.',date:'2026-02-18',body:p('Start with repetitive, rules-based work.')},
{slug:'sample-erp-case-study',type:'Case study',title:'Sample: modernising a legacy ERP',excerpt:'Illustrative case study layout.',date:'2026-03-02',body:p('This is a sample case study, not a real client engagement.')},
{slug:'sample-data-case-study',type:'Case study',title:'Sample: a single view of reporting',excerpt:'Illustrative case study layout.',date:'2026-03-12',body:p('This is a sample case study, not a real client engagement.')},
{slug:'security-basics-whitepaper',type:'Whitepaper',title:'Security basics for growing businesses',excerpt:'A short checklist-style whitepaper outline.',date:'2026-03-25',body:p('Good security is mostly consistent habits.')},
{slug:'company-news',type:'News',title:'Maintain System launches its new website',excerpt:'Sample news item.',date:'2026-04-01',body:p('Welcome to our new site.')}]
export const readingTime=(r:Resource)=>Math.max(1,Math.ceil(r.body.join(' ').split(/\s+/).length/200))
export const resourceTypes=['Insight','Blog','Article','Trend','Case study','Whitepaper','News']
