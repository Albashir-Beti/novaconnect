
import { Link } from 'react-router-dom';
import './NotFound.css';

function NotFound() {
  return (
    <main className="not-found">
      <div className="not-found-content">
        <span className="not-found-label">
          ERROR 404
        </span>

        <h1>Oops! Page not found.</h1>

        <p>
          The page you're looking for doesn't exist,
          may have been moved, or is temporarily unavailable.
        </p>

        <Link to="/" className="primary-btn">
          <span>←</span> Back to Homepage
        </Link>
      </div>

      <div className="not-found-illustration">
        <span>404</span>
        <div className="not-found-circle"></div>
      </div>
    </main>
  );
}

export default NotFound;
