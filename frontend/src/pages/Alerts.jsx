import { useEffect, useState } from "react";
import { getAlerts } from "../api/alerts";

import PageHeader from "../components/layout/PageHeader";
import Panel from "../components/ui/Panel";

export default function Alerts() {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadAlerts = async () => {
    try {
      const res = await getAlerts();

      if (Array.isArray(res)) {
        setAlerts(res);
      } else if (Array.isArray(res?.data)) {
        setAlerts(res.data);
      } else {
        setAlerts([]);
      }
    } catch (error) {
      console.error("Failed to fetch alerts", error);
      setAlerts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAlerts();

    const interval = setInterval(() => {
      loadAlerts();
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="page-container">
      <PageHeader
        title="Live Alerts"
        subtitle="Real-time congestion and traffic alerts"
      />

      <Panel
        title="Traffic Alerts"
        endpoint="GET /api/v1/alerts/"
      >
        {loading ? (
          <div className="text-slate-400">
            Loading alerts...
          </div>
        ) : alerts.length === 0 ? (
          <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-6 text-emerald-300">
            No active alerts
          </div>
        ) : (
          <div className="space-y-4">
            {alerts.map((alert, index) => {
              const severity =
                alert.severity ||
                alert.level ||
                "LOW";

              const severityColor =
                severity === "HIGH"
                  ? "border-red-500/30 bg-red-500/10"
                  : severity === "MEDIUM"
                  ? "border-amber-500/30 bg-amber-500/10"
                  : "border-emerald-500/30 bg-emerald-500/10";

              return (
                <div
                  key={index}
                  className={`rounded-xl border p-4 ${severityColor}`}
                >
                  <div className="mb-2 flex items-center justify-between">
                    <h3 className="font-semibold text-white">
                      {alert.title ||
                        alert.message ||
                        "Traffic Alert"}
                    </h3>

                    <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300">
                      {severity}
                    </span>
                  </div>

                  <p className="text-sm text-slate-300">
                    {alert.description ||
                      alert.message ||
                      "No description available"}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-3 text-xs text-slate-400">
                    <span>
                      Route:{" "}
                      {alert.route_id ||
                        alert.route ||
                        "N/A"}
                    </span>

                    <span>
                      Time:{" "}
                      {alert.timestamp ||
                        alert.created_at ||
                        "N/A"}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </Panel>
    </div>
  );
}