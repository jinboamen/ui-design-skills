import test from 'node:test'
import assert from 'node:assert/strict'
import {mkdtempSync,readFileSync,readdirSync,rmSync,writeFileSync} from 'node:fs'
import {join} from 'node:path'
import jpeg from 'jpeg-js'
import {PNG} from 'pngjs'
import {buildAvatars} from '../avatars.mjs'
import {avatarFailed} from '../public/avatars.js'
import {avatar} from '../public/views.js'

const picture = new PNG({width:8,height:6})
picture.data.fill(220)
const png = PNG.sync.write(picture)
const jpg = jpeg.encode(picture).data
const file = (dist,login) => join(dist,'assets','avatars',login+'.png')

function workspace(t) {
  const root = mkdtempSync('.site-test-')
  t.after(()=>rmSync(root,{recursive:true,force:true}))
  return name=>join(root,name)
}

test('one request per contributor, JPEG converted to PNG, valid avatars reused as new logins join',async t=>{
  const dir = workspace(t)
  const skills = [{contributors:['one','Test-2']},{contributors:['Test-2']},{contributors:[]}]
  const requests = []
  const request = async url=>{
    requests.push(url)
    return new Response(url.includes('Test-2')?jpg:png)
  }
  await buildAvatars(skills,dir('empty'),dir('first'),assert.fail,request)
  assert.deepEqual(requests,['https://github.com/one.png?size=96','https://github.com/Test-2.png?size=96'])
  assert.deepEqual(readFileSync(file(dir('first'),'one')),png)
  const converted = readFileSync(file(dir('first'),'Test-2'))
  const {width,height} = PNG.sync.read(converted)
  assert.deepEqual([width,height],[8,6])
  requests.length = 0
  skills.push({contributors:['new-login','one']})
  await buildAvatars(skills,dir('first'),dir('second'),assert.fail,request)
  assert.deepEqual(requests,['https://github.com/new-login.png?size=96'])
  assert.deepEqual(readFileSync(file(dir('second'),'Test-2')),converted)
  assert.deepEqual(readFileSync(file(dir('second'),'new-login')),png)
  await buildAvatars(skills,dir('second'),dir('offline'),assert.fail,assert.fail)
})

test('damaged cache is retried, broken responses and unsafe paths never get published',async t=>{
  const dir = workspace(t)
  await buildAvatars([{contributors:['repair','removed']}],dir('empty'),dir('old'),assert.fail,async()=>new Response(png))
  const broken = Buffer.from(png)
  broken[broken.length-1] ^= 1
  writeFileSync(file(dir('old'),'repair'),broken)
  const warnings = [], requests = []
  const skills = [{contributors:['repair','html','offline','missing','broken','../bad','CON']}]
  await buildAvatars(skills,dir('old'),dir('new'),message=>warnings.push(message),async url=>{
    requests.push(url)
    if (url.includes('offline')) throw Error('offline')
    if (url.includes('missing')) return new Response(png,{status:404})
    if (url.includes('html')) return new Response('<html>Bad gateway</html>',{headers:{'Content-Type':'image/png'}})
    if (url.includes('broken')) return new Response(broken)
    return new Response(png)
  })
  assert.equal(requests.length,5)
  assert.equal(warnings.length,6)
  assert.deepEqual(readdirSync(dir('new/assets/avatars')),['repair.png'])
  assert.deepEqual(readFileSync(file(dir('new'),'repair')),png)
})

test('avatars load from the site root and show initials only after the GitHub retry fails',()=>{
  for (const [login,initials] of [['new-dev','NE'],['jinboamen','JB'],['zzx2588','ZZ']]) {
    const html = avatar(login)
    assert.ok(!html.includes('>'+initials+'<'))
    assert.ok(html.includes('alt=""') && html.includes('data-login="'+login+'"'))
    const src = html.match(/src="([^"]+)"/)[1]
    assert.equal(src,'/assets/avatars/'+login+'.png')
    assert.equal(new URL(src,'https://ui-design-skills.github.io/#/skill/one').href,
      'https://ui-design-skills.github.io/assets/avatars/'+login+'.png')
    const wrapper = {textContent:''}
    const image = {dataset:{login},src,parentElement:wrapper}
    avatarFailed(image)
    assert.equal(image.src,'https://github.com/'+login+'.png?size=96')
    assert.equal(wrapper.textContent,'')
    avatarFailed(image)
    assert.equal(wrapper.textContent,initials)
    image.parentElement = null
    avatarFailed(image)
    assert.equal(image.src,'https://github.com/'+login+'.png?size=96')
  }
})
