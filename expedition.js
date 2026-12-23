/* Local voyage data. Existing lesson completion records stay intact. */
const Expedition=(()=>{
 const marks={ocean:['Sea green','#2b6f73'],story:['Plum','#7b5b81'],science:['Ochre','#c59145'],art:['Coral','#c4523c'],bulgaria:['Forest','#55724c'],space:['Indigo','#47628b']};
 const shipColors=[['coral','#c64b37','Coral','Корал'],['teal','#2b7774','Sea green','Морско зелено'],['navy','#385776','Deep blue','Тъмносиньо'],['gold','#bf8d3e','Brass','Месинг']];
 const flags=[['shell','◉','Shell','Раковина'],['star','✦','Star','Звезда'],['wave','≈','Wave','Вълна'],['flower','✿','Flower','Цвете']];
 const read=(key,defaultValue)=>{try{return JSON.parse(localStorage.getItem(NC.key+key))??defaultValue}catch{return defaultValue}};
 const write=(key,v)=>{try{localStorage.setItem(NC.key+key,JSON.stringify(v));return true}catch{return false}};
 function ship(){const v=read('ship',{});return {color:shipColors.some(c=>c[0]===v.color)?v.color:'coral',flag:flags.some(c=>c[0]===v.flag)?v.flag:'shell',window:['round','double','square'].includes(v.window)?v.window:'double'}}
 function saveShip(v){return write('ship',{...ship(),...v})}
 function daily(date=NC.dateKey()){const day=Math.floor(Date.parse(date+'T00:00:00Z')/864e5);return adventures[((day%adventures.length)+adventures.length)%adventures.length]}
 function discoveryCards(){let p=NC.progress();return adventures.map(a=>({a,earned:Boolean(p[a.id]),date:p[a.id]||null}))}
 function memoryDeck(count=6,random=Math.random){const symbols=worlds.slice(0,count).map(w=>({id:w.id,icon:w.icon,en:w.en[0],bg:w.bg[0]}));let deck=[...symbols,...symbols].map((c,i)=>({...c,uid:i}));for(let i=deck.length-1;i>0;i--){let j=Math.floor(random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]]}return deck}
 const games=[
 {id:'letters',icon:'Ⰰ',en:['Glagolitic code','Match three symbols to their names.'],bg:['Глаголически код','Свържи три знака с имената им.'],steps:[
 {en:['Ⰰ is called Az. Which sign is Az?','Ⰰ','Ⰱ','Ⰲ','Az is the first Glagolitic letter.'],bg:['Ⰰ се нарича Аз. Кой знак е Аз?','Ⰰ','Ⰱ','Ⰲ','Аз е първата буква в глаголицата.']},
 {en:['Ⰱ is called Buky. Which sign is Buky?','Ⰱ','Ⰲ','Ⰰ','Buky is the second letter.'],bg:['Ⰱ се нарича Буки. Кой знак е Буки?','Ⰱ','Ⰲ','Ⰰ','Буки е втората буква.']},
 {en:['Ⰲ is called Vedi. Which sign is Vedi?','Ⰲ','Ⰰ','Ⰱ','Vedi is the third letter.'],bg:['Ⰲ се нарича Веди. Кой знак е Веди?','Ⰲ','Ⰰ','Ⰱ','Веди е третата буква.']}]},
 {id:'pattern',icon:'✿',en:['Embroidery puzzle','Complete repeating patterns inspired by folk embroidery.'],bg:['Шевица — загадка','Допълни повтарящи се шарки, вдъхновени от шевици.'],steps:[
 {en:['Red, white, red, white… what comes next?','Red','Blue','Green','The colours repeat in pairs.'],bg:['Червено, бяло, червено, бяло… кое следва?','Червено','Синьо','Зелено','Цветовете се повтарят по двойки.']},
 {en:['◆ ○ ◆ ○ ◆ … which shape is next?','○','◆','△','The rule is diamond, circle.'],bg:['◆ ○ ◆ ○ ◆ … коя фигура следва?','○','◆','△','Правилото е ромб, кръг.']},
 {en:['▲ ▲ ● ▲ ▲ ● … which shape comes next?','▲','●','■','Two triangles, then one circle.'],bg:['▲ ▲ ● ▲ ▲ ● … кое следва?','▲','●','■','Два триъгълника, после един кръг.']}]},
 {id:'sofia',icon:'⌂',en:['Sofia’s missing bell','A fictional mystery in Bulgaria’s capital.'],bg:['Изчезналият звънец на София','Измислена загадка в столицата на България.'],steps:[
 {en:['A fictional Kuker left a clue: “Find the object that rings when shaken.” What are you looking for?','A bell','A feather','A pencil','A bell makes sound when it moves.'],bg:['Измислен кукер оставя следа: „Намери предмет, който звъни при разклащане.“ Какво търсиш?','Звънец','Перо','Молив','Звънецът издава звук при движение.']},
 {en:['A note reads “Look for a red and white ornament.” Which tradition fits the clue?','Martenitsa','A paper plane','An astronaut badge','Martenitsi are associated with spring and wishes for health.'],bg:['Бележката гласи „Потърси червено-бяло украшение.“ Коя традиция е следата?','Мартеница','Хартиен самолет','Космонавтска значка','Мартениците се свързват с пролетта и пожеланията за здраве.']},
 {en:['The last clue is Ⰰ. Which name opens the imaginary treasure box?','Az','Rila','Moon','Well found! The fictional bell is safe.'],bg:['Последната следа е Ⰰ. Кое име отваря въображаемото сандъче?','Аз','Рила','Луна','Браво! Измисленият звънец е в безопасност.']}]},
 {id:'tale',icon:'✦',en:['The firefly’s lantern','An original little folktale-inspired story.'],bg:['Фенерчето на светулката','Оригинална приказка, вдъхновена от фолклора.'],steps:[
 {en:['A little firefly in an imaginary mountain village sees a lost hedgehog. What kind action can it take?','Light the path','Hide its lantern','Laugh at the hedgehog','The firefly chooses to help.'],bg:['Малка светулка в измислено планинско село вижда изгубено таралежче. Как може да помогне?','Да освети пътя','Да скрие фенера','Да се присмее','Светулката избира да помогне.']},
 {en:['A stream crosses the road. What could they use to cross safely in the story?','A little bridge','A cloud','A mirror','A bridge connects the two sides.'],bg:['Поток пресича пътя. Какво могат да използват в приказката?','Малко мостче','Облак','Огледало','Мостът свързва двата бряга.']},
 {en:['The hedgehog gets home. Which lesson fits their adventure?','Small acts of kindness matter','Never help anyone','Only big things matter','Even a small light can help someone find a way.'],bg:['Таралежчето се прибира. Коя поука подхожда на приключението?','Малките добрини имат значение','Никога не помагай','Само големите неща са важни','Дори малка светлина може да помогне да намерим пътя.']}]}
 ];
 return {shipColors,flags,ship,saveShip,daily,discoveryCards,memoryDeck,games};
})();
