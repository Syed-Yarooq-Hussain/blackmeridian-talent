
export function editorialServices(t, text, picture) {
 const photos=['boxing','creator-recording-new','service-partnership','brand-campaign-new'];
 const icons=['sport','camera','partnership','film'];
 return `<section id="services" class="services-editorial reference-section" aria-labelledby="services-heading"><div class="services-editorial-intro"><div data-reveal><span class="reference-label">${text('serviceEyebrow')}</span><h2 id="services-heading">${text('serviceHeading')}<em>${text('serviceEmphasis')}</em></h2></div><p data-reveal>${text('serviceIntro')}</p></div><div class="service-campaign">${photos.map((photo,i)=>{const n=i+1;return `<article class="service-portrait" data-reveal>${picture(photo,{sizes:'(max-width: 600px) 100vw, (max-width: 1000px) 80vw, 55vw'})}<div class="service-portrait-copy"><div class="service-portrait-number"><span>0${n}</span></div><h3 id="service-title-${n}">${text('s'+n)}</h3><p>${text('serviceSummary'+n)}</p><button class="service-portrait-link" data-service-detail="${n}" aria-haspopup="dialog" aria-label="${text('learnMore')}: ${text('s'+n)}"><span>${text('learnMore')}</span></button></div></article>`}).join('')}</div></section>`;
}
