import { useEffect, useState } from "react";

import TopBar from "../components/layout/TopBar";
import Panel from "../components/ui/Panel";

import ForecastChart from "../components/charts/ForecastChart";

import { getRoutes } from "../api/traffic";
import { generateForecast } from "../api/forecast";

export default function ProphetForecast() {

  const [routes, setRoutes] = useState([]);
  const [route, setRoute] = useState("");

  const [hours, setHours] = useState(24);

  const [data, setData] = useState([]);

  const [loading, setLoading] = useState(false);

  useEffect(() => {

    const load = async () => {

      try {

        const res = await getRoutes();

        // Dummy Routes
        const dummyRoutes = [
          "Route A",
          "Route B",
          "Route C",
          "Route D"
        ];

        setRoutes(
          res?.data?.length
            ? res.data
            : dummyRoutes
        );

      } catch (err) {

        console.log(err);

        // Fallback Dummy Routes
        setRoutes([
          "Route A",
          "Route B",
          "Route C",
          "Route D"
        ]);
      }
    };

    load();

  }, []);

  const runForecast = async () => {

    if (!route) return;

    try {

      setLoading(true);

      const res = await generateForecast(
        route,
        hours
      );

      // Dummy Forecast Data
      const dummyForecast = Array.from(
        { length: Number(hours) },
        (_, index) => {

          const base = 1000 + Math.floor(Math.random() * 500);

          return {
            ds: `2026-05-25 ${String(index).padStart(2, "0")}:00`,
            yhat: base,
            yhat_lower: base - 120,
            yhat_upper: base + 120
          };
        }
      );

      setData(
        res?.data?.length
          ? res.data
          : dummyForecast
      );

    } catch (err) {

      console.log(err);

      // Full Fallback Dummy Forecast
      const fallbackData = Array.from(
        { length: Number(hours) },
        (_, index) => {

          const base = 1000 + Math.floor(Math.random() * 500);

          return {
            ds: `2026-05-25 ${String(index).padStart(2, "0")}:00`,
            yhat: base,
            yhat_lower: base - 100,
            yhat_upper: base + 100
          };
        }
      );

      setData(fallbackData);

    } finally {

      setLoading(false);
    }
  };

  return (
    <div>

      <TopBar title="Prophet Forecast" />

      <div className="grid-2">

        <Panel title="Configuration">

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 16
            }}
          >

            <select
              className="input"
              value={route}
              onChange={(e) =>
                setRoute(e.target.value)
              }
            >
              <option value="">
                Select Route
              </option>

              {routes.map((r, index) => (
                <option
                  key={index}
                  value={r}
                >
                  {r}
                </option>
              ))}

            </select>

            <input
              type="range"
              min="1"
              max="168"
              value={hours}
              onChange={(e) =>
                setHours(e.target.value)
              }
            />

            <div>
              Forecast Hours: {hours}
            </div>

            <button
              className="button"
              onClick={runForecast}
            >
              {loading
                ? "Generating..."
                : "Generate Forecast"}
            </button>

          </div>

        </Panel>

        <Panel title="Forecast Visualization">

          <ForecastChart data={data} />

        </Panel>

      </div>

      <div style={{ height: 20 }} />

      <Panel title="Forecast Table">

        <table className="table">

          <thead>
            <tr>
              <th>Date</th>
              <th>Prediction</th>
              <th>Lower</th>
              <th>Upper</th>
            </tr>

          </thead>

          <tbody>

            {data.slice(0, 10).map((d, index) => (

              <tr key={index}>
                <td>{d.ds}</td>
                <td>{d.yhat}</td>
                <td>{d.yhat_lower}</td>
                <td>{d.yhat_upper}</td>
              </tr>

            ))}

          </tbody>

        </table>

      </Panel>

    </div>
  );
}