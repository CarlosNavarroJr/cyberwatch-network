import "./Newsletter.css";

function Newsletter() {
  return (
    <section
      id="newsletter"
      className="section newsletter"
      aria-labelledby="newsletter-title"
    >
      <div className="container">
        <div className="newsletter-content">
          <span className="newsletter-label">Coming Soon</span>

          <h2 id="newsletter-title" className="section-title">
            Stay Ahead of Cyber Threats
          </h2>

          <p className="newsletter-description">
            Get cybersecurity news, threat intelligence, security insights, and
            CyberWatchNetwork video updates delivered to your inbox.
          </p>

          <p className="newsletter-status">
            Our newsletter is currently in development
          </p>
        </div>
      </div>
    </section>
  );
}

export default Newsletter;
