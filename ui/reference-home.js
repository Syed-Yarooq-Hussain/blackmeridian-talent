
export function referenceSections(t, text, picture, cta) {
  return {
    about: () => `<section id="about" class="reference-about reference-section" aria-labelledby="about-title">
      <div class="about-editorial">
        <div class="about-editorial-heading" data-reveal><span class="reference-label">${text('about')}</span><h2 id="about-title">${text('aboutHeading')}<em>${text('aboutEmphasis')}</em></h2></div>
        <p class="about-editorial-intro" data-reveal>${text('aboutIntro')}</p>
        <div class="about-competencies">${['person','layers','spark'].map((icon,i)=>`<article data-reveal><h3>${text('responsibility'+(i+1))}</h3><p>${text('responsibility'+(i+1)+'Text')}</p></article>`).join('')}</div>
      </div>
    </section>`,
    creators: () => `<section id="creators" class="reference-creators reference-section" aria-labelledby="creators-title">
      <div class="creator-editorial-copy" data-reveal><span class="reference-label">${text('s2')}</span><h2 id="creators-title">${text('creatorHeading')}<em>${text('creatorEmphasis')}</em></h2><p>${text('creatorBody')}</p>${cta('creatorCTA','talent','reference-cta','data-service="2"')}</div>
      <div class="creator-photo-story"><figure class="creator-story-main" data-mask>${picture('creator-planning-new',{alt:'Content planning with a laptop, smartphone, camera and editorial calendar',sizes:'(max-width: 700px) 100vw, 65vw'})}</figure><div class="creator-story-details"><figure data-mask>${picture('cover-podcast',{alt:'Podcast recording studio',sizes:'(max-width: 700px) 35vw, 22vw'})}</figure><figure data-mask>${picture('creative-work',{alt:'Creator reviewing photographic work',sizes:'(max-width: 700px) 35vw, 22vw'})}</figure></div></div>
    </section>`,
    sport: () => `<section id="sport" class="reference-sport reference-section" aria-labelledby="sport-title">
      <div class="sport-editorial-copy" data-reveal><span class="reference-label">${text('s1')}</span><h2 id="sport-title">${text('sportHeading')}<em>${text('sportEmphasis')}</em></h2><p class="sport-lead">${text('sportLead')}</p><p>${text('sportBody')}</p>${cta('sportCTA','talent','reference-cta','data-service="1"')}</div>
      <figure class="sport-wide-image" data-mask>${picture('sport-triptych',{alt:t.sportsMontageAlt,sizes:'(max-width: 800px) 100vw, 65vw'})}<figcaption>${text('sportPill1')} <span aria-hidden="true">/</span> ${text('sportPill2')}</figcaption></figure>
    </section>`,
    brands: () => `<section id="brands" class="reference-brands reference-section" aria-labelledby="brands-title"><div class="brand-feature"><figure class="brand-studio" data-mask>${picture('brand-planning',{alt:'Talent selection and campaign planning with contact sheets, a calendar and a laptop',sizes:'(max-width: 700px) 100vw, 52vw'})}</figure><div class="brand-editorial-copy" data-reveal><span class="reference-label">${text('brands')}</span><h2 id="brands-title">${text('brandHeading')}<em>${text('brandEmphasis')}</em></h2><p>${text('brandIntro')}</p>${cta('campaign','business','reference-cta')}</div></div>
      <details class="partnership-formats"><summary>${text('formatsLabel')}</summary><p>${text('formatsNote')}</p><div class="partnership-list">${[1,2,3,4].map(n=>`<article><h3>${text('format'+n)}</h3><p>${text('format'+n+'Text')}</p><a href="#contact" data-form="business" data-format="${n}">${text('campaign')} </a></article>`).join('')}</div></details>
    </section>`,
  };
}
