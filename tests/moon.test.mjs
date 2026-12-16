import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../api/moon.mjs'
test('private story selector fails closed and returns only approved IDs',async t=>{
 const token='x'.repeat(32),origin='https://example.test'
 const env={MOON_PREVIEW_TOKEN:token,MOON_ORIGIN:origin,MOON_MODEL:'test',MOON_ANTHROPIC_KEY:'private'}
 const before=process.env
 process.env={...before,...env,MOON_PREVIEW_TOKEN:''}
 t.after(()=>{process.env=before})
 const req={method:'POST',headers:{origin,authorization:'Bearer '+token,'content-type':'application/json'},body:{hero:0,place:1,choice:0}}
 const res={setHeader(){},status(s){this.s=s;return this},json(body){return [this.s,body]}}
 const run=(opts={})=>handler({...req,...opts},res)
 assert.equal((await run())[0],503)
 process.env.MOON_PREVIEW_TOKEN=token
 assert.equal((await run({headers:{origin}}))[0],403)
 assert.equal((await run({headers:{...req.headers,origin:'invalid'}}))[0],403)
 assert.equal((await run({body:{...req.body,name:'unexpected'}}))[0],400)
 assert.equal((await run({body:{...req.body,hero:3}}))[0],400)
 let text='unapproved text'
 t.mock.method(globalThis,'fetch',async()=>({ok:true,json:async()=>({content:[{text}]})}))
 assert.equal((await run())[0],502)
 text='1'
 assert.deepEqual(await run(),[200,{ending:1}])
})
