import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <section className="page not-found-page">
      <div className="card not-found-card">
        <h1>404</h1>
        <p>The page you are looking for does not exist.</p>
        <Link className="primary-btn" to="/">
          Back to Home
        </Link>
      </div>
    </section>
  );
}

export default NotFoundPage;
