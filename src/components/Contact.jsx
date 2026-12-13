import "./Contact.css";

function Contact() {
  return (
    <section
      id="contact"
      className="section contact"
      aria-labelledby="contact-title"
    >
      <div className="container contact-content">
        <h2 id="contact-title" className="section-title">
          Get in Touch
        </h2>

        <p className="section-description">
          Have feedback, questions, or cybersecurity story suggestions?
        </p>

        <p className="contact-notice">
          We're preparing our official contact channels. Contact information
          will be available soon.
        </p>
      </div>
    </section>
  );
}

export default Contact;
