export const lineIcon = (kind) => {
  const paths = {
    person: '<circle cx="12" cy="7" r="3"/><path d="M4 21v-3a8 8 0 0 1 16 0v3"/>',
    layers: '<path d="m2 8 10-5 10 5-10 5zM2 12l10 5 10-5M2 16l10 5 10-5"/>',
    spark: '<path d="m13 2-9 12h7l-1 8 10-13h-7z"/>',
    sport: '<circle cx="15" cy="4" r="2"/><path d="m8 9 4-2 4 4 4 1M12 7l-2 7 5 3 2 5M10 14l-4 5H2M7 5l-3 5"/>',
    camera: '<rect x="3" y="4" width="18" height="16" rx="4"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r=".5"/>',
    partnership: '<path d="m2 10 5-5 5 2 5-2 5 5-4 8-6 3-6-3zM7 5l-1 8 5 4 4-4-3-3-3 2M18 18l-3-5"/>',
    film: '<path d="M3 9h18v12H3zM3 9l-1-5 18-3 1 5zM7 3l3 4m4-5 3 4M8 13h8M8 17h5"/>',
  };
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[kind] || paths.spark}</svg>`;
};

export function referenceSections(t, text, picture, cta) {
  return {
    about: () => `<section id="about" class="reference-about reference-section" aria-labelledby="about-title">
      <figure class="about-architecture" data-mask>${picture('architecture', {alt:t.architectureAlt, sizes:'(max-width: 700px) 100vw, 30vw'})}</figure>
      <div class="about-editorial">
        <div class="about-editorial-heading" data-reveal><span class="reference-label">${text('about')}</span><h2 id="about-title">${text('aboutHeading')}<em>${text('aboutEmphasis')}</em></h2></div>
        <p class="about-editorial-intro" data-reveal>${text('aboutIntro')}</p>
        <div class="about-competencies">${['person','layers','spark'].map((icon,i)=>`<article data-reveal>${lineIcon(icon)}<h3>${text('responsibility'+(i+1))}</h3><p>${text('responsibility'+(i+1)+'Text')}</p></article>`).join('')}</div>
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
    brands: () => `<section id="brands" class="reference-brands reference-section" aria-labelledby="brands-title"><div class="brand-feature"><figure class="brand-studio" data-mask>${picture('brand-campaign',{alt:'Photographer and model collaborating on a fashion campaign',sizes:'(max-width: 700px) 100vw, 52vw'})}</figure><div class="brand-editorial-copy" data-reveal><span class="reference-label">${text('brands')}</span><h2 id="brands-title">${text('brandHeading')}<em>${text('brandEmphasis')}</em></h2><p>${text('brandIntro')}</p>${cta('campaign','business','reference-cta')}</div></div>
      <details class="partnership-formats"><summary>${text('formatsLabel')}<span aria-hidden="true">+</span></summary><p>${text('formatsNote')}</p><div class="partnership-list">${[1,2,3,4].map(n=>`<article><h3>${text('format'+n)}</h3><p>${text('format'+n+'Text')}</p><a href="#contact" data-form="business" data-format="${n}">${text('campaign')} <span aria-hidden="true">↗</span></a></article>`).join('')}</div></details>
    </section>`,
  };
}
