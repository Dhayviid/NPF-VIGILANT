import { LuArrowRight, LuArrowUpRight } from 'react-icons/lu'

const recentPosts = [
  {
    author: 'Olivia Rhyne',
    date: '20 Jan 2022',
    title: 'UX review presentations',
    text: 'How do you create compelling presentations that wow your colleagues and impress your managers?',
    tags: ['Design', 'Research', 'Presentation'],
  },
  {
    author: 'Phoenix Baker',
    date: '19 Jan 2022',
    title: 'Migrating to Linear 101',
    text: 'Linear helps streamline software projects, sprints, tasks, and bug tracking. Here’s how to get...',
    tags: ['Design', 'Research'],
  },
  {
    author: 'Lana Steiner',
    date: '18 Jan 2022',
    title: 'Building your API Stack',
    text: 'The rise of RESTful APIs has been met by a rise in tools for creating, testing, and manag...',
    tags: ['Design', 'Research'],
  },
]

const blogPosts = [
  {
    author: 'Alec Whitten',
    date: '17 Jan 2022',
    title: 'Bill Walsh leadership lessons',
    text: 'Like to know the secrets of transforming a 2-14 team into a 3A Super Bowl winning Dynasty?',
    tags: ['Leadership', 'Management'],
  },
  {
    author: 'Demi Wilkinson',
    date: '16 Jan 2022',
    title: 'PM mental models',
    text: 'Mental models are simple expressions of complex processes or relationships.',
    tags: ['Product', 'Research', 'Frameworks'],
  },
  {
    author: 'Candice Wu',
    date: '15 Jan 2022',
    title: 'What is Wireframing?',
    text: 'Introduction to Wireframing and its Principles. Learn from the best in the industry.',
    tags: ['Design', 'Research'],
  },
  {
    author: 'Natali Craig',
    date: '14 Jan 2022',
    title: 'How collaboration makes us better designers',
    text: 'Collaboration can make our teams stronger, and our individual designs better.',
    tags: ['Design', 'Research'],
  },
  {
    author: 'Drew Cano',
    date: '13 Jan 2022',
    title: 'Our top 10 Javascript frameworks to use',
    text: 'JavaScript frameworks make development easy with extensive features and functionalities.',
    tags: ['Software Development', 'Tools', 'SaaS'],
  },
  {
    author: 'Orlando Diggs',
    date: '12 Jan 2022',
    title: 'Podcast: Creating a better CX Community',
    text: 'Starting a community doesn’t need to be complicated, but how do you get started?',
    tags: ['Podcasts', 'Customer Success'],
  },
]

function ImageSlot({ label, className }: { label: string; className: string }) {
  return <div className={className} role="img" aria-label={`${label} image not supplied`} />
}

function Tags({ tags }: { tags: string[] }) {
  return (
    <div className="blog-tags">
      {tags.map((tag) => (
        <span key={tag}>{tag}</span>
      ))}
    </div>
  )
}

export function BlogPage() {
  const [mainPost, ...sidePosts] = recentPosts

  return (
    <>
      <section className="blog-intro">
        <p className="page-eyebrow">Our blog</p>
        <h1>Stories and interviews</h1>
        <p>Learn about new product features, the latest in technology, solutions, and updates.</p>
      </section>

      <section className="section-shell blog-content">
        <h2 className="blog-section-title">Recent blog posts</h2>
        <div className="recent-posts">
          <article className="recent-feature">
            <ImageSlot label={mainPost.title} className="blog-image blog-image-feature" />
            <div className="blog-byline">{mainPost.author} • {mainPost.date}</div>
            <h3>{mainPost.title}<LuArrowUpRight aria-hidden="true" /></h3>
            <p>{mainPost.text}</p>
            <Tags tags={mainPost.tags} />
          </article>
          <div className="recent-side-list">
            {sidePosts.map((post) => (
              <article className="recent-side-post" key={post.title}>
                <ImageSlot label={post.title} className="blog-image blog-image-side" />
                <div className="recent-side-copy">
                  <div className="blog-byline">{post.author} • {post.date}</div>
                  <h3>{post.title}</h3>
                  <p>{post.text}</p>
                  <Tags tags={post.tags} />
                </div>
              </article>
            ))}
          </div>
        </div>

        <h2 className="blog-section-title all-posts-title" id="blog-posts">
          All blog posts
        </h2>
        <div className="blog-grid">
          {blogPosts.map((post) => (
            <article className="blog-card" key={post.title}>
              <ImageSlot label={post.title} className="blog-image blog-image-card" />
              <div className="blog-byline">{post.author} • {post.date}</div>
              <h3>{post.title}<LuArrowUpRight aria-hidden="true" /></h3>
              <p>{post.text}</p>
              <Tags tags={post.tags} />
            </article>
          ))}
        </div>

        <nav className="blog-pagination" aria-label="Blog pages">
          <button type="button" disabled>
            <LuArrowRight className="pagination-previous" aria-hidden="true" /> Previous
          </button>
          <div className="pagination-pages" aria-label="Page 1 of 10">
            <span className="current-page" aria-current="page">1</span>
            <span>2</span>
            <span>3</span>
            <span aria-hidden="true">...</span>
            <span>8</span>
            <span>9</span>
            <span>10</span>
          </div>
          <button type="button" disabled>
            Next <LuArrowRight aria-hidden="true" />
          </button>
        </nav>
      </section>
    </>
  )
}
