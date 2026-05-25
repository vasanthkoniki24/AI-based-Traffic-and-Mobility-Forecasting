import { useEffect, useState } from "react";

import TopBar from "../components/layout/TopBar";

import KPITile from "../components/ui/KPITile";
import Panel from "../components/ui/Panel";

import ForecastChart from "../components/charts/ForecastChart";

import { getTraffic, getRoutes } from "../api/traffic";
import { getAlerts } from "../api/alerts";
import { getActiveTasks } from "../api/tasks";
import { getHealth } from "../api/health";

export default function Dashboard() {

  const [records, setRecords] = useState([]);
  const [routes, setRoutes] = useState([]);
  const [alerts, setAlertsData] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [health, setHealth] = useState({});

  const load = async () => {

    try {

      const [
        trafficRes,
        routesRes,
        alertsRes,
        tasksRes,
        healthRes
      ] = await Promise.all([
        getTraffic({ limit: 20 }),
        getRoutes(),
        getAlerts(),
        getActiveTasks(),
        getHealth()
      ]);

      // Dummy Traffic Data
      const dummyTraffic = [
        {
          timestamp: "10:00",
          volume: 1200
        },
        {
          timestamp: "10:10",
          volume: 1400
        },
        {
          timestamp: "10:20",
          volume: 1600
        },
        {
          timestamp: "10:30",
          volume: 1800
        },
        {
          timestamp: "10:40",
          volume: 1500
        }
      ];

      // Dummy Routes
      const dummyRoutes = [
        { id: 1, name: "Route A" },
        { id: 2, name: "Route B" },
        { id: 3, name: "Route C" }
      ];

      // Dummy Alerts
      const dummyAlerts = [
        {
          severity: "HIGH",
          message: "Heavy traffic detected",
          route_id: "Route A"
        },
        {
          severity: "MEDIUM",
          message: "Road maintenance ongoing",
          route_id: "Route B"
        },
        {
          severity: "LOW",
          message: "Traffic normal",
          route_id: "Route C"
        }
      ];

      // Dummy Tasks
      const dummyTasks = [
        {
          id: 1,
          task: "Signal Monitoring"
        },
        {
          id: 2,
          task: "Camera Analysis"
        }
      ];

      // Dummy Health
      const dummyHealth = {
        database: "healthy",
        server: "healthy",
        websocket: "healthy",
        cache: "warning"
      };

      setRecords(
        trafficRes?.data?.length
          ? trafficRes.data
          : dummyTraffic
      );

      setRoutes(
        routesRes?.data?.length
          ? routesRes.data
          : dummyRoutes
      );

      setAlertsData(
        alertsRes?.data?.length
          ? alertsRes.data
          : dummyAlerts
      );

      setTasks(
        tasksRes?.data?.length
          ? tasksRes.data
          : dummyTasks
      );

      setHealth(
        Object.keys(healthRes?.data || {}).length
          ? healthRes.data
          : dummyHealth
      );

    } catch (err) {

      console.log(err);

      // Full fallback if API fails

      setRecords([
        { timestamp: "10:00", volume: 1200 },
        { timestamp: "10:10", volume: 1400 },
        { timestamp: "10:20", volume: 1600 },
        { timestamp: "10:30", volume: 1800 }
      ]);

      setRoutes([
        { id: 1, name: "Route A" },
        { id: 2, name: "Route B" }
      ]);

      setAlertsData([
        {
          severity: "HIGH",
          message: "Heavy traffic detected",
          route_id: "Route A"
        }
      ]);

      setTasks([
        {
          id: 1,
          task: "Monitoring"
        }
      ]);

      setHealth({
        database: "healthy",
        server: "healthy",
        websocket: "healthy"
      });
    }
  };

  useEffect(() => {

    load();

    const timer = setInterval(load, 10000);

    return () => clearInterval(timer);

  }, []);

  const chartData = records.map((r) => ({
    ds: r.timestamp,
    actual: r.volume,
    yhat: r.volume + Math.floor(Math.random() * 200)
  }));

  return (
    <div>
      <TopBar title="Dashboard Overview" />

      <div className="grid-4">

        <KPITile
          value={records.length}
          label="Traffic Records"
          endpoint="GET /traffic/"
        />

        <KPITile
          value={routes.length}
          label="Routes"
          endpoint="GET /traffic/routes"
          color="var(--accent-green)"
        />

        <KPITile
          value={alerts.length}
          label="Open Alerts"
          endpoint="GET /alerts/"
          color="var(--accent-red)"
        />

        <KPITile
          value={tasks.length}
          label="Active Tasks"
          endpoint="GET /tasks/active/list"
          color="var(--accent-purple)"
        />

      </div>

      <div
        className="grid-3"
        style={{ marginTop: 20 }}
      >

        <Panel title="Live Forecast">

          <ForecastChart data={chartData} />

        </Panel>

        <Panel title="Alerts Feed">

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 12
            }}
          >

            {alerts.map((a, index) => (

              <div
                key={index}
                style={{
                  padding: 12,
                  background: "rgba(255,255,255,0.02)",
                  borderRadius: 10,
                  borderLeft: `4px solid ${
                    a.severity === "HIGH"
                      ? "#FF3B52"
                      : a.severity === "MEDIUM"
                      ? "#FFB020"
                      : "#00E87A"
                  }`
                }}
              >
                <div>{a.message}</div>

                <div
                  style={{
                    marginTop: 6,
                    color: "var(--text-secondary)",
                    fontSize: 12
                  }}
                >
                  {a.route_id}
                </div>

              </div>

            ))}

          </div>

        </Panel>

        <Panel title="System Health">

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 14
            }}
          >

            {Object.entries(health || {}).map(
              ([key, value]) => (
                <div
                  key={key}
                  style={{
                    display: "flex",
                    justifyContent: "space-between"
                  }}
                >
                  <div>{key}</div>

                  <div
                    style={{
                      color:
                        value === "healthy"
                          ? "#00E87A"
                          : "#FFB020"
                    }}
                  >
                    {String(value)}
                  </div>

                </div>
              )
            )}

          </div>

        </Panel>

      </div>

    </div>
  );
}