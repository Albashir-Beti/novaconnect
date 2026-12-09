import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div>
          <h2>Nova<span>Connect</span></h2>
          <p>
            Connecting ideas, people, and opportunities
            through innovative digital solutions.
          </p>
        </div>

        <div className="footer-bottom">
          <p>
            &copy; {new Date().getFullYear()} NovaConnect.
            All rights reserved.
          </p>
          <p>Built with React and React Router.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
