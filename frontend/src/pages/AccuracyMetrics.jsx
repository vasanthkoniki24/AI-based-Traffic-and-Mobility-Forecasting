import { useEffect, useState } from "react";

import TopBar from "../components/layout/TopBar";

import KPITile from "../components/ui/KPITile";
import Panel from "../components/ui/Panel";

import ComparisonBars from "../components/charts/ComparisonBars";

import { getForecastAccuracy } from "../api/metrics";

export default function AccuracyMetrics() {

  const [metrics, setMetrics] = useState({});

  useEffect(() => {

    const load = async () => {

      try {

        const res = await getForecastAccuracy();

        // Dummy Metrics Data
        const dummyMetrics = {
          mae: 12.5,
          rmse: 18.7,
          mape: 4.2,
          prophet: 92,
          arima: 85,
          lstm: 96
        };

        setMetrics(
          Object.keys(res?.data || {}).length
            ? res.data
            : dummyMetrics
        );

      } catch (err) {

        console.log(err);

        // Full Fallback Dummy Data
        setMetrics({
          mae: 12.5,
          rmse: 18.7,
          mape: 4.2,
          prophet: 92,
          arima: 85,
          lstm: 96
        });
      }
    };

    load();

  }, []);

  const chartData = [
    {
      model: "Prophet",
      accuracy: metrics.prophet || 0
    },
    {
      model: "ARIMA",
      accuracy: metrics.arima || 0
    },
    {
      model: "LSTM",
      accuracy: metrics.lstm || 0
    }
  ];

  return (
    <div>

      <TopBar title="Forecast Accuracy Metrics" />

      <div className="grid-3">

        <KPITile
          value={metrics.mae || 0}
          label="MAE"
          endpoint="/metrics/forecast-accuracy"
        />

        <KPITile
          value={metrics.rmse || 0}
          label="RMSE"
          endpoint="/metrics/forecast-accuracy"
          color="var(--accent-green)"
        />

        <KPITile
          value={metrics.mape || 0}
          label="MAPE"
          endpoint="/metrics/forecast-accuracy"
          color="var(--accent-amber)"
        />

      </div>

      <div style={{ height: 20 }} />

      <Panel title="Model Comparison">

        <ComparisonBars data={chartData} />

      </Panel>

    </div>
  );
}