import fs from 'node:fs/promises';
const photos=[['creator-vlog',13929780],['creator-product',8371120],['creator-podcast',14540964],['athlete-sprint',37927156],['creator-studio',6964860]];
for (const [name,id] of photos){const r=await fetch(`https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1800&q=85`);if(!r.ok)throw Error(`${id}: ${r.status}`);await fs.writeFile(`public/assets/premium/${name}.jpg`,Buffer.from(await r.arrayBuffer()));console.log(name);}
