import { useEffect, useState } from "react";
import { getRoutes } from "../api/traffic";
import { getRecommendations } from "../api/optimization";

import PageHeader from "../components/layout/PageHeader";
import Panel from "../components/ui/Panel";

export default function Optimization() {
  const [routes, setRoutes] = useState([]);
  const [selectedRoute, setSelectedRoute] = useState("");
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadRoutes = async () => {
    try {
      const res = await getRoutes();

      if (Array.isArray(res)) {
        setRoutes(res);

        if (res.length > 0) {
          setSelectedRoute(res[0]);
        }
      }
    } catch (error) {
      console.error("Failed to fetch routes", error);
    }
  };

  const loadRecommendations = async (routeId) => {
    if (!routeId) return;

    try {
      setLoading(true);

      const res = await getRecommendations(routeId);

      if (Array.isArray(res)) {
        setRecommendations(res);
      } else if (Array.isArray(res?.data)) {
        setRecommendations(res.data);
      } else {
        setRecommendations([]);
      }
    } catch (error) {
      console.error("Failed to fetch recommendations", error);
      setRecommendations([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRoutes();
  }, []);

  useEffect(() => {
    if (selectedRoute) {
      loadRecommendations(selectedRoute);
    }
  }, [selectedRoute]);

  return (
    <div className="page-container">
      <PageHeader
        title="Route Optimizer"
        subtitle="AI-generated traffic optimization recommendations"
      />

      <div className="mb-6">
        <label className="mb-2 block text-sm text-slate-400">
          Select Route
        </label>

        <select
          value={selectedRoute}
          onChange={(e) =>
            setSelectedRoute(e.target.value)
          }
          className="w-full rounded-xl border border-cyan-500/20 bg-slate-900 px-4 py-3 text-white outline-none"
        >
          {routes.map((route, index) => (
            <option
              key={index}
              value={route}
            >
              {route}
            </option>
          ))}
        </select>
      </div>

      <Panel
        title="Optimization Recommendations"
        endpoint={`GET /api/v1/optimization/recommendations/${selectedRoute}`}
      >
        {loading ? (
          <div className="text-slate-400">
            Loading recommendations...
          </div>
        ) : recommendations.length === 0 ? (
          <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/10 p-6 text-cyan-300">
            No recommendations available
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {recommendations.map((item, index) => (
              <div
                key={index}
                className="rounded-xl border border-cyan-500/10 bg-slate-900/40 p-5"
              >
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="font-semibold text-white">
                    {item.title ||
                      item.type ||
                      "Recommendation"}
                  </h3>

                  <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs text-emerald-300">
                    {item.savings ||
                      item.impact ||
                      "Optimized"}
                  </span>
                </div>

                <p className="text-sm text-slate-300">
                  {item.description ||
                    item.message ||
                    "No description available"}
                </p>

                <div className="mt-4">
                  <div className="mb-1 flex items-center justify-between text-xs">
                    <span className="text-slate-400">
                      Confidence
                    </span>
                    <span className="text-cyan-300">
                      {item.confidence || 80}%
                    </span>
                  </div>

                  <div className="h-2 w-full rounded-full bg-slate-800">
                    <div
                      className="h-2 rounded-full bg-cyan-400"
                      style={{
                        width: `${
                          item.confidence || 80
                        }%`,
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </Panel>

      <Panel title="Raw API Response">
        <pre className="overflow-auto rounded-xl bg-black/40 p-4 text-xs text-cyan-300">
          {JSON.stringify(
            recommendations,
            null,
            2
          )}
        </pre>
      </Panel>
    </div>
  );
}