import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
export function setupMotion(){
 const mm=gsap.matchMedia();
 mm.add('(prefers-reduced-motion: no-preference)',()=>{
  gsap.from('.type-mask > span',{yPercent:110,opacity:0,duration:1.05,stagger:.13,ease:'power3.out',clearProps:'all'});
  gsap.from('.hero-topline,.hero-bottom,.hero-controls',{opacity:0,y:15,duration:.8,stagger:.08,delay:.35,clearProps:'all'});
  gsap.utils.toArray('[data-reveal]').forEach(el=>gsap.from(el,{opacity:0,y:28,duration:.8,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 92%',once:true},clearProps:'all'}));
  gsap.utils.toArray('[data-mask]').forEach(el=>gsap.from(el,{clipPath:'inset(12% 0 12% 0)',duration:1.15,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 92%',once:true},clearProps:'clipPath'}));
 });
 mm.add('(min-width: 1000px) and (prefers-reduced-motion: no-preference)',()=>{
  gsap.to('.hero-scene picture',{yPercent:8,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:.7}});
  gsap.fromTo('.sport-wide-image img',{yPercent:-3,scale:1.08},{yPercent:3,ease:'none',scrollTrigger:{trigger:'.sport-wide-image',start:'top bottom',end:'bottom top',scrub:.8}});
 });
 const controller=new AbortController();
 document.querySelectorAll('img').forEach(img=>img.addEventListener('load',()=>ScrollTrigger.refresh(),{once:true,signal:controller.signal}));
 document.fonts.ready.then(()=>{if(!controller.signal.aborted)ScrollTrigger.refresh()});
 return ()=>{controller.abort();mm.revert();gsap.killTweensOf('.hero-scene')};
}
export function changeScene(value){
 const all=[...document.querySelectorAll('.hero-scene')];
 all.forEach(el=>{const active=el.dataset.scene===value;el.setAttribute('aria-hidden',!active);el.classList.toggle('is-active',active);gsap.to(el,{opacity:active?1:0,duration:reduced()?0:.85,ease:'power2.inOut',overwrite:true})});
}
