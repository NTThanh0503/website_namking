import {registerHooks} from 'node:module';
import assert from 'node:assert/strict';
registerHooks({resolve(s,c,next){if(s==='./db'||s.endsWith('/server/db'))return {shortCircuit:true,url:'data:text/javascript,'+encodeURIComponent("export const withDb = fn=>fn({query:()=>({rows:[{role:globalThis.role}]})});export const tx=()=>{throw Error('unexpected mutation')}")};return next(s.startsWith('.')&&!s.endsWith('.ts')?s+'.ts':s,c)}})
const {PAGES,fileItems}=await import('../src/lib/server/pages.ts')
const {pageText,setDbOverrides}=await import('../src/data/index.ts')
for(const p of PAGES)for(const l of p.lists.filter(x=>x.key.startsWith('copy'))){
 const rows=fileItems(l.key,'vi');console.log(l.key,rows.length)
 assert(rows.length)
 for(const lang of ['vi','en']){
 const view=l.key.slice(4), orig=pageText(view,lang)
 const data=fileItems(l.key,lang)
 setDbOverrides({pages:{[lang]:{[l.key]:data}},company:{all:{}}})
 assert.equal(JSON.stringify(pageText(view,lang)),JSON.stringify(orig))
 data[0].text='EDIT'
 assert(JSON.stringify(pageText(view,lang)).includes('EDIT'))
 setDbOverrides(null)
 }}

const {pageFromJson}=await import('../src/lib/server/edit.ts')
for(const p of PAGES)for(const {key} of p.lists.filter(l=>l.key.startsWith('copy')||l.key==='serviceTopics')){
 const errors=[]
 const vi=fileItems(key,'vi'), en=fileItems(key,'en')
 const out=pageFromJson(p,{vi:{},en:{}},{[key]:{vi,en}},errors)
 assert.deepEqual(errors,[])
 for(const [lang,base] of Object.entries({vi,en}))for(const [i,row] of base.entries())for(const k in row)
 assert.deepEqual(out[lang][key][i][k],row[k],key+' '+lang+' '+k)
}
const {mcpPost}=await import('../src/lib/server/mcp.ts')
const url=new URL('https://namkinh.vn/api/mcp')
async function rpc(method,params,auth=true){
 return mcpPost(new Request(url,{method:'POST',headers:auth?{authorization:'Bearer '+'a'.repeat(64)}:{},body:JSON.stringify({jsonrpc:'2.0',id:1,method,params})}),url)
}
assert.equal((await rpc('tools/list',{},false)).status,401)
for(const role of ['editor','admin']){
 globalThis.role=role
 const tools=(await (await rpc('tools/list')).json()).result.tools.map(t=>t.name)
 assert(tools.includes('dang_bai'))
 assert.equal(tools.includes('xoa_bai'),role==='admin')
 if(role==='editor')for(const name of ['xoa_bai','xoa_anh','sua_trang','sua_cong_ty','khoi_phuc'])
 assert.equal((await (await rpc('tools/call',{name,arguments:{loai:'trang'}})).json()).result.isError,true)
}
console.log('OK')

const {POST:register}=await import('../src/pages/api/oauth/register.ts')
const {matches,pkce}=await import('../src/lib/server/oauth.ts')
const uri='https://example.org/callback'
const reg=await register({request:new Request(url,{method:'POST',body:JSON.stringify({redirect_uris:[uri]})})})
const {client_id}=await reg.json()
assert(matches(client_id,uri))
assert(!matches(client_id,uri+'/other'))
assert.equal((await pkce('a'.repeat(64))).length,43)
console.log('OAuth OK')
