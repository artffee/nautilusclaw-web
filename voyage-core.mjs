export const charts=[
 ['Space Academy','Космическа академия','🪐','a lost moon rover','изгубен луноход','What holds a moon in orbit?','Какво задържа Луната в орбита?','Gravity','Гравитацията','Wind','Вятърът','Sound','Звукът','The planet pulls on its moon.','Планетата привлича своята луна.'],
 ['Treasure Island','Островът на съкровищата','🧭','a drifting treasure map','изгубена карта','The Sun rises roughly in which direction?','В коя посока приблизително изгрява Слънцето?','East','Изток','West','Запад','North','Север','The opposite of west.','Обратната посока на запад.'],
 ['Dinosaur Valley','Долината на динозаврите','🦕','a fossil footprint','вкаменена следа','What could leave a fossil track?','Как може да се образува вкаменена следа?','A foot in mud','Стъпка в кал','A shadow','Сянка','A roar','Рев','Think of a mark in soft ground.','Помисли за отпечатък в мека почва.'],
 ['Robot Factory','Фабрика за роботи','⚙️','a tiny repair bot','малък робот','Which part powers a toy robot?','Кое дава енергия на робот играчка?','Battery','Батерия','Sticker','Лепенка','Wheel','Колело','It stores energy.','Съхранява енергия.'],
 ['Art Laboratory','Арт лаборатория','🎨','a missing paintbrush','изчезнала четка','Mix blue and yellow paint. What colour appears?','Смеси синя и жълта боя. Какъв цвят се получава?','Green','Зелен','Pink','Розов','Orange','Оранжев','Think of fresh grass.','Като прясна трева.'],
 ['Science Station','Научна станция','🧪','a frozen message','замръзнало писмо','What turns ice into water?','Какво превръща леда във вода?','Warming','Затопляне','Freezing','Замразяване','Darkness','Тъмнина','Think of a sunny day.','Представи си слънчев ден.'],
 ['Ancient Worlds','Древни светове','🏺','a golden cup','златна чаша','Which ancient people lived in the Valley of the Thracian Kings?','Кой народ е живял в Долината на тракийските царе?','Thracians','Траки','Vikings','Викинги','Maya','Маи','Listen to the name of the valley.','Чуй името на долината.'],
 ['Brain Gym','Умни игри','🧩','a scrambled signal','объркан сигнал','Which shape has three sides?','Коя фигура има три страни?','Triangle','Триъгълник','Square','Квадрат','Circle','Кръг','Count the straight edges.','Преброй правите страни.']
];
export function clues(i,age,n,bg){
 const w=charts[i],l=Number(bg),a=2+n%3,b=1+(n%2),x=age===0?a:age===1?a+6:a+4,y=age===0?b:age===1?b+3:b+2,v=age===2?x*y:x+y;
 const seq=Array.from({length:age+2},(_,k)=>['★','●','▲','◆'][(n+k+(k===3?1:0))%4]);
 const next=['★','●','▲','◆'][(n+age+2)%4];
 const questions=[
 [bg?'Колко лампи светят?':'How many lamps are lit?',age===0?'● '.repeat(x)+' + '+'● '.repeat(y):x+(age===2?' × ':' + ')+y,[String(v),String(v+1),String(v-1)],bg?'Преброй всяка група.':'Count each group.'],
 [w[5+l],w[2],[w[7+l],w[9+l],w[11+l]],w[13+l]],
 [bg?'Кой знак следва?':'Which signal comes next?',seq.slice(0,3).join(' ')+'  ?',[next,...['★','●','▲','◆'].filter(s=>s!==next).slice(0,2)],bg?'Редът е ★ ● ▲ ◆ и пак отначало.':'The order is ★ ● ▲ ◆ and back to the start.']
 ];
 if(age===2)questions[2][1]=Array.from({length:4},(_,k)=>['★','●','▲','◆'][(n+k)%4]).join(' ')+'  ?';
 return questions.map(([q,art,items,hint],j)=>{const shift=(n+j)%3;return {q,art,hint,answer:items[0],choices:items.slice(shift).concat(items.slice(0,shift))}})
}
export function audioPattern(age,seed){return Array.from({length:age+3},(_,k)=>(seed+k*k+2*k+Math.floor(k/2))%4)}
export function roomCount(stamps){return Math.min(4,1+new Set(stamps).size)}
