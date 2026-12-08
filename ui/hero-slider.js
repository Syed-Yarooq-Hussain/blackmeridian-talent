const state={time:0,finished:false};
export function heroVideo(picture,cta,text,lang){
 const de=lang==='de';
 return `<section class="hero hero-collage hero-video" aria-label="Black Meridian — Sport & Culture">
 <div class="hero-visual"><div class="hero-scene is-active"><video muted playsinline preload="auto" aria-label="Talent agency brand campaign"><source src="/assets/video/talent-brand-campaign.mp4" type="video/mp4"></video></div><div class="hero-scrim"></div></div>
 <div class="hero-topline"><span>BLACK MERIDIAN TALENT MANAGEMENT</span><span>SPORT & CULTURE</span></div>
 <div class="hero-content"><h1 aria-label="Where Talent Meets Direction"><span class="type-mask"><span>Where Talent</span></span><span class="type-mask"><span>Meets <em>Direction</em></span></span></h1><div class="hero-bottom"><p>${text('heroIntro')}</p><div class="actions">${cta('apply')}${cta('campaign','business','outline')}</div></div></div>
 <div class="hero-controls"><button class="slider-pause" data-video-toggle data-play="${de?'Abspielen':'Play'}" data-pause="Pause" data-ended="${de?'Video beendet':'Video ended'}">Pause</button></div></section>`;
}
export function setupHeroVideo(){
 const root=document.querySelector('.hero-video');if(!root)return ()=>{};
 const video=root.querySelector('video'),button=root.querySelector('[data-video-toggle]'),events=new AbortController(),motion=matchMedia('(prefers-reduced-motion: reduce)');
 let paused=motion.matches,visible=true,disposed=false;
 function update(){
  button.disabled=state.finished;button.textContent=state.finished?button.dataset.ended:paused?button.dataset.play:button.dataset.pause;
  if(paused||state.finished||document.hidden||!visible){video.pause();return;}
  if(video.paused){video.muted=true;video.play().catch(()=>{if(!disposed&&!document.hidden&&visible&&!state.finished){paused=true;button.textContent=button.dataset.play;}});}
 }
 video.addEventListener('loadedmetadata',()=>{if(state.time)video.currentTime=Math.min(state.time,video.duration);update();},{signal:events.signal});
 video.addEventListener('timeupdate',()=>{state.time=video.currentTime;},{signal:events.signal});
 video.addEventListener('ended',()=>{state.finished=true;state.time=video.duration;update();},{signal:events.signal});
 button.addEventListener('click',()=>{if(!state.finished){paused=!paused;update();}},{signal:events.signal});
 document.addEventListener('visibilitychange',update,{signal:events.signal});
 motion.addEventListener('change',()=>{paused=motion.matches;update();},{signal:events.signal});
 const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;update();});observer.observe(root);
 update();
 return ()=>{disposed=true;if(video.readyState>0)state.time=video.currentTime;video.pause();events.abort();observer.disconnect();};
}
