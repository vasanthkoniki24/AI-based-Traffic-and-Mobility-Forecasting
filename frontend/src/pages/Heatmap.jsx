import { useEffect, useState } from "react";
import { getHeatmap } from "../api/geospatial";

import PageHeader from "../components/layout/PageHeader";
import Panel from "../components/ui/Panel";

export default function Heatmap() {
  const [heatmapData, setHeatmapData] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadHeatmap = async () => {
    try {
      setLoading(true);

      const res = await getHeatmap();

      if (Array.isArray(res)) {
        setHeatmapData(res);
      } else if (Array.isArray(res?.data)) {
        setHeatmapData(res.data);
      } else {
        setHeatmapData([]);
      }
    } catch (error) {
      console.error("Failed to fetch heatmap data", error);
      setHeatmapData([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadHeatmap();
  }, []);

  return (
    <div className="page-container">
      <PageHeader
        title="Traffic Heatmap"
        subtitle="Live geospatial traffic intensity visualization"
      />

      <div className="grid grid-cols-1 gap-6">
        <Panel
          title="Heatmap Data"
          endpoint="GET /api/v1/geospatial/heatmap"
        >
          {loading ? (
            <div className="text-slate-400">
              Loading heatmap data...
            </div>
          ) : heatmapData.length === 0 ? (
            <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/10 p-6 text-cyan-300">
              No heatmap data available
            </div>
          ) : (
            <div className="overflow-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-800 text-left">
                    <th className="p-3">Route</th>
                    <th className="p-3">Latitude</th>
                    <th className="p-3">Longitude</th>
                    <th className="p-3">Intensity</th>
                    <th className="p-3">Updated</th>
                  </tr>
                </thead>

                <tbody>
                  {heatmapData.map((item, index) => (
                    <tr
                      key={index}
                      className="border-b border-slate-900 hover:bg-slate-900/40"
                    >
                      <td className="p-3 text-cyan-300">
                        {item.route_id ||
                          item.route ||
                          "-"}
                      </td>

                      <td className="p-3 text-white">
                        {item.latitude ||
                          item.lat ||
                          "-"}
                      </td>

                      <td className="p-3 text-white">
                        {item.longitude ||
                          item.lng ||
                          "-"}
                      </td>

                      <td className="p-3">
                        <span className="rounded-full bg-red-500/10 px-3 py-1 text-xs text-red-300">
                          {item.intensity ||
                            item.score ||
                            "-"}
                        </span>
                      </td>

                      <td className="p-3 text-slate-400">
                        {item.updated_at ||
                          item.timestamp ||
                          "-"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Panel>

        <Panel title="Raw API Response">
          <pre className="overflow-auto rounded-xl bg-black/40 p-4 text-xs text-cyan-300">
            {JSON.stringify(heatmapData, null, 2)}
          </pre>
        </Panel>
      </div>
    </div>
  );
}