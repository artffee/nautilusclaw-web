export const pick=n=>Math.floor(Math.random()*n)
export function mix(a){
 for(let i=a.length-1;i>0;i--){
  const j=pick(i+1);[a[i],a[j]]=[a[j],a[i]]
 }
 return a
}
export function assembly(count){
 const model=Array.from({length:5},()=>pick(4))
 const trays=model.map(m=>mix([m,...mix([0,1,2,3].filter(v=>v!==m)).slice(0,count-1)]))
 return {model,trays}
}
export const moves=[1,2,4,8],dx=[0,1,0,-1],dy=[-1,0,1,0]
export function step(i,d,n){
 const x=i%n+dx[d],y=Math.floor(i/n)+dy[d]
 return x<0||x>=n||y<0||y>=n?-1:y*n+x
}
export function walk(n){
 const path=mix([...Array(n-1).fill(1),...Array(n-1).fill(2)])
 const tiles=Array(n*n).fill(0)
 let i=0
 for(const d of path){
  tiles[i]|=moves[d];i=step(i,d,n);tiles[i]|=moves[(d+2)%4]
 }
 return {path,tiles}
}
export const rotate=x=>((x<<1)&15)|(x>>3)
export function connected(tiles,n){
 const seen=new Set([0])
 for(const i of seen)for(let d=0;d<4;d++){
  const j=step(i,d,n)
  if(j>=0&&(tiles[i]&moves[d])&&(tiles[j]&moves[(d+2)%4]))seen.add(j)
 }
 return seen
}
export function circuit(n){
 const {tiles}=walk(n)
 const a=tiles.map(t=>{let v=t||[3,5][pick(2)];for(let k=pick(4);k;k--)v=rotate(v);return v})
 if(connected(a,n).has(n*n-1))a[0]=rotate(a[0])
 return a
}
export function codeBoard(n){
 const {path}=walk(n),safe=new Set([0])
 let i=0
 for(const d of path){i=step(i,d,n);safe.add(i)}
 return {path,safe}
}
export function run(program,n,safe){
 let i=0
 for(const d of program){
  const next=step(i,d,n)
  if(!safe.has(next))return {i,error:true}
  i=next
 }
 return {i,error:false}
}
