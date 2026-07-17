import { useEffect, useState } from "react";
import { Bar, BarChart, CartesianGrid, Cell, Legend, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import ChartCard from "../components/ChartCard";
import Sidebar from "../components/Sidebar";
import StatisticsCard from "../components/StatisticsCard";
import { getModelInfo } from "../services/api";

function DashboardPage() {
  const [modelInfo, setModelInfo] = useState(null);

  useEffect(() => {
    getModelInfo()
      .then((response) => setModelInfo(response.data))
      .catch(() => setModelInfo(null));
  }, []);

  const attendanceData = [
    { name: "Low", value: 22 },
    { name: "Medium", value: 38 },
    { name: "High", value: 40 },
  ];

  const monthlyTrend = [
    { name: "Jan", pass: 45, fail: 12 },
    { name: "Feb", pass: 50, fail: 10 },
    { name: "Mar", pass: 58, fail: 8 },
    { name: "Apr", pass: 62, fail: 7 },
    { name: "May", pass: 69, fail: 6 },
  ];

  const pieColors = ["#2563EB", "#93C5FD", "#1D4ED8"];

  return (
    <section className="page dashboard-page">
      <div className="dashboard-layout">
        <Sidebar />
        <div className="dashboard-content">
          <div className="stats-grid">
            <StatisticsCard title="Dataset Records" value="500" subtitle="Synthetic academic records" />
            <StatisticsCard title="Best Model" value={modelInfo?.model_name || "Loading..."} subtitle="Selected by accuracy" />
            <StatisticsCard title="Accuracy" value={modelInfo ? `${(modelInfo.accuracy * 100).toFixed(1)}%` : "Loading..."} subtitle="Model performance" />
            <StatisticsCard title="Prediction Count" value="120" subtitle="Dummy dashboard values" />
          </div>

          <div className="chart-grid">
            <ChartCard title="Performance by Participation">
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={attendanceData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="value" fill="#2563EB" />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard title="Result Distribution">
              <ResponsiveContainer width="100%" height={260}>
                <PieChart>
                  <Pie data={attendanceData} dataKey="value" nameKey="name" outerRadius={80} fill="#2563EB">
                    {attendanceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={pieColors[index % pieColors.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard title="Histogram of Student Activity">
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={attendanceData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#1D4ED8" />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard title="Monthly Performance Trend">
              <ResponsiveContainer width="100%" height={260}>
                <LineChart data={monthlyTrend}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="pass" stroke="#2563EB" />
                  <Line type="monotone" dataKey="fail" stroke="#93C5FD" />
                </LineChart>
              </ResponsiveContainer>
            </ChartCard>
          </div>

          <div className="table-card card">
            <h3>Recent Predictions</h3>
            <table>
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Result</th>
                  <th>Confidence</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Aisha</td>
                  <td>Pass</td>
                  <td>94%</td>
                  <td>2026-07-17</td>
                </tr>
                <tr>
                  <td>Farhan</td>
                  <td>Fail</td>
                  <td>87%</td>
                  <td>2026-07-16</td>
                </tr>
                <tr>
                  <td>Zara</td>
                  <td>Pass</td>
                  <td>91%</td>
                  <td>2026-07-15</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

export default DashboardPage;
