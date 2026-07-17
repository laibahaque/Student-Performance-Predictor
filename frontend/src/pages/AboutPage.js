function AboutPage() {
  return (
    <section className="page about-page">
      <div className="card about-card">
        <h1>About the Predictive Analysis System</h1>
        <p>
          This project demonstrates a complete machine learning workflow for predicting whether a student will pass or fail using academic data.
        </p>
        <h3>What is Predictive Analysis?</h3>
        <p>
          Predictive analysis uses historical data and algorithms to estimate future outcomes. In this project, student performance data is used to forecast academic success.
        </p>
        <h3>Machine Learning</h3>
        <p>
          The project uses classification models to categorize students into Pass and Fail based on study hours, attendance, assignments, previous marks, and participation.
        </p>
        <h3>Algorithms Used</h3>
        <ul>
          <li>Logistic Regression</li>
          <li>Decision Tree</li>
          <li>Random Forest</li>
        </ul>
        <h3>Technology Stack</h3>
        <ul>
          <li>Frontend: React.js, React Router, Axios, Recharts, CSS</li>
          <li>Backend: FastAPI, Pandas, Scikit-learn, Joblib, Uvicorn</li>
        </ul>
        <h3>Workflow</h3>
        <ol>
          <li>Prepare and clean the dataset</li>
          <li>Train and compare models</li>
          <li>Save the best-performing model</li>
          <li>Expose prediction through an API</li>
          <li>Display results in a polished dashboard</li>
        </ol>
      </div>
    </section>
  );
}

export default AboutPage;
