import fs from 'node:fs/promises';
const root='D:/Akeem/sales/black-meridian';
const api=root+'/lib/public-api.ts';let s=await fs.readFile(api,'utf8');
s=s.replace("const base = (process.env.NEXT_PUBLIC_API_BASE_URL || '').replace(/\\/+$/, '');","const base = (process.env.NEXT_PUBLIC_API_BASE_URL || '').replace(/\\/+$/, '');\nconst jobsBase = (process.env.NEXT_PUBLIC_JOBS_API_BASE_URL || base).replace(/\\/+$/, '');");
s=s.replace("if(!apiConfigured())throw new PublicApiError('configuration');","const requestBase = (!init.method || init.method==='GET') && path.startsWith('/jobs') ? jobsBase : base;\n if(!requestBase)throw new PublicApiError('configuration');");
s=s.replace('`${base}/public/websites/', '`${requestBase}/public/websites/');await fs.writeFile(api,s);
const env=root+'/.env.development.local';let e=await fs.readFile(env,'utf8').catch(()=> '');e=e.replace(/^NEXT_PUBLIC_JOBS_API_BASE_URL=.*\r?\n?/gm,'');await fs.writeFile(env,e+'\nNEXT_PUBLIC_JOBS_API_BASE_URL=https://api.akeem-group.com/api\n');
const careers=root+'/components/Careers.tsx';s=await fs.readFile(careers,'utf8');s=s.replace('<nav className="jobs-pagination"','{data.total>0&&<nav className="jobs-pagination"').replace('</nav></>}','</nav>}</>}');await fs.writeFile(careers,s);
console.log('Public jobs endpoint configured independently; empty-list pagination hidden.');
