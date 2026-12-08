import { BLOG_POSTS } from "@/lib/constants"
import { cms } from "@/lib/cms"

export type BlogPost = {
  title: string
  slug: string
  excerpt: string
  content: string
  category: string
  author: string
  authorRole: string
  date: string
  image: string
  readTime: string
  tags: string[]
  seoTitle?: string
  focusKeyphrase?: string
  secondaryKeywords?: string[]
  canonicalUrl?: string
  imageAltText?: string
  imageTitle?: string
  imageDescription?: string
  openGraphTitle?: string
  openGraphDescription?: string
  isCms?: boolean
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  const entries = await cms.getEntries("blog")
  const cmsPosts: BlogPost[] = entries
    .filter((entry) => entry.data.status === "published")
    .map((entry) => ({
      title: entry.title,
      slug: entry.slug,
      excerpt: entry.data.description ?? "",
      content: entry.body,
      category: entry.data.category,
      author: entry.data.author,
      authorRole: entry.data.authorRole,
      date: entry.data.date ?? "2026-12-08",
      image: entry.data.image ?? "/images/2027-fragrance-events.png",
      readTime: entry.data.readTime,
      tags: entry.data.tags,
      seoTitle: entry.data.seoTitle,
      focusKeyphrase: entry.data.focusKeyphrase,
      secondaryKeywords: entry.data.secondaryKeywords,
      canonicalUrl: entry.data.canonicalUrl,
      imageAltText: entry.data.imageAltText,
      imageTitle: entry.data.imageTitle,
      imageDescription: entry.data.imageDescription,
      openGraphTitle: entry.data.openGraphTitle,
      openGraphDescription: entry.data.openGraphDescription,
      isCms: true,
    }))

  const legacyPosts: BlogPost[] = BLOG_POSTS.map((post) => ({
    ...post,
    excerpt: post.excerpt,
    content: post.content,
    tags: [],
  }))

  return [...cmsPosts, ...legacyPosts].sort((a, b) => b.date.localeCompare(a.date))
}

export async function getBlogPost(slug: string) {
  const posts = await getBlogPosts()
  return posts.find((post) => post.slug === slug) ?? null
}
