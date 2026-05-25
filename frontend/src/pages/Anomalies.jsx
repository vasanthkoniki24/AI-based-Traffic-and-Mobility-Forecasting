import { useEffect, useState } from "react";
import { getAnomalies } from "../api/anomalies";

import PageHeader from "../components/layout/PageHeader";
import Panel from "../components/ui/Panel";

export default function Anomalies() {
  const [anomalies, setAnomalies] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadAnomalies = async () => {
    try {
      setLoading(true);

      const res = await getAnomalies();

      if (Array.isArray(res)) {
        setAnomalies(res);
      } else if (Array.isArray(res?.data)) {
        setAnomalies(res.data);
      } else {
        setAnomalies([]);
      }
    } catch (error) {
      console.error("Failed to fetch anomalies", error);
      setAnomalies([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAnomalies();
  }, []);

  return (
    <div className="page-container">
      <PageHeader
        title="Anomaly Detector"
        subtitle="AI-detected traffic anomalies and abnormal patterns"
      />

      <div className="grid grid-cols-1 gap-6">
        <Panel
          title="Detected Anomalies"
          endpoint="GET /api/v1/anomalies/"
        >
          {loading ? (
            <div className="text-slate-400">
              Loading anomalies...
            </div>
          ) : anomalies.length === 0 ? (
            <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/10 p-6 text-cyan-300">
              No anomalies detected
            </div>
          ) : (
            <div className="overflow-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-800 text-left">
                    <th className="p-3">Timestamp</th>
                    <th className="p-3">Route</th>
                    <th className="p-3">Volume</th>
                    <th className="p-3">Type</th>
                    <th className="p-3">Score</th>
                    <th className="p-3">Status</th>
                  </tr>
                </thead>

                <tbody>
                  {anomalies.map((item, index) => {
                    const type =
                      item.type ||
                      item.anomaly_type ||
                      "UNKNOWN";

                    const status =
                      item.status || "ACTIVE";

                    return (
                      <tr
                        key={index}
                        className="border-b border-slate-900 hover:bg-slate-900/40"
                      >
                        <td className="p-3 text-slate-300">
                          {item.timestamp ||
                            item.created_at ||
                            "-"}
                        </td>

                        <td className="p-3 text-cyan-300">
                          {item.route_id ||
                            item.route ||
                            "-"}
                        </td>

                        <td className="p-3 text-white">
                          {item.volume || "-"}
                        </td>

                        <td className="p-3">
                          <span className="rounded-full border border-red-500/20 bg-red-500/10 px-3 py-1 text-xs text-red-300">
                            {type}
                          </span>
                        </td>

                        <td className="p-3 font-mono text-amber-300">
                          {item.score || "-"}
                        </td>

                        <td className="p-3">
                          <span
                            className={`rounded-full px-3 py-1 text-xs ${
                              status === "RESOLVED"
                                ? "bg-emerald-500/10 text-emerald-300"
                                : "bg-red-500/10 text-red-300"
                            }`}
                          >
                            {status}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </Panel>

        <Panel title="Raw API Response">
          <pre className="overflow-auto rounded-xl bg-black/40 p-4 text-xs text-cyan-300">
            {JSON.stringify(anomalies, null, 2)}
          </pre>
        </Panel>
      </div>
    </div>
  );
}