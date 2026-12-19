export const worlds=['Moon Harbor','Coral Reef','Fern Forest','Inventors’ Lab'];
export const topics=['Math','Letters','Science','Patterns'];
export const prizes=['Captain’s cap','Star antenna','Mini submarine','Moon ship'];
const science=[
 [['Which animal has eight arms?','Octopus','Turtle','Penguin','It can squeeze into a jar.'],['What do plants need to grow?','Water','Paint','Shoes','Think of rain.'],['Which one shines by itself?','Sun','Moon','Rock','It warms our planet.']],
 [['What pulls us toward Earth?','Gravity','Sunlight','Sound','It pulls a dropped apple down.'],['How do most fish breathe underwater?','Gills','Fur','Fins','Look just behind the head.'],['What helps a leaf make food?','Sunlight','Sand','Moon rocks','Look up on a bright day.']],
 [['Which force helps a submarine float?','Buoyancy','Friction','Magnetism','Water pushes upward.'],['Which gas do plants take in for photosynthesis?','Carbon dioxide','Oxygen','Helium','We breathe it out.'],['Why does the Moon shine?','Reflected sunlight','Burning gas','Hot lava','A mirror does the same thing.']]
];
export function puzzle(topic,level,n){
 let q;
 const a=2+n%3,b=1+Math.floor(n/3)%3;
 if(topic===0){
 const x=[a,a+6,a+5][level],y=[b,b+4,b+3][level],v=level===2?x*y:x+y;
 q=[level===2?'Each of '+x+' trays has '+y+' shells. How many in all?':'We found '+x+' shells and then '+y+' more. How many in all?',v,v+1,v-1,level===2?'Add '+y+' once for each tray.':'Start at '+x+' and count up '+y+'.'];
 }else if(topic===1){
 const [word,i]=[['PLANET',2],['ROCKET',1],['FOREST',3],['TURTLE',1],['CORAL',3],['ORBIT',3]][n%6];
 let pos=level===0?0:level===1?i:word.length-2;
 let answer=word[pos],other=[...'AEIOURSTPL'].filter(x=>x!==answer);
 q=[level===0?'Which letter starts '+word+'?':['A world like Earth','A ship for space','A place with many trees','A reptile with a shell','A reef builder','A path around a planet'][n%6]+'. Fill the gap in '+word.slice(0,pos)+'_'+word.slice(pos+1),answer,other[n%5],other[5+n%4],'Look closely at the word '+word+'.'];
 }else if(topic===2)q=science[level][n%3];
 else{
 const step=2+n%4;
 q=level===0?['What comes next? '+(n%2?'★ ● ★ ●':'● ★ ● ★'),n%2?'★':'●',n%2?'●':'★','▲','Look at the first two shapes. Repeat them.']:level===1?['What comes next? '+[1,2,3,4].map(k=>k*step).join(', '),5*step,5*step-1,6*step,'Add '+step+' each time.']:['What comes next? '+[1,2,4,8].map(k=>k*step).join(', '),16*step,12*step,10*step,'Double the last number.'];
 }
 let choices=q.slice(1,4).map(String);let shift=(n+topic+level)%3;
 return {prompt:q[0],choices:choices.slice(shift).concat(choices.slice(0,shift)),answer:String(q[1]),hint:q[4]};
}
export function daily(date=new Date()){
 const day=Math.floor(Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())/86400000);
 return {day,world:day%4,topic:Math.floor(day/4)%4};
}
export function story(world,friend,route){
 const place=worlds[world],pal=['Pip the fox','Luna the turtle','Bolt the robot'][friend];
 const [thing,where,why]=[['silver star','a moon crater','guide the last rocket home'],['glowing pearl','a coral arch','light the way for the tiny seahorses'],['singing seed','a hollow log','wake the sleeping garden'],['golden gear','a workbench','start the clockwork birds']][world];
 return ['At '+place+', you and '+pal+' spotted a trail of blue sparks. “A '+thing+' is missing,” said NEMO. “We need it to '+why+'.”',
 route===0?'You followed the sparks to '+where+'. Just out of reach, the '+thing+' winked at you. '+pal+' held your boots while you stretched out a hand. Got it!':'You tapped a rhythm on the hull. Something near '+where+' tapped back. Together you and '+pal+' made a little scoop from a map and lifted the '+thing+' to safety.',
 'You put the '+thing+' back in its place. Now it could '+why+'. NEMO stamped your map with a tiny octopus. “Captain, where shall we go next?”'];
}
