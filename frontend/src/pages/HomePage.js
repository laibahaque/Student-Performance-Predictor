import { Link } from "react-router-dom";

function HomePage() {
  return (
    <section className="page hero-section">
      <div className="hero-text">
        <p className="eyebrow">Semester Project • Machine Learning</p>
        <h1>Predict student success with a smart academic analysis system.</h1>
        <p className="hero-copy">
          This application uses logistic regression, decision tree, and random forest algorithms to estimate whether a student will pass or fail.
        </p>
        <div className="hero-actions">
          <Link className="primary-btn" to="/predict">
            Start Prediction
          </Link>
          <Link className="secondary-btn" to="/dashboard">
            Open Dashboard
          </Link>
        </div>
      </div>

      <div className="hero-card card">
        <h3>Project Highlights</h3>
        <ul>
          <li>Clean professional dashboard</li>
          <li>FastAPI backend and React frontend</li>
          <li>Classification models with accuracy comparison</li>
          <li>Modern responsive UI</li>
        </ul>
      </div>
    </section>
  );
}

export default HomePage;
