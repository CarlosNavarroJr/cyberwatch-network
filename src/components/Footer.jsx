import "./Footer.css";

const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "Latest News", href: "#latest-news" },
  { label: "Categories", href: "#categories" },
  { label: "Videos", href: "#videos" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-layout">
          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              CyberWatch<span>Network</span>
            </a>

            <p>
              Cybersecurity news, security education, and video insights in one
              place.
            </p>
          </div>

          <nav className="footer-navigation" aria-label="Footer navigation">
            <h2>Quick Links</h2>

            <ul>
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-information">
            <h2>Our Mission</h2>

            <p>
              Helping readers discover cybersecurity information from trusted
              sources.
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {currentYear} CyberWatchNetwork. All rights reserved.</p>

          <p>Independent cybersecurity news aggregation.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
