import './BlogPost.css'

const BlogPost = ({ post, onClose }) => {
  const fullContent = {
    1: {
      content: `
        <h2>The Ultimate Guide to Glowing Skin</h2>
        <p>Achieving radiant, healthy skin doesn't have to be complicated. With the right skincare routine and consistent care, you can unlock your skin's natural glow. Here are our top 10 expert-approved tips:</p>
        
        <h3>1. Double Cleanse Every Evening</h3>
        <p>Start with an oil-based cleanser to remove makeup and sunscreen, followed by a water-based cleanser to deep clean your pores. This ensures all impurities are removed without stripping your skin.</p>
        
        <h3>2. Never Skip Sunscreen</h3>
        <p>UV protection is the most important anti-aging step. Use broad-spectrum SPF 30+ daily, even indoors. Reapply every 2 hours when outdoors.</p>
        
        <h3>3. Hydrate Inside and Out</h3>
        <p>Drink at least 8 glasses of water daily and use a hydrating serum with hyaluronic acid. Well-hydrated skin appears plumper and more youthful.</p>
        
        <h3>4. Incorporate Vitamin C</h3>
        <p>A vitamin C serum in the morning helps brighten skin, fade dark spots, and protect against environmental damage. Start with 10% concentration.</p>
        
        <h3>5. Get Your Beauty Sleep</h3>
        <p>Aim for 7-9 hours of quality sleep. Your skin repairs itself overnight, so adequate rest is crucial for a healthy complexion.</p>
      `,
      tips: [
        "Use lukewarm water when cleansing",
        "Pat skin dry, don't rub",
        "Apply products to damp skin for better absorption",
        "Be consistent with your routine for 6-8 weeks to see results"
      ]
    },
    2: {
      content: `
        <h2>Why Natural Ingredients Matter</h2>
        <p>The beauty industry is experiencing a natural revolution, and for good reason. Natural ingredients offer powerful benefits without harsh chemicals that can irritate sensitive skin.</p>
        
        <h3>The Power of Plant-Based Skincare</h3>
        <p>Plants have evolved sophisticated defense mechanisms that translate beautifully to skincare. Antioxidants, vitamins, and minerals found in botanical extracts can:</p>
        <ul>
          <li>Reduce inflammation and redness</li>
          <li>Provide deep hydration</li>
          <li>Protect against environmental stressors</li>
          <li>Promote cellular renewal</li>
        </ul>
        
        <h3>Top Natural Ingredients to Look For</h3>
        <p><strong>Aloe Vera:</strong> Soothes irritation and provides lightweight moisture</p>
        <p><strong>Rosehip Oil:</strong> Rich in vitamin C and essential fatty acids for anti-aging</p>
        <p><strong>Green Tea:</strong> Powerful antioxidant that calms and protects</p>
        <p><strong>Chamomile:</strong> Gentle anti-inflammatory perfect for sensitive skin</p>
        
        <h3>Making the Switch</h3>
        <p>Transitioning to natural skincare should be gradual. Start by replacing one product at a time and patch test new ingredients.</p>
      `,
      tips: [
        "Always patch test new natural products",
        "Look for certified organic ingredients",
        "Avoid products with long ingredient lists",
        "Natural doesn't always mean gentle - some plants can be potent"
      ]
    },
    3: {
      content: `
        <h2>Summer Skincare Essentials</h2>
        <p>Summer brings unique challenges for your skin. Higher temperatures, increased humidity, and stronger UV rays require adjustments to your skincare routine.</p>
        
        <h3>Adapting Your Routine</h3>
        <p>As temperatures rise, your skin produces more oil and sweat. Here's how to adapt:</p>
        
        <h3>Morning Routine Adjustments</h3>
        <p><strong>Lightweight Cleanser:</strong> Switch to a gel or foam cleanser to remove excess oil</p>
        <p><strong>Antioxidant Serum:</strong> Vitamin C or E serums provide extra protection</p>
        <p><strong>Broad-Spectrum SPF:</strong> Minimum SPF 30, reapply every 2 hours</p>
        
        <h3>Evening Care</h3>
        <p>After sun exposure, your skin needs repair and hydration:</p>
        <ul>
          <li>Use a gentle exfoliant 2-3 times per week</li>
          <li>Apply a hydrating mask weekly</li>
          <li>Use a lightweight night moisturizer</li>
        </ul>
        
        <h3>Don't Forget These Areas</h3>
        <p>Lips, ears, feet, and hands need extra protection too. Use lip balm with SPF and don't forget to apply sunscreen to often-missed spots.</p>
      `,
      tips: [
        "Reapply sunscreen after swimming or sweating",
        "Wear protective clothing and seek shade",
        "Stay hydrated - dehydration shows on your skin",
        "Use after-sun products with aloe or hyaluronic acid"
      ]
    }
  }

  const currentPost = fullContent[post.id] || { content: post.excerpt, tips: [] }

  return (
    <div className="blog-post-modal" onClick={onClose}>
      <div className="blog-post-container" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>×</button>
        
        <div className="blog-post-header">
          <img src={post.image} alt={post.title} />
          <div className="post-meta">
            <span className="post-date">📅 {post.date}</span>
            <h1>{post.title}</h1>
          </div>
        </div>
        
        <div className="blog-post-content">
          <div dangerouslySetInnerHTML={{ __html: currentPost.content }} />
          
          {currentPost.tips.length > 0 && (
            <div className="pro-tips">
              <h3>💡 Pro Tips</h3>
              <ul>
                {currentPost.tips.map((tip, index) => (
                  <li key={index}>{tip}</li>
                ))}
              </ul>
            </div>
          )}
          
          <div className="post-footer">
            <div className="share-section">
              <h4>Share this article:</h4>
              <div className="share-buttons">
                <button className="share-btn facebook">📘 Facebook</button>
                <button className="share-btn twitter">🐦 Twitter</button>
                <button className="share-btn pinterest">📌 Pinterest</button>
              </div>
            </div>
            
            <div className="related-products">
              <h4>Recommended Products:</h4>
              <p>Try our Vitamin C Serum and Hydrating Face Cream for best results!</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BlogPost