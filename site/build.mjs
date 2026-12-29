import {cpSync,existsSync,lstatSync,mkdirSync,mkdtempSync,readFileSync,renameSync,rmSync,writeFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {discover,readTree} from './git.mjs'
import {metadata,categories,order} from './metadata.mjs'
import {cover,pack,verify} from './archive.mjs'
import {documents} from './documents.mjs'
import {buildAvatars} from './avatars.mjs'

process.chdir(fileURLToPath(new URL('../',import.meta.url)))
const warn = text => console.warn('⚠ '+text)
const {skills,refs,total} = discover(warn)
if (!skills.length) throw Error('没有发现 Skill')
const previous = lstatSync('dist',{throwIfNoEntry:false})
if (previous && !previous.isDirectory()) throw Error('dist 必须为非链接目录')

// Leave the current preview and its avatar cache available until the rebuild succeeds.
const staging = mkdtempSync('.site-build-')
const dist = staging+'/dist/'
const priority = s => order.includes(s.slug) ? order.indexOf(s.slug) : order.length
function buildSkill(item) {
  const {slug,updatedAt,contributors,source} = item
  if (process.env.GITHUB_ACTIONS && !source) throw Error(`${slug} 无公开来源`)
  const files = readTree(item)
  const details = metadata(item,files,warn)
  const docPath = './documents/'+slug+'.json'
  writeFileSync(dist+docPath,JSON.stringify(documents(item,files)))
  const download = './downloads/'+slug+'.zip'
  writeFileSync(dist+download,pack(slug,files))
  const zip = readFileSync(dist+download)
  verify(zip,slug,files)
  const covers = {}
  for (const mode of ['dark','light']) {
    const image = cover(slug,mode,files,warn)
    if (!image) continue
    covers[mode] = './covers/'+mode+'/'+slug+'.png'
    writeFileSync(dist+covers[mode],image)
  }
  console.log(`${slug}: ${files.size} files, ${zip.length} B, ${updatedAt} ${contributors.join(', ')}`)
  return {slug,...details,updatedAt,contributors,source,download,covers,docPath,
    hasReadme:files.has('README.md'),files:[...files.keys()]}
}

try {
  cpSync('site/public',dist,{recursive:true,filter:path => !lstatSync(path).isSymbolicLink()})
  for (const path of ['downloads','documents','covers/dark','covers/light']) mkdirSync(dist+path,{recursive:true})
  const catalog = skills.sort((a,b)=>priority(a)-priority(b)||a.slug.localeCompare(b.slug,'en')).map(buildSkill)
  await buildAvatars(catalog,'dist',dist,warn)
  writeFileSync(dist+'catalog.json',JSON.stringify({categories,skills:catalog},null,2)+'\n')
  if (previous) renameSync('dist',staging+'/previous')
  renameSync(staging+'/dist','dist')
  console.log(`${refs} refs, ${total} directories → ${catalog.length} verified ZIPs.`)
} finally {
  if (!existsSync('dist') && existsSync(staging+'/previous')) renameSync(staging+'/previous','dist')
  rmSync(staging,{recursive:true,force:true})
}
