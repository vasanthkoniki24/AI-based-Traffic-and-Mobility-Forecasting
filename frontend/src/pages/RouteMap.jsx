import { useEffect, useState } from "react";
import { getRouteMapData } from "../api/geospatial";

import PageHeader from "../components/layout/PageHeader";
import Panel from "../components/ui/Panel";

export default function RouteMap() {
  const [routes, setRoutes] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadRoutes = async () => {
    try {
      setLoading(true);

      const res = await getRouteMapData();

      if (Array.isArray(res)) {
        setRoutes(res);
      } else if (Array.isArray(res?.data)) {
        setRoutes(res.data);
      } else {
        setRoutes([]);
      }
    } catch (error) {
      console.error("Failed to fetch route map data", error);
      setRoutes([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRoutes();
  }, []);

  return (
    <div className="page-container">
      <PageHeader
        title="Route Map"
        subtitle="Traffic route visualization and congestion mapping"
      />

      <div className="grid grid-cols-1 gap-6">
        <Panel
          title="Route Geospatial Data"
          endpoint="GET /api/v1/geospatial/routes"
        >
          {loading ? (
            <div className="text-slate-400">
              Loading route map...
            </div>
          ) : routes.length === 0 ? (
            <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/10 p-6 text-cyan-300">
              No route map data available
            </div>
          ) : (
            <div className="overflow-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-800 text-left">
                    <th className="p-3">Route</th>
                    <th className="p-3">Start</th>
                    <th className="p-3">End</th>
                    <th className="p-3">Congestion</th>
                    <th className="p-3">Status</th>
                  </tr>
                </thead>

                <tbody>
                  {routes.map((route, index) => {
                    const congestion =
                      route.congestion ||
                      route.level ||
                      "LOW";

                    const congestionClass =
                      congestion === "HIGH"
                        ? "bg-red-500/10 text-red-300"
                        : congestion === "MEDIUM"
                        ? "bg-amber-500/10 text-amber-300"
                        : "bg-emerald-500/10 text-emerald-300";

                    return (
                      <tr
                        key={index}
                        className="border-b border-slate-900 hover:bg-slate-900/40"
                      >
                        <td className="p-3 font-medium text-cyan-300">
                          {route.route_id ||
                            route.route ||
                            "-"}
                        </td>

                        <td className="p-3 text-white">
                          {route.start ||
                            route.start_point ||
                            "-"}
                        </td>

                        <td className="p-3 text-white">
                          {route.end ||
                            route.end_point ||
                            "-"}
                        </td>

                        <td className="p-3">
                          <span
                            className={`rounded-full px-3 py-1 text-xs ${congestionClass}`}
                          >
                            {congestion}
                          </span>
                        </td>

                        <td className="p-3 text-slate-400">
                          {route.status ||
                            "ACTIVE"}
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
            {JSON.stringify(routes, null, 2)}
          </pre>
        </Panel>
      </div>
    </div>
  );
}