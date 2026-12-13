import "./About.css";

function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container about-layout">
        <div className="about-content">
          <span className="about-label">About CyberWatch Network</span>

          <h2 id="about-title" className="section-title">
            Cybersecurity News Made Accessible
          </h2>

          <p>
            CyberWatchNetwork is a developing cybersecurity news and media
            platform focused on making security information easier to discover.
          </p>

          <p>
            Our goal is to bring together trusted cybersecurity headlines,
            security guidance, and educational video content in one place.
          </p>

          <p>
            Discover reporting and guidance from established cybersecurity
            publishers.
          </p>
        </div>

        <div className="about-highlights">
          <div className="about-highlight">
            <h3>Trusted Sources</h3>
            <p>
              Discover reporting and guidance from established cybersecurity
              publishers.
            </p>
          </div>

          <div className="about-highlight">
            <h3>Security Education</h3>
            <p>
              Explore security concepts, vulnerabilities, and practical
              defensive knowledge.
            </p>
          </div>

          <div className="about-highlight">
            <h3>Video Analysis</h3>
            <p>
              Follow our plans for cybersecurity explainers and video reports.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
