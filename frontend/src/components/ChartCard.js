function ChartCard({ title, children }) {
  return (
    <div className="chart-card">
      <div className="card-header">
        <h3>{title}</h3>
      </div>
      <div className="chart-area">{children}</div>
    </div>
  );
}

export default ChartCard;
