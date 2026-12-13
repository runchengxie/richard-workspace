import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,existsSync} from 'node:fs'
const base='https://runchengxie.github.io/richard-workspace/'
for(const dir of ['', 'privacy/', 'terms/']) for(const zh of [false,true]){
  const url=base+dir+(zh?'index.zh-CN.html':'')
  test(url,()=>{
    const html=readFileSync('docs/'+dir+(zh?'index.zh-CN.html':'index.html'),'utf8')
    assert.ok(html.includes('<html lang="'+(zh?'zh-CN':'en')+'">'))
    assert.ok(html.includes('rel="canonical" href="'+url+'"'))
    assert.doesNotMatch(html,/<(?:script|iframe|form|input)\b/i)
    assert.equal((html.match(/<h1>/g)||[]).length,1)
    const targets=[...html.matchAll(/(?:src|href)="([^"]+)"/g)].map(m=>new URL(m[1],url).href)
    for(const target of targets){
      if(target.startsWith(base))assert.ok(existsSync('docs/'+target.slice(base.length)+(target.endsWith('/')?'index.html':'')),target)
      else assert.match(target,/^https:\/\/(?:github.com|docs.github.com|myaccount.google.com)\//)
    }
    assert.ok(targets.includes(base+'privacy/'+(zh?'index.zh-CN.html':'')))
    assert.ok(targets.includes(base+dir+(zh?'':'index.zh-CN.html')))
  })
}
