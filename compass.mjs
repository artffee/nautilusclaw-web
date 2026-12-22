import {dailyVoyage} from './compass-core.mjs';
const copy={
en:{skip:'Skip to content',kicker:'Captain’s Compass',heading:'A little adventure awaits.',intro:'Pick an age and follow three little adventures. Play, read, and make something of your own.',age:'Choose an age',ageNote:'Choose for this visit only. No account or personal details.',today:'Today’s voyage',other:'Another voyage',another:'Try another idea ↻',play:'Play',playIntro:'A friendly game to try at your own pace.',playLink:'Play the game →',read:'Read',readIntro:'Explore a story by yourself or read with a grown-up.',readLink:'Open the story →',make:'Make • Away from the screen',taskHeading:'Your creative challenge',print:'Print this idea →',calm:'No countdown or score. Do one, two, or all three — in any order.',home:'← All NautilusClaw adventures',grown:'For grown-ups'},
bg:{skip:'Към съдържанието',kicker:'Компасът на капитана',heading:'Очаква те малко приключение.',intro:'Избери възраст и три малки приключения. Играй, чети и създай нещо свое.',age:'Избери възраст',ageNote:'Изборът е само за това посещение. Без профил или лични данни.',today:'Днешното пътешествие',other:'Друго пътешествие',another:'Друга идея ↻',play:'Играй',playIntro:'Забавна игра в твоето темпо. Избери възраст и в самата игра.',playLink:'Започни играта →',read:'Чети',readIntro:'Открий история самостоятелно или с възрастен.',readLink:'Отвори историята →',make:'Създай • Далеч от екрана',taskHeading:'Твоята творческа задача',print:'Отпечатай идеята →',calm:'Без таймер и точки. Избери едно, две или всички три занимания — в какъвто ред пожелаеш.',home:'← Всички приключения',grown:'За възрастни (EN)'}};
const $=id=>document.getElementById(id);
let age='6-8',lang=new URLSearchParams(location.search).get('lang')==='bg'?'bg':'en',offset=0;
function render(){const v=dailyVoyage(new Date(),age,lang,offset),c=copy[lang];document.documentElement.lang=lang;
 document.title=lang==='bg'?'Компасът на капитана | NautilusClaw Kids':'Captain’s Compass — Daily Learning Adventures | NautilusClaw Kids';
 document.querySelectorAll('[data-copy]').forEach(el=>{el.textContent=c[el.dataset.copy]});
 document.querySelectorAll('[data-age]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.age===age)));
 document.querySelectorAll('[data-lang]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.lang===lang)));
 $('languages').setAttribute('aria-label',lang==='bg'?'Език':'Language');$('voyage-label').textContent=offset===0?c.today:c.other;$('theme').textContent=v.theme;
 $('game-title').textContent=v.game.title;$('game-link').href=v.game.href;$('story-title').textContent=v.story.title;$('story-link').href=v.story.href;$('task').textContent=v.task;$('prompt').textContent=v.prompt;
}
document.querySelectorAll('[data-age]').forEach(el=>el.addEventListener('click',()=>{age=el.dataset.age;render()}));
document.querySelectorAll('[data-lang]').forEach(el=>el.addEventListener('click',()=>{lang=el.dataset.lang;render()}));
$('another').addEventListener('click',()=>{offset=(offset+1)%7;render()});$('print').addEventListener('click',()=>window.print());render();