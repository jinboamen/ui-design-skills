import {zipSync,unzipSync} from 'fflate'
import {safeFile} from './git.mjs'
import {PNG} from 'pngjs'
import {existsSync,readFileSync} from 'node:fs'

export function pack(slug,files) {
  const entries = Object.create(null)
  for (const [path,{data,mode}] of files) {
    if (!safeFile(path)) throw Error('不安全的包内路径')
    const binary = /\.(?:png|webp|jpg|zip|gif)$/i.test(path)
    entries[slug+'/'+path] = [data,{
      level:binary?0:9,os:3,attrs:parseInt(mode,8)*65536,
      mtime:new Date(2000,0,1)
    }]
  }
  return Buffer.from(zipSync(entries))
}

export function verify(zip,slug,files) {
  const contents = unzipSync(zip)
  if (!zip.length || !contents[slug+'/SKILL.md']?.length || Object.keys(contents).length !== files.size)
    throw Error(`${slug} 压缩包不完整`)
  for (const [path,{data}] of files) {
    const entry = contents[slug+'/'+path]
    if (!entry || !data.equals(entry)) throw Error(`${slug} 文件比对失败`)
  }
}

export function cover(slug,theme,files,warn) {
  const builtIn = new URL('covers-v9-final/'+theme+'/'+slug+'.png',import.meta.url)
  for (const candidate of [files.get('preview-'+theme+'.png')?.data,
    files.get('preview.png')?.data, existsSync(builtIn) && readFileSync(builtIn)]) {
    if (!candidate) continue
    try {
      if (candidate.length > 20000000 || candidate.readUInt32BE(16)*candidate.readUInt32BE(20)>16000000) throw Error()
      PNG.sync.read(candidate)
      return candidate
    } catch {
      warn(`${slug} · ${theme} 封面无效，尝试下一张`)
    }
  }
  warn(`${slug} · ${theme} 使用中性封面`)
  return null
}
