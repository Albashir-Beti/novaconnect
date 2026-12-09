
import { Link } from 'react-router-dom';

function Home() {
  return (
    <main className="home-page">
      <section className="hero">
        <div className="hero-content">
          <span className="hero-badge">
            INNOVATION MEETS CONNECTION
          </span>

          <h1>
            Build Better Ideas.
            <span> Connect to More.</span>
          </h1>

          <p>
            NovaConnect helps businesses and individuals
            transform ideas into meaningful digital
            experiences through innovative solutions.
          </p>

          <div className="hero-actions">
            <Link to="/services" className="primary-btn">
              Explore Services →
            </Link>

            <Link to="/about" className="secondary-btn">
              Learn More
            </Link>
          </div>

          <div className="hero-stats">
            <div>
              <h3>120+</h3>
              <p>Projects Delivered</p>
            </div>

            <div>
              <h3>85+</h3>
              <p>Happy Clients</p>
            </div>

            <div>
              <h3>5+</h3>
              <p>Years Experience</p>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-card card-one">
            <span>✦</span>
            <h3>Creative Ideas</h3>
            <p>Turning imagination into reality.</p>
          </div>

          <div className="visual-card card-two">
            <span>↗</span>
            <h3>Smart Solutions</h3>
            <p>Technology that moves you forward.</p>
          </div>

          <div className="visual-circle">
            <span>N</span>
          </div>
        </div>
      </section>

      <section className="home-intro">
        <span>WELCOME TO NOVACONNECT</span>
        <h2>Everything you need to move forward.</h2>
        <p>
          We combine creativity, technology, and
          strategic thinking to help you achieve more.
        </p>
      </section>
    </main>
  );
}

export default Home;
