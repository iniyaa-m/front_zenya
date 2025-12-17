import './About.css'

const About = () => {
  return (
    <div className="about">
      <div className="container">
        <div className="about-hero">
          <h1>About Our Brand</h1>
          <p>Committed to natural beauty and sustainable practices</p>
        </div>

        <div className="about-content">
          <div className="story-section">
            <div className="story-text">
              <h2>Our Story</h2>
              <p>
                Founded with a passion for natural beauty, our brand has been 
                dedicated to creating premium cosmetics that enhance your natural 
                radiance while caring for your skin.
              </p>
              <p>
                We believe that beauty should be accessible, sustainable, and 
                kind to both your skin and the environment. That's why we use 
                only the finest natural ingredients in our formulations.
              </p>
            </div>
            <div className="story-image">
              <img src="https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=600&h=400&fit=crop" alt="Our Story" />
            </div>
          </div>

          <div className="values-section">
            <h2>Our Values</h2>
            <div className="values-grid">
              <div className="value-card">
                <h3>Natural Ingredients</h3>
                <p>We source the finest organic and natural ingredients from around the world.</p>
              </div>
              <div className="value-card">
                <h3>Skin-Friendly</h3>
                <p>All our products are dermatologically tested and suitable for sensitive skin.</p>
              </div>
              <div className="value-card">
                <h3>Cruelty-Free</h3>
                <p>We never test on animals and are committed to ethical beauty practices.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About