import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {parse} from 'yaml'
import {PNG} from 'pngjs'
import {selectWinner,safeFile,slugOK,repo} from '../git.mjs'
import {metadata,categories} from '../metadata.mjs'
import {cover,pack,verify} from '../archive.mjs'
import {home,detail,instruction,cli} from '../public/views.js'

const file = text => ({data:Buffer.from(text),mode:'100644'})
const fixture = source => new Map([['SKILL.md',file(source)]])
const candidate = (branch,time,tree,remote='origin') => ({
  path:'skills/example',branch,time,tree,remote,primary:branch==='default'
})

test('newer directory wins, with tie break by default and a real source for local mirrors',()=>{
  const main = candidate('default',10,'A')
  const other = candidate('other',10,'B')
  const newer = candidate('newer',11,'B')
  const local = candidate('local',12,'B',null)
  assert.equal(selectWinner([other,main]).origin.branch,'default')
  assert.equal(selectWinner([main,newer]).origin.branch,'newer')
  assert.equal(selectWinner([main,newer,local]).origin.branch,'newer')
  assert.equal(selectWinner([main,local]).origin,undefined)
})

test('untrusted paths cannot escape archive root or use reserved file names',()=>{
  for(const name of ['','CON','/abs','..','a/../b','a\\b','foo:bar','.git/config','a/','a/.env','a/__proto__','some/aux.png','dir/too.'])
    assert.ok(!safeFile(name),name)
  assert.ok(safeFile('assets/封面 1.png'))
  assert.ok(!slugOK.test('-danger'))
  assert.ok(!slugOK.test('a/b'))
})

test('frontmatter and Markdown section fallbacks, multiline YAML and escaped text',()=>{
  const files = fixture('---\nname: example\ndescription: >\n  Figma 布局\n  两端复用\nmetadata:\n  version: 2.0.1\ndependencies: [Figma, Pencil]\n---\n# 示例\n\n## 输入\n原型\n\n## 输出\n页面\n\n## 调用口令示例\n使用 $example\n\n## 适用场景\n网页制作')
  const result = metadata({slug:'example'},files,assert.fail)
  assert.equal(result.release,'v2.0.1')
  assert.equal(result.title,'示例')
  assert.equal(result.category,categories[1])
  assert.equal(result.input,'原型')
  assert.equal(result.output,'页面')
  assert.equal(result.scenario,'网页制作')
  assert.equal(result.promptExample,'使用 $example')
  assert.equal(result.deps,'Figma、Pencil')
  assert.equal(result.desc,'Figma 布局 两端复用')
})

test('bad YAML warns and falls back without evaluating scripts or rendering HTML',()=>{
  const warnings=[]
  const fields=metadata({slug:'example'},fixture('---\ntitle: [\n---\n# <script>bad()</script>\n\n正文'),w=>warnings.push(w))
  assert.ok(warnings.length)
  assert.equal(fields.desc,'正文')
  const s={...fields,contributors:['alice','bob'],source:'https://github.com/owner/repo/tree/ref/example',
    covers:{},slug:'example',files:['SKILL.md','<img>'],download:'/downloads/example.zip'}
  const html=home({skills:[s],categories},{cat:0,login:'bob',query:''})+detail(s,categories)
  assert.ok(!html.includes('<script>')&&!html.includes('<img>'))
  assert.ok(html.includes('class="card"')&&html.includes('github.com/bob')&&html.includes('fallback'))
  assert.ok(html.includes('href="/#/skill/example"')&&html.includes('href="/downloads/example.zip"'))
  assert.ok([cli(s),instruction(s)].every(text=>text.includes(s.source)))
})

test('ZIP has a single root, preserves binary contents and detects missing files',()=>{
  const files=fixture('hello')
  files.set('assets/图二.png',file([0,1,2,255]))
  const bytes=pack('example',files)
  verify(bytes,'example',files)
  assert.deepEqual(pack('example',files),bytes)
  assert.throws(()=>verify(bytes,'example',fixture('hello')))
  files.set('assets/图二.png',file([0,1,3,255]))
  assert.throws(()=>verify(bytes,'example',files))
  files.set('../outside',file('bad'))
  assert.throws(()=>pack('example',files))
})

test('theme preview overrides shared, broken image warns and falls back',()=>{
  const picture = new PNG({width:2,height:2})
  picture.data.fill(255)
  const one = PNG.sync.write(picture)
  picture.data.fill(0)
  const two = PNG.sync.write(picture)
  const files=new Map([['preview-dark.png',file(one)],['preview.png',file(two)]])
  assert.deepEqual(cover('example','dark',files,assert.fail),one)
  assert.deepEqual(cover('example','light',files,assert.fail),two)
  const warnings=[]
  assert.equal(cover('example','dark',new Map([['preview.png',file('bad')]]),w=>warnings.push(w)),null)
  assert.equal(warnings.length,2)
  assert.ok(cover('v1-activity-page','dark',new Map(),assert.fail))
})

test('Pages entry links to the organization repository and root routes',()=>{
  const html=readFileSync('site/public/index.html','utf8')
  assert.equal(repo,'https://github.com/ui-design-skills/ui-design-skills.github.io')
  assert.ok(html.includes(`id="github" href="${repo}"`))
  assert.ok(html.split('<template id="guide">')[1].includes(`href="${repo}"`))
  for (const path of ['/#/','/#/guide','/mark.svg','/site.css','/theme.css','/app.js'])
    assert.ok(html.includes(`="${path}"`),path)
})

test('Pages workflow dispatch and branch coverage, no write access during build',()=>{
  const workflow=parse(readFileSync('.github/workflows/deploy-pages.yml','utf8'))
  assert.ok('workflow_dispatch' in workflow.on)
  assert.deepEqual(workflow.on.push,{'branches-ignore':['gh-pages']})
  assert.deepEqual(workflow.permissions,{contents:'read'})
  assert.equal(workflow.jobs.build.steps[0].with['fetch-depth'],0)
  assert.equal(workflow.jobs.build.steps.at(-1).with.path,'./dist')
  assert.equal(workflow.jobs.deploy.environment.name,'github-pages')
})
