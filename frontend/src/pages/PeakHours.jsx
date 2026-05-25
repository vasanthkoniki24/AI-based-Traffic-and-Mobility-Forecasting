import { useEffect, useState } from "react";
import { getPeakHours } from "../api/analytics";
import Panel from "../components/ui/Panel";
import PageHeader from "../components/layout/PageHeader";

export default function PeakHours() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    try {
      setLoading(true);
      const res = await getPeakHours();
      setData(res);
    } catch (err) {
      console.error("Peak hours fetch failed", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  if (loading) {
    return (
      <div className="page-container">
        <PageHeader
          title="Peak Hours Analysis"
          subtitle="Traffic congestion timing insights"
        />

        <Panel title="Loading">
          <div className="text-slate-400">
            Loading peak-hours analytics...
          </div>
        </Panel>
      </div>
    );
  }

  return (
    <div className="page-container">
      <PageHeader
        title="Peak Hours Analysis"
        subtitle="Traffic congestion timing insights"
      />

      <div className="grid grid-cols-1 gap-6">
        <Panel
          title="Peak Hour Heatmap"
          endpoint="GET /api/v1/analytics/peak-hours"
        >
          <div className="overflow-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-cyan-900">
                  <th className="text-left p-2">Hour</th>
                  <th className="text-left p-2">Volume</th>
                  <th className="text-left p-2">Congestion</th>
                </tr>
              </thead>

              <tbody>
                {Array.isArray(data) &&
                  data.map((item, index) => (
                    <tr
                      key={index}
                      className="border-b border-slate-800 hover:bg-slate-900/40"
                    >
                      <td className="p-2">
                        {item.hour || item.time || "-"}
                      </td>

                      <td className="p-2">
                        {item.volume || item.avg_volume || "-"}
                      </td>

                      <td className="p-2">
                        {item.congestion || item.level || "-"}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </Panel>

        <Panel title="Raw API Response">
          <pre className="overflow-auto rounded-lg bg-black/40 p-4 text-xs text-cyan-300">
            {JSON.stringify(data, null, 2)}
          </pre>
        </Panel>
      </div>
    </div>
  );
}