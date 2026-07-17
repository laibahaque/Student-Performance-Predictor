function StatisticsCard({ title, value, subtitle }) {
  return (
    <div className="stats-card">
      <p>{title}</p>
      <h3>{value}</h3>
      <span>{subtitle}</span>
    </div>
  );
}

export default StatisticsCard;
