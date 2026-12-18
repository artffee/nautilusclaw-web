const ink='#142f38',ivory='#fff6d8',metal='#86b3ad',red='#f46a47'
export const paint=['#ffc54d','#74c1fb','#ff8061','#80daa6','#c4a4ff','#ff9e42']
const line=(d,c='none')=>'<path d="'+d+'" fill="'+c+'"/>'
const dot=(x,y,r,c=ink)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'
const box=(x,y,w,h,r,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>'
const pair=d=>d+'<g transform="translate(240 0) scale(-1 1)">'+d+'</g>'
const bolt=(x,y)=>dot(x,y,4,ivory)+line('M'+(x-1)+' '+(y+1)+'l2 -2')
const eye=(x,r)=>dot(x,91,r,ivory)+dot(x+2,91,r*.52)+dot(x+5,87,2,'white')
export function gear(n,c){
 let teeth=''
 for(let i=0;i<n;i++)teeth+='<g transform="rotate('+360*i/n+' 50 50)">'+box(43,5,14,25,3,c)+'</g>'
 return teeth+dot(50,50,31,c)+dot(50,50,13,ivory)+dot(50,50,5,metal)
}
export const art=(data,view='0 0 240 286',cls='')=>'<svg class="'+cls+'" viewBox="'+view+'" aria-hidden="true" fill="none" stroke="'+ink+'" stroke-width="3.3" stroke-linecap="round" stroke-linejoin="round">'+data+'</svg>'
function part(i,k,c){
 if(i===0)return pair(box(85,201,23,49,8,metal)+line('M85 222h22m-22 8h22')+[
 box(63,241,51,24,10,c)+line('M65 257h46'),
 dot(92,252,19,c)+dot(92,252,8,ivory),
 line('M68 267l14 -28h25l9 28Z',c)+bolt(95,255),
 box(61,242,54,23,4,c)+pairSmall()
 ][k])
 if(i===1)return box(106,122,28,29,4,metal)+box(70,139,100,77,[8,30,16,5][k],c)+line('M84 147h68','none')+bolt(83,203)+bolt(157,203)+[
 box(91,161,58,27,6,ink)+line('M97 176h11l6 -9l10 15l6 -9h12').replace('fill="none"','stroke="#ffcb52"'),
 dot(120,176,22,metal)+dot(120,176,13,ivory)+line('M120 177l7 -8'),
 line('M120 196Q79 169 104 158Q113 154 120 165Q132 149 143 163Q154 175 120 196Z',red),
 box(89,159,62,33,5,ivory)+line('M102 167v17m12 -17v17m12 -17v17m12 -17v17')
 ][k]
 if(i===2)return pair(dot(67,160,13,c)+line('M57 154Q28 143 27 188L42 189Q43 161 56 170Z',metal)+line('M32 166l13 6m-15 3l12 5')+[
 line('M28 184l-12 12 7 15 7 -5 -3 -9 14 1 -3 9 8 4 6 -16 -12 -11Z',c),
 dot(34,199,17,c)+line('M23 198h21'),
 box(16,184,36,32,5,c)+line('M28 202v14m11 -14v14'),
 line('M16 184h34l-16 34Z',c)+bolt(33,195)
 ][k])
 if(i===3)return pair(box(42,82,24,29,8,metal))+box(55,53,130,79,[16,38,7,24][k],c)+line('M79 62h66').replace('fill="none"','stroke="#fff5c3"')+[
 eye(91,20)+eye(149,20),
 eye(120,24),
 box(65,71,110,39,14,ink)+eye(92,15)+eye(147,15),
 eye(93,23)+eye(149,14)
 ][k]+line('M110 119q10 8 20 -1')
 return [
 line('M119 53L101 22')+dot(101,18,10,red),
 line('M120 53l-9 -9 18 -8 -18 -8 12 -9')+dot(123,14,8,red),
 pair(line('M90 53L75 24')+dot(75,21,9,red)),
 line('M120 53V37M95 37Q120 9 145 37Z',c)+dot(120,21,9,red)
 ][k]
}
function pairSmall(){return dot(75,256,5,metal)+dot(99,256,5,metal)}
export const piece=(i,k,c)=>art(part(i,k,c),['54 198 132 80','57 116 126 108','0 132 240 92','35 44 170 96','54 0 132 60'][i])
export function bot(model,c,count=5,cls=''){
 let d='<ellipse cx="120" cy="271" rx="83" ry="9" fill="#09272e" opacity=".35" stroke="none"/>'
 for(const i of [0,2,1,4,3])d+=i<count?part(i,model[i],c):'<g opacity=".18">'+part(i,model[i],ivory)+'</g>'
 return art(d,undefined,cls)
}
