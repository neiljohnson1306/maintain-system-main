// Central, editable content. Items marked PLACEHOLDER must be confirmed before launch.
export const site = { name:'Maintain System', tagline:'Technology That Moves Your Business Forward.',
 intro:'Empowering businesses with intelligent IT solutions, modern technology and digital transformation strategies.',
 email:'hello@example.com /* PLACEHOLDER */', formspreeId: import.meta.env.VITE_FORMSPREE_ID as string|undefined }
export type Service={slug:string;title:string;summary:string;items:string[]}
// PROPOSED services: confirm before presenting as established capabilities.
export const services:Service[]=[
{slug:'it-consulting',title:'IT Consulting',summary:'Clear technology direction tied to business goals.',items:['IT Strategy','Technology Advisory','Digital Transformation','IT Roadmaps','Business Process Optimisation']},
{slug:'enterprise-solutions',title:'Enterprise Solutions',summary:'Core business platforms that fit how you work.',items:['Enterprise Applications','ERP Solutions','CRM Solutions','Enterprise Asset Management','Field Service Management','Application Modernisation']},
{slug:'data-ai',title:'Data & Artificial Intelligence',summary:'Turn data into decisions and routine work into automation.',items:['Data Strategy','Data Engineering','Business Intelligence','Analytics and Reporting','AI Solutions','Intelligent Automation']},
{slug:'cloud-infrastructure',title:'Cloud & Infrastructure',summary:'Secure, resilient and cost-aware foundations.',items:['Cloud Consulting','Cloud Migration','Infrastructure Management','Cloud Optimisation','Cybersecurity and IT Security']},
{slug:'software-development',title:'Software Development',summary:'Custom software built to be maintained.',items:['Custom Software Development','Web Application Development','API Integration','Application Modernisation','System Integration']},
{slug:'managed-it',title:'Managed IT Services',summary:'Day-to-day operations handled so you can focus.',items:['IT Support','Application Support','System Maintenance','IT Operations','Technology Management']}]
export const industries=['Financial Services','Banking and Insurance','Manufacturing','Healthcare','Retail and E-commerce','Energy and Utilities','Logistics and Transportation','Professional Services','Public Sector']
