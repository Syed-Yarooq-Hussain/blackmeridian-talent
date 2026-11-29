import fs from 'node:fs';
let s=fs.readFileSync('src.js','utf8');
const a=s.indexOf("import './style.css';"),b=s.indexOf('const langs=');
s=s.slice(0,a)+"import './premium.css';\nimport {pageComponents} from './ui/components.js';\nimport {premiumCopy} from './ui/copy.js';\nimport {setupMotion,changeScene,changeServiceImage,animatePanel} from './ui/motion.js';\n"+s.slice(b);
s=s.replace("let t,category='all',formType='talent',selected='';","let t,category='all',formType='talent',selected='',inquiryService='',inquiryFormat='',activeService=1;\nlet disposeMotion=()=>{};let renderSequence=0;");
s=s.replace(/const editorialImage=.*?;\r?\n/,'');
s=s.replace("const photoSources=await fetch('/image-sources.json').then(r=>r.json());","const photoSources=await fetch('/assets/premium/sources.json').then(r=>r.ok?r.json():[]).catch(()=>[]);");
const start=s.indexOf('async function render()'),end=s.indexOf('function renderRoster()');
s=s.slice(0,start)+`async function render(){
 const sequence=++renderSequence;
 const locale=await fetch('/locales/'+lang+'.json').then(r=>r.json());
 if(sequence!==renderSequence)return;
 disposeMotion();
 t={...premiumCopy.en,...locale,...(premiumCopy[lang]||{})};
 document.documentElement.lang=lang;
 document.title='BLACK MERIDIAN — Where Talent Meets Direction';
 document.querySelector('meta[name=description]').content=t.heroIntro;
 const c=pageComponents(t,langs,lang);
 document.querySelector('#app').innerHTML=c.header()+'<main id="main">'+c.hero()+c.sport()+c.creators()+c.services()+c.brands()+c.about()+c.roster()+c.contact()+'</main>'+c.footer();
 renderRoster();renderForm();bind();disposeMotion=setupMotion();activeService=1;
 document.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tab===formType));
}
`+s.slice(end);
s=s.replace("<form><div class=\"field-row\">","<form>${inquiryService?`<p class=\"inquiry-context\">${txt('serviceContext')}: ${esc(inquiryService)}</p><input type=\"hidden\" name=\"service\" value=\"${esc(inquiryService)}\">`:''}${inquiryFormat?`<p class=\"inquiry-context\">${esc(inquiryFormat)}</p><input type=\"hidden\" name=\"format\" value=\"${esc(inquiryFormat)}\">`:''}<div class=\"field-row\">");
s=s.replace("if(html.includes('https://unsplash.com/license'))", "if(html.includes('data-photo-credits'))");
s=s.replace("${esc(p.author)} — ${esc(p.name)}</a></p>","${esc(p.author)} — ${esc(p.name)}</a> · <a href=\"${esc(p.license)}\" target=\"_blank\" rel=\"noopener\">License</a></p>");
s=s.replace("const a=e.target.closest('[data-form]');if(a){formType=a.dataset.form;", "const a=e.target.closest('[data-form]');if(a){formType=a.dataset.form;inquiryService=a.dataset.service?t['s'+a.dataset.service]:'';inquiryFormat=a.dataset.format?t['format'+a.dataset.format]:'';if(!a.id?.includes('request-profile'))selected='';");
s=s.replace("if(tab){formType=tab.dataset.tab;", "if(tab){formType=tab.dataset.tab;inquiryService='';inquiryFormat='';selected='';");
s=s.replace("'<p><a href=\"https://unsplash.com/license\">Unsplash License</a></p>'", "'<div data-photo-credits></div>'");
// Profile selection remains data driven. Ignore unknown IDs safely.
s=s.replace("selected=talent.name;showDialog", "if(!talent)return;selected=talent.name;showDialog");
// Add scene and accessible service-index interactions to the existing event delegation.
s=s.replace("document.querySelector('#app').onclick=e=>{",`document.querySelector('#app').onclick=e=>{
 const scene=e.target.closest('[data-scene-select]');if(scene){
  const value=scene.dataset.sceneSelect;
  document.querySelectorAll('[data-scene-select]').forEach(b=>b.setAttribute('aria-pressed',b===scene));
  document.querySelector('#scene-caption').textContent=t[value==='sport'?'heroSport':'heroCreator'];changeScene(value);
 }
 const service=e.target.closest('[data-service-select]');if(service){
  const n=Number(service.dataset.serviceSelect);if(n!==activeService){
   document.querySelectorAll('.service-trigger').forEach(b=>{const open=b===service;b.setAttribute('aria-expanded',open);b.querySelector('.service-symbol').textContent=open?'−':'+';b.closest('.service-item').classList.toggle('is-active',open);animatePanel(document.getElementById(b.getAttribute('aria-controls')),open);});
   activeService=n;changeServiceImage(n);
  }
 }
 `);
const motion=s.indexOf('function initMotion()');s=s.slice(0,motion)+'await render();\n';
// Mobile navigation returns focus on Escape and closes when a destination is chosen.
s=s.replace("if(e.target.closest('nav a'))", "if(e.target.closest('nav a')||e.target.closest('.header-contact'))");
s=s.replace("document.querySelector('dialog').onclick=e=>", "document.querySelector('.site-header').onkeydown=e=>{if(e.key==='Escape'){document.querySelector('nav').classList.remove('open');const menu=document.querySelector('.menu');menu.setAttribute('aria-expanded','false');menu.focus();}};document.querySelector('.service-index').onkeydown=e=>{const buttons=[...document.querySelectorAll('.service-trigger')];const i=buttons.indexOf(document.activeElement);if(i<0)return;let next;if(e.key==='ArrowDown')next=(i+1)%4;if(e.key==='ArrowUp')next=(i+3)%4;if(e.key==='Home')next=0;if(e.key==='End')next=3;if(next!==undefined){e.preventDefault();buttons[next].focus();buttons[next].click();}};document.querySelector('dialog').onclick=e=>");
fs.writeFileSync('src.js',s);
