import rss from '@astrojs/rss'
import { getCollection } from 'astro:content'
import type { APIContext } from 'astro'
export async function GET(context: APIContext) {
  const [posts, notes] = await Promise.all([getCollection('posts', e => !e.data.draft), getCollection('notes', e => !e.data.draft)])
  const items = [...posts, ...notes].sort((a,b)=>b.data.publishedAt.getTime()-a.data.publishedAt.getTime() || (a.collection + '/' + a.id).localeCompare(b.collection + '/' + b.id)).map(entry => ({
    title: entry.data.title, description: entry.data.description, pubDate: entry.data.publishedAt, link: '/' + entry.collection + '/' + entry.id + '/',
  }))
  return rss({ title: 'ohyusu', description: 'Writing and notes on open-source infrastructure.', site: context.site!, items })
}
