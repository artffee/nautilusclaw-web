import {timingSafeEqual} from 'node:crypto'
export default async function handler(req,res){
 res.setHeader('Cache-Control','private, no-store')
 const fail=status=>res.status(status).json({error:'Unavailable'})
 if(req.method!=='POST')return fail(405)
 const {MOON_PREVIEW_TOKEN:token,MOON_ORIGIN:origin,MOON_MODEL:model,MOON_ANTHROPIC_KEY:key}=process.env
 if(!token||token.length<32||!origin||!model||!key)return fail(503)
 const input=Buffer.from(req.headers.authorization||''),expected=Buffer.from('Bearer '+token)
 if(req.headers.origin!==origin||input.length!==expected.length||!timingSafeEqual(input,expected))return fail(403)
 if(req.headers['content-type']!=='application/json')return fail(415)
 const body=req.body
 if(!body||Object.keys(body).sort().join()!=='choice,hero,place')return fail(400)
 const {hero,place,choice}=body
 if(![0,1,2].includes(hero)||![0,1].includes(place)||![0,1].includes(choice))return fail(400)
 const prompt='Choose a poetic bedtime ending for a '+['little octopus','turtle','whale'][hero]+' who '+['hums','taps'][choice]+' in a '+['shell garden','blue cave'][place]+'. Reply only 0 for a sea tucked under foam or 1 for stars closing their eyes.'
 try{
 const reply=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',headers:{'x-api-key':key,'anthropic-version':'2023-06-01','content-type':'application/json'},body:JSON.stringify({model,max_tokens:8,messages:[{role:'user',content:prompt}]}),signal:AbortSignal.timeout(7000)})
 if(!reply.ok)return fail(502)
 const digit=(await reply.json()).content[0].text.trim()
 if(!['0','1'].includes(digit))return fail(502)
 return res.status(200).json({ending:Number(digit)})
 }catch{return fail(502)}
}
