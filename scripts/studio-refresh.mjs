import fs from 'node:fs';
let s=fs.readFileSync('src.js','utf8');
s=s.replace("import './direction.css';","import './direction.css';\nimport './studio.css';");
s=s.replace('<section class="hero direction-hero">','<section class="hero direction-hero"><img class="hero-campaign" src="/assets/creator-campaign.png" alt="" fetchpriority="high"><div class="hero-shade"></div>');
s=s.replace('<h1>Where Talent<br>meets <em>direction.</em></h1>','<h1>Where Talent<br>meets<br><em>direction.</em></h1>');
s=s.replace('<span>Independent minds. Shared ambition.</span>','<span>SPORT. CULTURE. CHARACTER.</span><span class="hero-index">BLACK MERIDIAN</span>');
s=s.replace('<section id="about" class="about section">','<div class="discipline-band" aria-hidden="true"><span>TALENT</span><i>✳</i><span>AMBITION</span><i>✳</i><span>DIRECTION</span><i>✳</i><span>BLACK MERIDIAN</span></div><section id="about" class="about section"><figure class="about-detail-photo"><img src="/assets/athletics.jpg" alt="" loading="lazy"><figcaption>THE WORK BEHIND THE MOMENT.</figcaption></figure>');
s=s.replace('<figure class="campaign-photo athlete-photo"><img src="/assets/direction-editorial.png" alt="${txt(\'sportAlt\')}" loading="lazy"></figure>','<div class="sport-composition"><figure class="sport-main"><img src="/assets/football.jpg" alt="" loading="lazy"><figcaption>ON THE FIELD.</figcaption></figure><figure class="sport-inset"><img src="/assets/boxing.jpg" alt="" loading="lazy"><figcaption>BEYOND THE LIMIT.</figcaption></figure><span class="composition-word" aria-hidden="true">SPORT</span></div>');
s=s.replace('<div class="creator-heading"><span','<div class="creator-heading"><span');
s=s.replace('<div class="service-list">${[1,2,3,4]', '<div class="service-stage"><figure class="campaign-photo service-photo"><img src="/assets/direction-editorial.png" alt="${txt(\'sportAlt\')}" loading="lazy"><figcaption>FOCUS ON YOUR NEXT MOVE.</figcaption></figure><div class="service-list">${[1,2,3,4]');
s=s.replace("join('')}</div></section>\n<section id=\"talents\"", "join('')}</div></div></section>\n<section id=\"talents\"");
s=s.replace('renderRoster();renderForm();bind();}', 'renderRoster();renderForm();bind();initMotion();}');
s=s.replace('await render();\n',`function initMotion(){
 document.querySelectorAll('.section').forEach(el=>el.classList.add('reveal'));
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in-view');observer.unobserve(e.target)}}),{threshold:.08});
 document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
}
await render();\n`);
s=s.replace("<p>${txt(k==='legal'?'legalPending':k+'Text')}</p>","<p>${txt(k==='legal'?'legalPending':k+'Text')}</p>${k==='credits'?'<p><a href=\"https://unsplash.com/license\">Unsplash License</a></p>':''}");
fs.writeFileSync('src.js',s);
for(const file of fs.readdirSync('public/locales')){const p='public/locales/'+file,t=JSON.parse(fs.readFileSync(p,'utf8'));t.imageNote=file==='de.json'?'Editoriale Bildwelt: Stockfotografie und KI-generierte Motive. Keine Darstellung eines bestätigten Talent-Portfolios.':'Editorial imagery: stock photography and AI-generated visuals, not a represented talent portfolio.';t.creditsText=file==='de.json'?'Sportfotografie: Manuel Navarro, Diego Corona und Jorge Alberto Vega Barrera (Unsplash). Creator-Motive und Sprinterin: KI-generiert mit OpenAI. Die Bildwelt dient der Illustration; sie zeigt kein bestätigtes Agentur-Portfolio.':'Sports photography: Manuel Navarro, Diego Corona and Jorge Alberto Vega Barrera (Unsplash). Creator imagery and female sprinter: generated with OpenAI. Images are illustrative, not a confirmed agency roster.';fs.writeFileSync(p,JSON.stringify(t,null,2)+'\n');}
