import fs from 'node:fs/promises';
const path='D:/Akeem/sales/black-meridian/app/sales-color-direction.css';
await fs.appendFile(path,`
/* Contrast correction for inherited labels on Bau-style dark surfaces. */
.flagship .m-header .m-language-select{color:var(--paper)}
.flagship .f-audience article>span{color:var(--copper)}
.flagship :is(.m-about,.f-about-competencies,.m-contact,.m-work,.m-how,.m-section)>.m-label{color:var(--copper)}
.flagship .m-about .m-lead{color:var(--paper)}
.flagship .f-hero h1 em{font-family:SalesGrotesk,'DM Sans',sans-serif;font-style:normal}
.flagship .f-image-caption :is(span,strong){color:var(--paper)}
`);
