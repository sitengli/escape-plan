/**
 * 在数据库中确保有 Slug 列，并为无 Slug 的每一行按标题（或行 id）生成唯一 Slug。
 * 需与 sync 相同环境变量、且 Integration 具备「可更新内容」能力。
 * 使用：npm run notion:seed-slugs
 */
import 'dotenv/config'
import { Client } from '@notionhq/client'

const token = process.env.NOTION_TOKEN?.trim()
const databaseId = process.env.NOTION_DATABASE_ID?.replace(/-/g, '')?.trim()

function fail(msg) {
  console.error(msg)
  process.exit(1)
}

if (!token) fail('缺少 NOTION_TOKEN')
if (!databaseId) fail('缺少 NOTION_DATABASE_ID')

const notion = new Client({ auth: token, notionVersion: '2022-06-28' })

function richTextToPlain(rich) {
  if (!rich?.length) return ''
  return rich.map((t) => t.plain_text).join('')
}

function getTitle(props) {
  const entry = Object.entries(props).find(([, v]) => v.type === 'title')
  if (!entry) return ''
  return richTextToPlain(entry[1].title)
}

function getSlugPlain(props, slugKey) {
  const p = props[slugKey]
  if (!p) return ''
  if (p.type === 'rich_text') return richTextToPlain(p.rich_text)
  if (p.type === 'url' && p.url) return p.url.trim()
  if (p.type === 'title') return richTextToPlain(p.title)
  return ''
}

function sanitizeSlug(s) {
  return String(s || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

function findSlugPropertyKey(dbProps) {
  const candidates = ['Slug', 'slug', '路径']
  for (const name of candidates) {
    const p = dbProps[name]
    if (p?.type === 'rich_text') return name
  }
  return null
}

async function main() {
  const db = await notion.databases.retrieve({ database_id: databaseId })
  const dbProps = db.properties
  let slugKey = findSlugPropertyKey(dbProps)
  if (!slugKey) {
    await notion.databases.update({
      database_id: databaseId,
      properties: {
        Slug: { rich_text: {} },
      },
    })
    slugKey = 'Slug'
    console.log('已添加列「Slug」')
  } else {
    console.log('已有 Slug 列：', slugKey)
  }

  const rows = []
  let cursor = undefined
  do {
    const res = await notion.databases.query({
      database_id: databaseId,
      start_cursor: cursor,
      page_size: 100,
    })
    rows.push(...res.results)
    cursor = res.has_more ? res.next_cursor : undefined
  } while (cursor)

  const used = new Set()
  for (const page of rows) {
    if (!('properties' in page)) continue
    const title = getTitle(page.properties) || 'project'
    let existing = getSlugPlain(page.properties, slugKey)
    if (existing) {
      const s = sanitizeSlug(existing)
      if (s) used.add(s)
    }
  }

  let n = 0
  for (const page of rows) {
    if (!('properties' in page)) continue
    const props = page.properties
    let existing = getSlugPlain(props, slugKey)
    if (existing && sanitizeSlug(existing)) {
      continue
    }

    const title = getTitle(props) || 'project'
    let base = sanitizeSlug(title)
    if (!base) {
      const id = page.id.replace(/-/g, '')
      base = `p-${id.slice(0, 8)}`
    }
    let slug = base
    let i = 1
    while (used.has(slug)) {
      i += 1
      slug = `${base}-${i}`
    }
    used.add(slug)

    await notion.pages.update({
      page_id: page.id,
      properties: {
        [slugKey]: {
          rich_text: [{ type: 'text', text: { content: slug } }],
        },
      },
    })
    n += 1
    console.log('已写入 Slug', slug, '←', title.slice(0, 40) || page.id)
  }

  console.log('完成，共更新', n, '行')
}

main().catch((e) => {
  if (e.code === 'unauthorized' || e.code === 'object_not_found') {
    console.error('权限或 id 问题：在 Notion 集成中开启「可更新/写入内容」，并确认已连接本数据库。', e.message)
  } else {
    console.error(e)
  }
  process.exit(1)
})
