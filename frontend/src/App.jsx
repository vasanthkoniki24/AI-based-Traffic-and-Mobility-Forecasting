import { Routes,Route } from "react-router-dom";

import Sidebar from "./components/layout/Sidebar";
import TickerBar from "./components/layout/TickerBar";

import Dashboard from "./pages/Dashboard";
import Health from "./pages/Health";
import TrafficData from "./pages/TrafficData";
import RouteExplorer from "./pages/RouteExplorer";
import ModelTrainer from "./pages/ModelTrainer";
import ProphetForecast from "./pages/ProphetForecast";
import AccuracyMetrics from "./pages/AccuracyMetrics";
import AnalyticsSummary from "./pages/AnalyticsSummary";
import RouteComparison from "./pages/RouteComparison";
import PeakHours from "./pages/PeakHours";
import Alerts from "./pages/Alerts";
import Anomalies from "./pages/Anomalies";
import Heatmap from "./pages/Heatmap";
import RouteMap from "./pages/RouteMap";
import Optimization from "./pages/Optimization";
import Simulation from "./pages/Simulation";
import Tasks from "./pages/Tasks";
import Reports from "./pages/Reports";

export default function App(){

  return(
    <div className="app">

      <Sidebar />

      <div className="main">

        <Routes>

          <Route path="/" element={<Dashboard />} />
          <Route path="/health" element={<Health />} />
          <Route path="/traffic" element={<TrafficData />} />
          <Route path="/traffic/routes" element={<RouteExplorer />} />
          <Route path="/forecast/train" element={<ModelTrainer />} />
          <Route path="/forecast/prophet" element={<ProphetForecast />} />
          <Route path="/metrics" element={<AccuracyMetrics />} />
          <Route path="/analytics/summary" element={<AnalyticsSummary />} />
          <Route path="/analytics/route-comparison" element={<RouteComparison />} />
          <Route path="/analytics/peak-hours" element={<PeakHours />} />
          <Route path="/alerts" element={<Alerts />} />
          <Route path="/anomalies" element={<Anomalies />} />
          <Route path="/geospatial/heatmap" element={<Heatmap />} />
          <Route path="/geospatial/routes" element={<RouteMap />} />
          <Route path="/optimization" element={<Optimization />} />
          <Route path="/simulation" element={<Simulation />} />
          <Route path="/tasks" element={<Tasks />} />
          <Route path="/reports" element={<Reports />} />

        </Routes>

      </div>

      <TickerBar />

    </div>
  );
}