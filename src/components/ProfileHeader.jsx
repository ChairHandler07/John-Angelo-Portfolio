export default function ProfileHeader() {
  return (
    <header className="hero-section">
      <div className="hero-image">
        <img src="/Formal.png" alt="John Angelo Concepcion" />
      </div>
      <div className="hero-content">
        <div className="hero-top">
          <h1 className="hero-name">
            John Angelo Concepcion
          </h1>
          <p className="hero-location">
            <i className="fa-solid fa-location-dot"></i> Manila, Philippines
          </p>
          <p className="hero-title">Computer Engineering Graduate &middot; Software Developer</p>
        </div>
        <p className="hero-bio">
          A Computer Engineering graduate with hands-on project experience in web development, backend integration, embedded systems, and IoT. Interested in building reliable software applications and practical technology solutions.
        </p>
        <div className="hero-actions">
          <a href="mailto:johnangeloconcepcion8@gmail.com" className="btn-primary">
            <i className="fa-regular fa-envelope"></i> Email
          </a>
          <a
            href="https://www.linkedin.com/in/john-angelo-concepcion-09051b381"
            target="_blank"
            rel="noreferrer"
            className="btn-secondary"
          >
            <i className="fa-brands fa-linkedin"></i> LinkedIn
          </a>
        </div>
      </div>
    </header>
  );
}
