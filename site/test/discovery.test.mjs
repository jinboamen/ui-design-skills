import test from 'node:test'
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {mkdtempSync,rmSync} from 'node:fs'
import {discover,readTree} from '../git.mjs'

// A disposable object database only. No checkout and no change to the caller's refs or index.
test('real Git discovery across directory layouts, contributors, deployment and local-only refs',t=>{
  const dir=mkdtempSync('.site-test-')
  const previous={...process.env}
  t.after(()=>{
    for (const key of ['GIT_DIR','DEFAULT_BRANCH']) {
      if (previous[key]===undefined) delete process.env[key]
      else process.env[key]=previous[key]
    }
    rmSync(dir,{recursive:true,force:true})
  })
  process.env.GIT_DIR=dir
  process.env.DEFAULT_BRANCH='stable'
  const run=(args,input,extra)=>execFileSync('git',args,{
    encoding:'utf8',input,env:{...process.env,...extra},windowsHide:true
  }).trim()
  run(['init','--bare','--quiet','--initial-branch=stable'])
  const makeTree=(name,child,type='tree')=>run(['mktree'],(type==='blob'?'100644':'040000')+' '+type+' '+child+'\t'+name+'\n')
  const skill=text=>makeTree('SKILL.md',run(['hash-object','-w','--stdin'],text),'blob')
  const commit=(tree,login,day,parent)=>{
    const date='2025-01-0'+day+'T00:00:00+00:00'
    const email=login+'@users.noreply.github.com'
    return run(['commit-tree',tree,...(parent?['-p',parent]:[]),'-m','test'],undefined,{
      GIT_AUTHOR_NAME:login,GIT_COMMITTER_NAME:login,GIT_AUTHOR_EMAIL:email,GIT_COMMITTER_EMAIL:email,
      GIT_AUTHOR_DATE:date,GIT_COMMITTER_DATE:date
    })
  }
  const ref=(name,sha)=>run(['update-ref','refs/'+name,sha])
  const old=commit(makeTree('skills',makeTree('sample',skill('outdated'))),'example-a',1)
  const one=commit(makeTree('sample',skill('one')),'example-a',2)
  const two=commit(makeTree('sample',skill('中文译文')),'example-b',3,one)
  ref('remotes/origin/stable',old)
  ref('remotes/origin/features',two)
  ref('heads/dev',two)
  ref('heads/only-here',commit(makeTree('private-test',skill('local')),'Example-A',4))
  ref('remotes/origin/gh-pages',commit(makeTree('sample',skill('must not win')),'example-b',5))
  const warnings=[]
  const {skills,refs,total}=discover(message=>warnings.push(message))
  assert.equal(refs,4)
  assert.equal(total,4)
  assert.equal(skills.length,2)
  const sample=skills.find(s=>s.slug==='sample')
  assert.equal(sample.updatedAt,'2025-01-03')
  assert.match(sample.source,/\/tree\/features\/sample$/)
  assert.deepEqual(sample.contributors,['example-a'])
  assert.deepEqual(skills.find(s=>s.slug==='private-test').contributors,['example-a'])
  assert.equal(readTree(sample).get('SKILL.md').data.toString(),'中文译文')
  assert.equal(skills.find(s=>s.slug==='private-test').source,null)
  assert.equal(warnings.length,1)
})
