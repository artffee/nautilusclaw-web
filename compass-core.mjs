
export const ages=['3-5','6-8','9-12'];
const themes=[
 ['Ocean explorers','Морски откриватели','math','moon','moon-bg','brain-games-bg','Draw a reef with five different sea creatures.','Нарисувай риф с пет различни морски обитатели.'],
 ['Patterns in nature','Шарки в природата','patterns','forest','leaf','brain-games-bg','Draw a repeating pattern of leaves, dots and lines.','Нарисувай повтаряща се шарка от листа, точки и линии.'],
 ['A journey to the stars','Пътешествие до звездите','math','planets','moon-bg','robots-bg','Draw an imaginary rocket and give it a name.','Нарисувай въображаема ракета и ѝ дай име.'],
 ['Little inventors','Малки изобретатели','patterns','space','ink','robots-bg','Invent a friendly robot on paper. What can it help someone do?','Измисли приятелски робот на лист. С какво може да помогне на някого?'],
 ['A forest of words','Гора от думи','letters','forest','duet','brain-games-bg','Draw three things you can see nearby. Tell a short story using all three.','Нарисувай три неща, които виждаш наоколо. Разкажи кратка история с тях.'],
 ['Dinosaur detectives','Детективи на динозаври','math','dinosaurs','shadow','brain-games-bg','Sketch three imaginary dinosaur footprints. Compare their shapes.','Нарисувай три въображаеми следи на динозаври. Сравни формите им.'],
 ['Kindness and castles','Доброта и замъци','alphabet','castle','duet','robots-bg','Draw a castle with a special room for helping a friend.','Нарисувай замък със специална стая, в която помагаш на приятел.']
];
const games={math:'Math reef',patterns:'Pattern lagoon',letters:'Letter detective',alphabet:'Alphabet garden'};
const stories={moon:'Moon Reef',planets:'Nia and the Planet Parade',forest:'The Forest of Lost Sounds',space:'The Moonlight Post Office',dinosaurs:'The Great Dino Picnic',castle:'The Dragon Who Lost His Roar'};
const bgStories={leaf:'История за едно листо',shadow:'История за сенките',duet:'История за добротата',ink:'История за изкуството','moon-bg':'Лунният риф'};
const prompts={en:['Ask a grown-up to draw or tell the story with you.','Add one new detail and explain your choice.','Make a second version and explain what you changed and why.'],bg:['Помоли възрастен да рисува или разказва с теб.','Добави нов детайл и обясни избора си.','Направи втори вариант и обясни какво промени и защо.']};
export function dailyVoyage(date=new Date(),age='6-8',lang='en',offset=0){
 if(!ages.includes(age))age='6-8';if(lang!=='bg')lang='en';
 const day=date instanceof Date&&Number.isFinite(date.getTime())?date.getDay():0;
 const delta=Number.isSafeInteger(offset)?offset%7:0;
 const [en,bul,game,story,bgStory,bgGame,task,bgTask]=themes[(day+delta+7)%7];
 const bg=lang==='bg';
 return {theme:bg?bul:en,age,lang,game:{title:bg?(bgGame==='robots-bg'?'Фабрика за роботи':'Памет и внимание'):games[game],href:bg?'/'+bgGame:'/learn?game='+game+'&level='+age},story:{title:bg?bgStories[bgStory]:stories[story],href:bg?(bgStory==='moon-bg'?'/moon-bg':'/discover-bg#'+bgStory):(story==='moon'?'/moon':'/stories?story='+story+'&level='+age)},task:bg?bgTask:task,prompt:prompts[lang][ages.indexOf(age)]};
}
