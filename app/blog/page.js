import Nav from '@/components/common/nav/nav'
import Footer from '@/components/common/footer/index'
import BlogCard from '@/components/blog/BlogCard'
import style from '@/components/blog/blog.module.css'
import { BLOG_API } from '@/utils/api'

const apiLink = `${BLOG_API}/blog/`

async function getPosts() {
  try {
    const res = await fetch(apiLink, { next: { revalidate: 60 } })
    if (!res.ok) return []
    return res.json()
  } catch {
    return []
  }
}

export const metadata = {
  title: 'Blog | solveX',
  description: 'Insights, updates and stories from the solveX team.',
}

export default async function BlogPage() {
  const posts = await getPosts()

  return (
    <>
      <Nav />
      <main>
        <section className='ph'>
          <div className='hairline-grid' aria-hidden />
          <div className='width'>
            <p className='title' style={{ textAlign: 'left' }}>Our Blog</p>
            <h1 className='ph-title'>Insights &amp; <span className='hl'>updates.</span></h1>
            <p className='ph-lead'>Stories, ideas, and news from the solveX team.</p>
          </div>
        </section>
        <div className={`width ${style.listWrap}`}>
          {posts.length === 0
            ? <p className={style.empty}>No posts yet. Check back soon.</p>
            : (
              <div className={style.grid}>
                {posts.map(post => (
                  <BlogCard
                    key={post.slug}
                    slug={post.slug}
                    title={post.title}
                    excerpt={post.excerpt}
                    author={post.author}
                    published_at={post.published_at}
                    cover={post.get_cover_absolute_url} />
                ))}
              </div>
            )}
        </div>
      </main>
      <Footer />
    </>
  )
}
