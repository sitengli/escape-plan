/**
 * 按 Slug 为每行填写「时间 / Year」等列（与 config.js 中本地项目 year 一致）。
 * 会识别列类型：rich_text、date、number。
 */
import 'dotenv/config'
import { Client } from '@notionhq/client'

const token = process.env.NOTION_TOKEN?.trim()
const databaseId = process.env.NOTION_DATABASE_ID?.replace(/-/g, '')?.trim()

/** Slug → 展示用时间字符串 */
const SLUG_YEAR = {
  'lark-survey': '2024',
  'lark-query': '2024',
  'lark-portal': '2024',
  'lark-automation': '2024',
  'docs-ai-native': '2025',
}

function fail(m) {
  console.error(m)
  process.exit(1)
}
if (!token) fail('缺少 NOTION_TOKEN')
if (!databaseId) fail('缺少 NOTION_DATABASE_ID')

const notion = new Client({ auth: token, notionVersion: '2022-06-28' })

function getSlugPlain(props, key) {
  const p = props[key]
  if (p?.type === 'rich_text') return p.rich_text?.map((t) => t.plain_text).join('') ?? ''
  return ''
}

function findTitleKey(props) {
  for (const [k, v] of Object.entries(props)) {
    if (v.type === 'title') return k
  }
  return null
}

function findSlugKey(props) {
  for (const k of ['Slug', '路径', 'slug']) {
    if (props[k]?.type === 'rich_text') return k
  }
  return null
}

function findYearMeta(props) {
  const tryNames = ['时间', 'Year', 'year', '日期', 'Date', 'date', 'Time']
  for (const n of tryNames) {
    const p = props[n]
    if (!p) continue
    if (p.type === 'title') continue
    return { key: n, type: p.type }
  }
  return null
}

function yearPayload(meta, yearStr) {
  const s = String(yearStr).trim()
  if (meta.type === 'rich_text') {
    return { [meta.key]: { rich_text: [{ type: 'text', text: { content: s } }] } }
  }
  if (meta.type === 'date') {
    const m = s.match(/(\d{4})/)
    const y = m ? m[1] : '2024'
    return { [meta.key]: { date: { start: `${y}-01-01` } } }
  }
  if (meta.type === 'number') {
    const m = s.match(/(\d{4})/)
    const n = m ? parseInt(m[1], 10) : 2024
    return { [meta.key]: { number: n } }
  }
  if (meta.type === 'select') {
    return { [meta.key]: { select: { name: s } } }
  }
  return null
}

async function main() {
  const db = await notion.databases.retrieve({ database_id: databaseId })
  let yearMeta = findYearMeta(db.properties)
  if (!yearMeta) {
    await notion.databases.update({
      database_id: databaseId,
      properties: {
        时间: { rich_text: {} },
      },
    })
    yearMeta = { key: '时间', type: 'rich_text' }
    console.log('已添加列「时间」')
  } else {
    console.log('使用列「' + yearMeta.key + '」类型=' + yearMeta.type)
  }

  const titleKey = findTitleKey(db.properties)
  const slugKey = findSlugKey(db.properties) || 'Slug'

  const rows = []
  let cur = undefined
  do {
    const q = await notion.databases.query({ database_id: databaseId, page_size: 100, start_cursor: cur })
    rows.push(...q.results)
    cur = q.has_more ? q.next_cursor : undefined
  } while (cur)

  let n = 0
  for (const page of rows) {
    if (!('properties' in page)) continue
    const props = page.properties
    const slug = (getSlugPlain(props, slugKey) || '')
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, '-')
      .replace(/^-+|-+$/g, '')
    const year = SLUG_YEAR[slug]
    if (!year) {
      console.log('无映射，跳过', slug || page.id)
      continue
    }
    const part = yearPayload(yearMeta, year)
    if (!part) {
      console.warn('列类型暂不支持，跳过', yearMeta)
      break
    }
    await notion.pages.update({ page_id: page.id, properties: part })
    const title = titleKey
      ? props[titleKey]?.type === 'title'
        ? props[titleKey].title?.[0]?.plain_text ?? ''
        : ''
      : ''
    n += 1
    console.log('已填时间', year, '←', slug, title && `(${title})`)
  }
  console.log('完成，已更新', n, '行')
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
