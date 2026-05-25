import { useEffect, useState } from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from "recharts";

import { getRouteComparison } from "../api/analytics";

const COLORS = [
  "#00C8FF",
  "#00E87A",
  "#FFB020",
  "#FF3B52",
  "#8B5CF6",
];

export default function RouteComparison() {
  const [data, setData] = useState([]);
  const [routes, setRoutes] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchComparison = async () => {
    try {
      const response =
        await getRouteComparison();

      const chartData =
        response?.chart_data || [];

      const routeList =
        response?.routes || [];

      setData(chartData);
      setRoutes(routeList);
    } catch (error) {
      console.error(
        "Route comparison fetch failed:",
        error
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComparison();
  }, []);

  if (loading) {
    return (
      <div className="page-container">
        <h1 className="page-title">
          Loading Route Comparison...
        </h1>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">
          Route Comparison
        </h1>

        <p className="page-subtitle">
          Compare traffic metrics across
          all routes
        </p>
      </div>

      <div className="chart-card">
        <div className="chart-header">
          Multi Route Volume Comparison
        </div>

        <div className="chart-wrapper">
          <ResponsiveContainer
            width="100%"
            height={420}
          >
            <LineChart data={data}>
              <CartesianGrid
                stroke="rgba(255,255,255,0.05)"
              />

              <XAxis dataKey="time" />

              <YAxis />

              <Tooltip />

              <Legend />

              {routes.map(
                (route, index) => (
                  <Line
                    key={route}
                    type="monotone"
                    dataKey={route}
                    stroke={
                      COLORS[
                        index %
                          COLORS.length
                      ]
                    }
                    strokeWidth={2}
                    dot={false}
                  />
                )
              )}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="comparison-table-card">
        <table className="comparison-table">
          <thead>
            <tr>
              <th>Route</th>
              <th>Avg Volume</th>
              <th>Peak Volume</th>
              <th>Peak Time</th>
              <th>Avg Speed</th>
              <th>Congestion</th>
            </tr>
          </thead>

          <tbody>
            {(data || []).map(
              (row, index) => (
                <tr key={index}>
                  <td>
                    {row.route ||
                      `Route-${index + 1}`}
                  </td>

                  <td>
                    {row.avg_volume ||
                      "-"}
                  </td>

                  <td>
                    {row.peak_volume ||
                      "-"}
                  </td>

                  <td>
                    {row.peak_time ||
                      "-"}
                  </td>

                  <td>
                    {row.avg_speed ||
                      "-"}
                  </td>

                  <td>
                    <span
                      className={`congestion-pill ${
                        (
                          row.congestion_level ||
                          "low").toLowerCase()
                      }`}
                    >
                      {row.congestion_level ||
                        "LOW"}
                    </span>
                  </td>
                </tr>
              )
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}