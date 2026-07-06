import "./About.css";

const About = () => {
  return (
    <section className="about-section">
      <div className="container">
        <div className="section-title">
          <span>ABOUT US</span>
          <h2>Helping Brands Grow With Digital Solutions</h2>
          <p>
            We are a team of designers and developers who create elegant,
            user-centered websites and products for ambitious businesses.
          </p>
        </div>

        <div className="about-grid">
          <div className="about-content">
            <h3>What We Do</h3>
            <p>
              From strategy and brand expression to responsive websites and
              ongoing support, we help companies stand out online and convert
              more visitors into customers.
            </p>
            <ul>
              <li>Custom web applications and landing pages</li>
              <li>Responsive UI/UX design with strong visual branding</li>
              <li>Performance optimization and SEO-friendly code</li>
              <li>Ongoing maintenance and growth-focused consulting</li>
            </ul>
          </div>

          <div className="about-cards">
            <div className="about-card">
              <h4>Our Mission</h4>
              <p>
                Deliver beautiful digital experiences that help businesses
                grow and engage customers at every step.
              </p>
            </div>
            <div className="about-card">
              <h4>Our Vision</h4>
              <p>
                Build modern, accessible interfaces that feel fast, polished,
                and easy to use.
              </p>
            </div>
            <div className="about-card">
              <h4>Our Promise</h4>
              <p>
                Provide transparent communication, reliable delivery, and a
                collaborative process from start to finish.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;