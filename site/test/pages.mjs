import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,statSync} from 'node:fs'

test('the published artifact serves each catalog URL from the Pages root',()=>{
  const check = path => assert.ok(statSync('dist'+path).isFile(),path)
  check('/index.html')
  const {skills} = JSON.parse(readFileSync('dist/catalog.json','utf8'))
  assert.ok(skills.length)
  for (const {slug,docPath,download,covers} of skills) {
    assert.equal(docPath,`/documents/${slug}.json`)
    assert.equal(download,`/downloads/${slug}.zip`)
    check(docPath)
    check(download)
    for (const [theme,path] of Object.entries(covers)) {
      assert.equal(path,`/covers/${theme}/${slug}.png`)
      check(path)
    }
  }
})
