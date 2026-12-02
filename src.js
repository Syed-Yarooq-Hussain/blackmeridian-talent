import '@fontsource/manrope/400.css';
import '@fontsource/manrope/500.css';
import '@fontsource/manrope/600.css';
import '@fontsource/cormorant-garamond/400.css';
import '@fontsource/cormorant-garamond/400-italic.css';
import './premium.css';
import {pageComponents} from './ui/components.js';
import {teamSection} from './ui/team.js';
import {premiumCopy} from './ui/copy.js';
import {setupMotion,changeScene,changeServiceImage,animatePanel} from './ui/motion.js';
const langs={de:'Deutsch',en:'English',tr:'Türkçe',pl:'Polski',ro:'Română',sq:'Shqip',es:'Español',fr:'Français',el:'Ελληνικά',uk:'Українська',bg:'Български',it:'Italiano'};
let lang=new URLSearchParams(location.search).get('lang')||localStorage.getItem('bm-language')||'de';if(!langs[lang])lang='de';
let t,category='all',formType='talent',selected='',inquiryService='',inquiryFormat='',activeService=1;
let disposeMotion=()=>{};let renderSequence=0;
const [roster,config]=await Promise.all([fetch('/talents.json').then(r=>r.json()),fetch('/config.json').then(r=>r.json())]);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const txt=k=>esc(t[k]);
const photoSources=await fetch('/assets/premium/sources.json').then(r=>r.ok?r.json():[]).catch(()=>[]);
const button=(key,kind='talent',cls='')=>`<a class="button ${cls}" href="#contact" data-form="${kind}">${txt(key)}</a>`;
async function render(){
 const sequence=++renderSequence;
 const locale=await fetch('/locales/'+lang+'.json').then(r=>r.json());
 if(sequence!==renderSequence)return;
 disposeMotion();
 t={...premiumCopy.en,...locale,...(premiumCopy[lang]||{})};
 document.documentElement.lang=lang;
 document.title='BLACK MERIDIAN — Where Talent Meets Direction';
 document.querySelector('meta[name=description]').content=t.heroIntro;
 const c=pageComponents(t,langs,lang);
 document.querySelector('#app').innerHTML=c.header()+'<main id="main">'+c.hero()+c.sport()+c.creators()+c.services()+c.brands()+c.about()+teamSection()+c.roster()+c.contact()+'</main>'+c.footer();
 renderRoster();renderForm();bind();disposeMotion=setupMotion();activeService=1;
 document.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tab===formType));
}
function renderRoster(){const list=roster.talents.filter(p=>p.published&&(category==='all'||p.category===category));document.querySelector('#roster').innerHTML=list.length?`<div class="profile-grid">${list.map(p=>`<button class="profile" data-profile="${esc(p.id)}">${p.photo?`<img loading="lazy" src="${esc(p.photo)}" alt="${esc(p.name)}">`:''}<h3>${esc(p.name)}</h3><p>${esc(p.discipline)}</p><span>${txt('profile')}</span></button>`).join('')}</div>`:`<div class="empty"><span class="original-monogram empty-symbol" aria-hidden="true"><img src="/assets/black-meridian-original.png" width="1200" height="1200" alt=""></span><h3>${txt('emptyTitle')}</h3><p>${txt('emptyText')}</p>${button('apply','talent','outline')}</div>`;}
function renderForm(){const field=(key,type='text',required=true)=>`<label>${txt(key)}<input name="${key}" type="${type}" ${required?'required':''} maxlength="500" ${key==='name'?'autocomplete="name"':key==='email'?'autocomplete="email"':''}></label>`;document.querySelector('#form').innerHTML=`<form>${inquiryService?`<p class="inquiry-context">${txt('serviceContext')}: ${esc(inquiryService)}</p><input type="hidden" name="service" value="${esc(inquiryService)}">`:''}${inquiryFormat?`<p class="inquiry-context">${esc(inquiryFormat)}</p><input type="hidden" name="format" value="${esc(inquiryFormat)}">`:''}<div class="field-row">${field('name')}${field('email','email')}</div>${formType==='talent'?`${field('phone','tel',false)}${field('discipline')}`:`<label>${txt('type')}<select name="type">${['sponsorship','advertising','appearance'].map(k=>`<option value="${k}">${txt(k)}</option>`).join('')}</select></label><label>${txt('project')}<textarea name="project" rows="3" maxlength="5000" required></textarea></label><div class="field-row">${field('time','text',false)}${field('budget','text',false)}</div>${selected?`<label>${txt('selected')}<input readonly name="selectedTalent" value="${esc(selected)}"></label>`:''}`}<div class="trap" aria-hidden="true"><label>Website<input name="website" tabindex="-1" autocomplete="off"></label></div><label class="consent"><input type="checkbox" required name="consent"><span>${txt('consent')} <button type="button" data-modal="privacy">${txt('privacy')}</button></span></label><button class="button" type="submit">${txt('submit')}</button><p class="form-status" role="status"></p></form>`;document.querySelector('form').onsubmit=async e=>{e.preventDefault();const form=e.currentTarget,status=form.querySelector('.form-status'),data=Object.fromEntries(new FormData(form));if(data.website)return; if(!config.formEndpoint){status.textContent=t.unconfigured;return;}const btn=form.querySelector('[type=submit]');btn.disabled=true;status.textContent=t.sending;try{const res=await fetch(config.formEndpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...data,formType,language:lang})});if(!res.ok)throw Error();status.textContent=t.success;form.reset();}catch{status.textContent=t.error;}finally{btn.disabled=false;}};}
function showDialog(html){document.querySelector('#dialog-content').innerHTML=html;if(html.includes('data-photo-credits')){document.querySelector('#dialog-content').insertAdjacentHTML('beforeend',photoSources.map(p=>`<p><a href="${esc(p.url)}" target="_blank" rel="noopener">${esc(p.author)} — ${esc(p.name)}</a> · <a href="${esc(p.license)}" target="_blank" rel="noopener">License</a></p>`).join(''));}document.querySelector('#dialog').showModal();}
function bind(){document.querySelector('#language').onchange=async e=>{lang=e.target.value;localStorage.setItem('bm-language',lang);const url=new URL(location.href);url.searchParams.set('lang',lang);history.replaceState({},'',url);await render();};document.querySelector('.menu').onclick=e=>{const open=e.currentTarget.getAttribute('aria-expanded')!=='true';e.currentTarget.setAttribute('aria-expanded',open);document.querySelector('nav').classList.toggle('open',open);};document.querySelector('#app').onclick=e=>{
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
 const a=e.target.closest('[data-form]');if(a){formType=a.dataset.form;inquiryService=a.dataset.service?t['s'+a.dataset.service]:'';inquiryFormat=a.dataset.format?t['format'+a.dataset.format]:'';if(!a.id?.includes('request-profile'))selected='';document.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tab===formType));renderForm();}const tab=e.target.closest('[data-tab]');if(tab){formType=tab.dataset.tab;inquiryService='';inquiryFormat='';selected='';document.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',b===tab));renderForm();}const f=e.target.closest('[data-filter]');if(f){category=f.dataset.filter;document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',b===f));renderRoster();}const m=e.target.closest('[data-modal]');if(m){const k=m.dataset.modal;showDialog(`<h2>${txt(k)}</h2><p>${txt(k==='legal'?'legalPending':k+'Text')}</p>${k==='credits'?'<div data-photo-credits></div>':''}`);}const p=e.target.closest('[data-profile]');if(p){const talent=roster.talents.find(x=>x.id===p.dataset.profile);if(!talent)return;selected=talent.name;showDialog(`<span class="eyebrow">${esc(talent.discipline)}</span><h2>${esc(talent.name)}</h2><h3>${txt('bio')}</h3><p>${esc(talent.bio)}</p><h3>${txt(talent.category==='sport'?'career':'channels')}</h3><p>${esc(talent.details)}</p><a href="#contact" class="button" data-form="business" id="request-profile">${txt('requestTalent')}</a>`);document.querySelector('#request-profile').onclick=()=>document.querySelector('dialog').close();}if(e.target.closest('.dialog-close'))document.querySelector('dialog').close();if(e.target.closest('nav a')||e.target.closest('.header-contact')){document.querySelector('nav').classList.remove('open');document.querySelector('.menu').setAttribute('aria-expanded','false');}};document.querySelector('.site-header').onkeydown=e=>{if(e.key==='Escape'){document.querySelector('nav').classList.remove('open');const menu=document.querySelector('.menu');menu.setAttribute('aria-expanded','false');menu.focus();}};const serviceIndex=document.querySelector('.service-index');if(serviceIndex)serviceIndex.onkeydown=e=>{const buttons=[...document.querySelectorAll('.service-trigger')];const i=buttons.indexOf(document.activeElement);if(i<0)return;let next;if(e.key==='ArrowDown')next=(i+1)%4;if(e.key==='ArrowUp')next=(i+3)%4;if(e.key==='Home')next=0;if(e.key==='End')next=3;if(next!==undefined){e.preventDefault();buttons[next].focus();buttons[next].click();}};document.querySelector('dialog').onclick=e=>{if(e.target===e.currentTarget)e.currentTarget.close();};}
await render();
