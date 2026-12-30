import test from 'node:test'
import assert from 'node:assert/strict'
import {discover,readTree,repo,repoName} from '../git.mjs'
import {metadata,skillDocument} from '../metadata.mjs'
import {documents,renderMarkdown} from '../documents.mjs'
import {cli,installation,instruction} from '../public/views.js'

test('every selected tree supplies the complete documents, natural brief and exact CLI command',()=>{
  for (const skill of discover(()=>{}).skills) {
    const files = readTree(skill)
    const docs = documents(skill,files)
    const source = files.get('SKILL.md').data.toString('utf8').replace(/^\uFEFF/,'')
    assert.equal(docs.skill.markdown,source.replace(/^---[^\S\r\n]*\r?\n[\s\S]*?\r?\n---[^\S\r\n]*(?:\r?\n|$)/,''),skill.slug)
    const readme = files.get('README.md')?.data.toString('utf8')
    assert.equal(docs.readme?.markdown,readme?.replace(/\bjinboamen\/ui-design-skills(?![\w.-])/g,repoName),skill.slug)
    if (docs.readme) assert.doesNotMatch(docs.readme.html,/\bjinboamen\/ui-design-skills(?![\w.-])/)
    for (const doc of Object.values(docs)) assert.ok(doc.html.includes('<'),skill.slug)
    const {brief} = metadata(skill,files,()=>{})
    assert.equal(typeof brief,'string')
    assert.doesNotMatch(brief,/[\r\n]/)
    if (skill.source) {
      assert.ok(skill.source.startsWith(repo+'/tree/'))
      assert.ok(instruction(skill).includes(skill.source))
      const display = installation(skill,'cli').match(/<code>([\s\S]*?)<\/code>/)[1]
      assert.equal(display,cli(skill))
      assert.equal(display,`npx skills add ${skill.source} --skill ${skill.slug}`)
    }
  }
})

test('frontmatter removal preserves body line endings, fences and trailing whitespace',()=>{
  const body = '\r\n# Title\r\n---\r\nA paragraph.  \r\n'
  const files = new Map([['SKILL.md',{data:Buffer.from('\uFEFF---\r\nname: example\r\n---\r\n'+body)}]])
  assert.equal(skillDocument(files).body,body)
})

test('Markdown formats structure, escapes source HTML, and validates destinations against the selected commit',()=>{
  const context = {filename:'README.md',origin:{path:'skills/demo',sha:'abc123'},
    paths:new Map([['skills/demo/README.md','blob'],['README.md','blob'],['skills/demo/assets/示例 图.png','blob'],['skills/demo/assets','tree']])}
  const source = [
    '# 标题','', '- 第一项','', '> 引用','', '| A | B |','| --- | --- |','| 一 | 二 |','',
    '`inline`','', '```js','const example = 1','```','', '<aside>原样文本</aside>','',
    '[根文档](../../README.md#read) [目录](assets/) [本节](#标题) [未知文件](missing.md)',
    '![预览](assets/示例%20图.png) [禁用链接](javascript:void) [未知协议](file:example) [外部](https://example.org)',
    '![远端图片](https://example.org/picture.png)'
  ].join('\n')
  const html = renderMarkdown(source,context)
  for (const tag of ['h1','ul','blockquote','table','code','pre','img']) assert.match(html,new RegExp('<'+tag+'\\b'))
  assert.ok(html.includes('&lt;aside&gt;') && !html.includes('<aside>'))
  for (const target of ['blob/abc123/README.md#read','tree/abc123/skills/demo/assets','blob/abc123/skills/demo/README.md#标题',
    'raw.githubusercontent.com/ui-design-skills/ui-design-skills.github.io/abc123/skills/demo/assets/'+encodeURIComponent('示例 图.png')])
    assert.ok(html.includes(target),target)
  assert.doesNotMatch(html,/(?:href|src)="(?:javascript:|file:|[^"]*missing\.md)/)
  assert.ok(!html.includes('src="https://example.org'))
  assert.ok(renderMarkdown('[文档](README.md)',{...context,origin:null}).includes('文档</p>'))
})
