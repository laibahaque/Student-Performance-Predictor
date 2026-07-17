function PredictionCard({ title, description, children }) {
  return (
    <section className="card prediction-card">
      <div className="card-header">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
      <div className="card-body">{children}</div>
    </section>
  );
}

export default PredictionCard;
