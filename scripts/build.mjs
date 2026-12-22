import {mkdir, copyFile, rm, readFile, writeFile} from 'node:fs/promises';
const publicFiles = ['compass.html','compass.css','compass.mjs','compass-core.mjs','puddle.mjs','captain.mjs','ship.mjs','voyage.mjs','voyage-core.mjs','pilot.mjs','junior.html','junior.css','junior.mjs','junior-core.mjs','moon.html','moon-bg.html','moon.js','moon.css','feedback.js','playtest.txt','discover.html','discover-bg.html','discover.js','discoveries.mjs','discover.css','guest.css','guest.js','guest-sw.js','guest.webmanifest','featured.js','robots.html','robots-bg.html','robots.css','robots.js','robot-core.mjs','robot-art.mjs','brain-games.html','brain-games-bg.html','reef-games.css','reef-games.js','reef-games.mjs','index.html','home.js','crew.js','crew-core.mjs','pricing.html','billing.html','billing.js','plans.js','ocean.css','favicon.svg','social-card.png',
  'stories.html','stories.js','stories.css','story-data.mjs','learn.html','learning.js','learning.css','learning-core.mjs','adventure.html','adventure.js','reef-recap.mjs','recap.html','recap.js','robots.txt','sitemap.xml','parent.html','parent-preview.html','parent-view.js','guide.html',
  'for-grown-ups.html','visitor-counts.js','visitor-counts-core.mjs','visitor-counts.css','login.html','login.css','login.js','login-core.mjs','app.html','auth.js','db.js','supabase-config.js'];
await rm('dist', {recursive:true,force:true});
await mkdir('dist/vendor',{recursive:true});
await copyFile('node_modules/@supabase/supabase-js/dist/umd/supabase.js', 'dist/vendor/supabase.js');
await copyFile('node_modules/@supabase/supabase-js/LICENSE', 'dist/vendor/SUPABASE-LICENSE');
for(const file of publicFiles) await copyFile(file, 'dist/'+file);
const sharePages=['compass.html','junior.html','discover.html','discover-bg.html','robots.html','robots-bg.html','brain-games.html','brain-games-bg.html','adventure.html','stories.html','learn.html','pricing.html','guide.html'];
const socialMeta='<meta property="og:image" content="https://nautilusclaw.com/social-card.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="NautilusClaw Kids — Small adventures. Big questions."><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="https://nautilusclaw.com/social-card.png">';
for(const file of sharePages){
  const path='dist/'+file;
  const page=await readFile(path,'utf8');
  await writeFile(path,page.replace('</head>',socialMeta+'</head>'));
}
// Keep one source for shared styles while avoiding two blocking style requests on home.
let home=await readFile('dist/index.html','utf8');
for(const file of ['ocean.css','stories.css']){
  const css=await readFile(file,'utf8');
  home=home.replace(`<link rel="stylesheet" href="/${file}">`,`<style>${css}</style>`);
}
await writeFile('dist/index.html',home);
console.log(`Built ${publicFiles.length} public assets. Server code stays outside static output.`);


for(const page of ['junior','discover','discover-bg','stories','adventure','recap','learn','brain-games','brain-games-bg','robots','robots-bg']){
 const path='dist/'+page+'.html'
 const html=await readFile(path,'utf8')
 await writeFile(path,html.replace('</head>','<link rel="manifest" href="/guest.webmanifest"><link rel="stylesheet" href="/guest.css"><script type="module" src="/guest.js"></script></head>'))
}
