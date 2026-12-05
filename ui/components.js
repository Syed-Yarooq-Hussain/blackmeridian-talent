import {heroSlider} from './hero-slider.js';
import {editorialServices} from './services.js';
import {referenceSections} from './reference-home.js';
export const escapeHTML=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const MEDIA={creator:'creator-recording'};
export function picture(name,{alt='',className='',eager=false,sizes='(max-width: 800px) 100vw, 50vw'}={}){
 return `<picture class="${className}"><source type="image/webp" srcset="/assets/premium/${name}-640.webp 640w, /assets/premium/${name}-1280.webp 1280w, /assets/premium/${name}-1920.webp 1920w" sizes="${sizes}"><img src="/assets/premium/${name}-1280.webp" width="1280" height="853" alt="${escapeHTML(alt)}" loading="${eager?'eager':'lazy'}" ${eager?'fetchpriority="high"':''} decoding="async"></picture>`;
}
export const logo=()=>`<span class="brand-logo"><img src="/assets/black-meridian-original.png" width="1200" height="1200" alt="Black Meridian Talent Management"></span>`;
export function pageComponents(t,langs,lang){
 const text=k=>escapeHTML(t[k]);
 const cta=(key,kind='talent',cls='',extra='')=>`<a class="button ${cls}" href="#contact" data-form="${kind}" ${extra}>${text(key)}<span class="button-line" aria-hidden="true"></span></a>`;
 const heading=(label,title,emphasis)=>`<div class="section-heading"><span class="eyebrow" data-reveal>${text(label)}</span><h2 data-reveal>${text(title)} <em>${text(emphasis)}</em></h2></div>`;
 const editorial=referenceSections(t,text,picture,cta);
 return {
 header:()=>`<a class="skip" href="#main">${text('skip')}</a><header class="site-header"><a class="logo" href="#main" aria-label="Black Meridian">${logo()}</a><nav id="nav" aria-label="${text('menu')}">${[['sport','sportNav'],['creators','creatorNav'],['services','services'],['about','about']].map(([id,key])=>`<a href="#${id}"><span>${text(key)}</span></a>`).join('')}</nav><div class="header-tools"><label class="language-control"><span class="sr-only">${text('language')}</span><select id="language">${Object.entries(langs).map(([key,value])=>`<option value="${key}" ${lang===key?'selected':''}>${value}</option>`).join('')}</select></label><a class="header-contact" href="#contact">${text('contact')}</a><button class="menu" aria-expanded="false" aria-controls="nav"><span>${text('menu')}</span><i aria-hidden="true"></i></button></div></header>`,
 hero:()=>heroSlider(picture,cta,text,lang),
 sport:editorial.sport,
 creators:editorial.creators,
 services:()=>editorialServices(t,text,picture),
 brands:editorial.brands,
 about:editorial.about,
 roster:()=>`<section id="talents" class="roster-section section" hidden><span class="eyebrow">${text('talents')}</span><h2>${text('talentTitle')}</h2><p>${text('talentText')}</p><div class="filters" role="group" aria-label="${text('talents')}">${['all','sport','creators'].map(k=>`<button data-filter="${k}" aria-pressed="${k==='all'}">${text(k)}</button>`).join('')}</div><div id="roster"></div></section>`,
 contact:()=>`<section id="contact" class="contact-section section"><div class="contact-heading">${heading('contact','contactHeading','contactEmphasis')}<p data-reveal>${text('contactIntro')}</p><div class="direct-contact"><a href="https://wa.me/491722187353" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp +49 172 2187353"><span>WhatsApp</span>+49 172 2187353 <span aria-hidden="true">↗</span></a><a href="mailto:imfo@bm-talents.com">imfo@bm-talents.com <span aria-hidden="true">↗</span></a></div><span class="contact-sign">Where Talent Meets Direction</span></div><div class="contact-form"><div class="form-tabs" role="group" aria-label="${text('type')}">${['talent','business'].map(k=>`<button data-tab="${k}" aria-pressed="${k==='talent'}">${text(k+'Form')}</button>`).join('')}</div><div id="form"></div></div></section>`,
 footer:()=>`<footer><div class="footer-top"><a class="logo" href="#main" aria-label="Black Meridian">${logo()}</a><p>Where Talent<br><em>Meets Direction</em></p><a class="footer-contact" href="#contact">${text('contact')}</a></div><div class="direct-contact"><a href="https://wa.me/491722187353" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp +49 172 2187353"><span>WhatsApp</span>+49 172 2187353 <span aria-hidden="true">↗</span></a><a href="mailto:imfo@bm-talents.com">imfo@bm-talents.com <span aria-hidden="true">↗</span></a></div><div class="footer-bottom"><span>© ${new Date().getFullYear()} Black Meridian Talent Management</span><div>${['legal','privacy','credits'].map(k=>`<button data-modal="${k}">${text(k)}</button>`).join('')}</div></div></footer><dialog id="dialog"><button class="dialog-close">${text('close')} <span aria-hidden="true">×</span></button><div id="dialog-content"></div></dialog>`
 };
}
