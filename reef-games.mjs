const pick=n=>Math.floor(Math.random()*n)
function shuffle(list){
 for(let i=list.length-1;i>0;i--){
  const j=pick(i+1);[list[i],list[j]]=[list[j],list[i]]
 }
 return list
}
export function puzzle(game,level,round){
 const count=level+2
 if(game===0){
  const pool=shuffle([0,1,2,3]).slice(0,count)
  const sequence=Array.from({length:count+(round>2?1:0)},()=>pool[pick(count)])
  if(sequence.every(n=>n===sequence[0]))sequence[1]=pool.find(n=>n!==sequence[0])
  return {sequence,options:pool,answer:sequence.map(n=>pool.indexOf(n))}
 }
 if(game===1){
  const size=[4,9,16][level],target=pick(size),right=!!pick(2)
  const options=Array.from({length:size},(_,i)=>({right:i===target?!right:right,colour:level?pick(4):0,tilt:level===2?pick(5)*9-18:0}))
  return {options,answer:[target]}
 }
 const animal=pick(4),colour=pick(4),rule=round%2
 const shapes=shuffle([0,1,2,3].filter(n=>n!==animal))
 const inks=shuffle([0,1,2,3].filter(n=>n!==colour))
 const options=shuffle([[animal,inks[0]],[shapes[0],colour],[shapes[1],inks[1]],[shapes[2],inks[2]]].slice(0,count))
 return {rule,reference:[animal,colour],options,answer:[options.findIndex(pair=>pair[rule]===[animal,colour][rule])]}
}
