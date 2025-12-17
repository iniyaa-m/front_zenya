import { useState } from 'react'
import { blogPosts } from '../data/products'
import BlogPost from '../components/BlogPost'
import './Blog.css'

const Blog = () => {
  const [selectedPost, setSelectedPost] = useState(null)

  return (
    <div className="blog">
      <div className="container">
        <div className="blog-header">
          <h1>Beauty Blog</h1>
          <p>Tips, tricks, and insights for your beauty journey</p>
        </div>

        <div className="blog-grid">
          {blogPosts.map(post => (
            <article key={post.id} className="blog-card">
              <div className="blog-image">
                <img src={post.image} alt={post.title} />
              </div>
              <div className="blog-content">
                <span className="blog-date">{post.date}</span>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <button 
                  className="read-more"
                  onClick={() => setSelectedPost(post)}
                >
                  Read More →
                </button>
              </div>
            </article>
          ))}
        </div>
        
        {selectedPost && (
          <BlogPost 
            post={selectedPost} 
            onClose={() => setSelectedPost(null)} 
          />
        )}
      </div>
    </div>
  )
}

export default Blog