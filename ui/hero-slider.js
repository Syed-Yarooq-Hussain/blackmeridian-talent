export const slides = [
 ['hero-collage','SPORT','Athletes at the starting line','50% 42%'],
 ['cover-football','FOOTBALL','Football players training on the pitch','50% 50%'],
 ['cover-basketball','BASKETBALL','Basketball player preparing on court','50% 45%'],
 ['cover-tennis','TENNIS','Tennis player returning a ball','50% 45%'],
 ['cover-swimming','SWIMMING','Competitive swimmers racing in lanes','50% 50%'],
 ['cover-cycling','CYCLING','Road cyclist competing in a race','50% 75%'],
 ['cover-portrait','TALENT','Tennis player preparing on court','50% 40%'],
 ['cover-training','TRAINING','Football players practising together','50% 50%'],
];

export function heroSlider(picture,cta,text,lang) {
 const de=lang==='de';
 return `<section class="hero hero-collage hero-slider" aria-roledescription="carousel" aria-label="Black Meridian — Sport & Culture">
 <div class="hero-visual">${slides.map(([name,category,alt,position],i)=>`<div class="hero-scene ${i===0?'is-active':''}" data-slide="${i}" aria-hidden="${i!==0}" style="--photo-position:${position}">${picture(name,{alt,eager:i===0,sizes:'100vw'})}</div>`).join('')}<div class="hero-scrim"></div></div>
 <div class="hero-topline"><span>BLACK MERIDIAN TALENT MANAGEMENT</span><span>SPORT & CULTURE</span></div>
 <div class="hero-content"><h1 aria-label="Where Talent Meets Direction"><span class="type-mask"><span>Where Talent</span></span><span class="type-mask"><span>Meets <em>Direction</em></span></span></h1><div class="hero-bottom"><p>${text('heroIntro')}</p><div class="actions">${cta('apply')}${cta('campaign','business','outline')}</div></div></div>
 <div class="hero-controls"><div class="slider-story"><span data-slide-category>SPORT</span><span data-slide-count>01 / ${slides.length}</span></div><div class="slider-dots" role="group" aria-label="${de?'Bild auswählen':'Choose image'}">${slides.map(([,category],i)=>`<button data-slide-to="${i}" aria-label="${de?'Bild':'Image'} ${i+1}: ${category}" aria-pressed="${i===0}"><span></span></button>`).join('')}</div><button class="slider-pause" data-slider-pause data-play-label="${de?'Abspielen':'Play'}" data-pause-label="Pause">Pause</button></div></section>`;
}

export function setupHeroSlider() {
 const root=document.querySelector('.hero-slider');if(!root)return ()=>{};
 const scenes=[...root.querySelectorAll('[data-slide]')],dots=[...root.querySelectorAll('[data-slide-to]')];
 const pause=root.querySelector('[data-slider-pause]'),motion=matchMedia('(prefers-reduced-motion: reduce)');
 const events=new AbortController();let index=0,paused=motion.matches,timer,visible=true,disposed=false;
 const prepared=new Map();
 function prepare(i){if(!prepared.has(i)){const img=scenes[i].querySelector('img');img.loading='eager';prepared.set(i,img.decode().then(()=>true).catch(()=>false));}return prepared.get(i);}
 function schedule(){clearInterval(timer);pause.textContent=paused?pause.dataset.playLabel:pause.dataset.pauseLabel;root.dataset.paused=String(paused);if(!paused&&visible&&!document.hidden)timer=setInterval(()=>show((index+1)%scenes.length),3000);}
 async function show(next){if(!await prepare(next)||disposed)return;index=next;scenes.forEach((s,i)=>{s.classList.toggle('is-active',i===index);s.setAttribute('aria-hidden',String(i!==index));});dots.forEach((d,i)=>d.setAttribute('aria-pressed',String(i===index)));root.querySelector('[data-slide-category]').textContent=slides[index][1];root.querySelector('[data-slide-count]').textContent=`${String(index+1).padStart(2,'0')} / ${scenes.length}`;prepare((index+1)%scenes.length);}
 root.addEventListener('click',e=>{const dot=e.target.closest('[data-slide-to]');if(dot){show(Number(dot.dataset.slideTo));schedule();}if(e.target.closest('[data-slider-pause]')){paused=!paused;schedule();}},{signal:events.signal});
 root.querySelector('.slider-dots').addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();const next=e.key==='Home'?0:e.key==='End'?scenes.length-1:(index+(e.key==='ArrowRight'?1:-1)+scenes.length)%scenes.length;show(next);dots[next].focus();schedule();},{signal:events.signal});
 document.addEventListener('visibilitychange',schedule,{signal:events.signal});
 motion.addEventListener('change',()=>{paused=motion.matches;schedule();},{signal:events.signal});
 const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule();});observer.observe(root);
 prepare(0);prepare(1);schedule();
 return ()=>{disposed=true;clearInterval(timer);events.abort();observer.disconnect();};
}
