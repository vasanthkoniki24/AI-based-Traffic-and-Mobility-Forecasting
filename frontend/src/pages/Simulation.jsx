import { useEffect, useState } from "react";

import { getRoutes } from "../api/traffic";
import { runSimulation } from "../api/simulation";

import PageHeader from "../components/layout/PageHeader";
import Panel from "../components/ui/Panel";

const scenarios = [
  {
    id: "heavy_rain",
    icon: "🌧️",
    title: "Heavy Rain",
    color: "border-cyan-500/30 bg-cyan-500/10",
  },
  {
    id: "road_closure",
    icon: "🚧",
    title: "Road Closure",
    color: "border-amber-500/30 bg-amber-500/10",
  },
  {
    id: "festival_traffic",
    icon: "🎪",
    title: "Festival Traffic",
    color: "border-purple-500/30 bg-purple-500/10",
  },
  {
    id: "increased_vehicle_load",
    icon: "🚗",
    title: "Increased Load",
    color: "border-emerald-500/30 bg-emerald-500/10",
  },
];

export default function Simulation() {
  const [routes, setRoutes] = useState([]);
  const [selectedRoute, setSelectedRoute] =
    useState("");

  const [selectedScenario, setSelectedScenario] =
    useState("heavy_rain");

  const [loading, setLoading] = useState(false);

  const [result, setResult] = useState(null);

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
      console.error("Failed to load routes", error);
    }
  };

  const handleSimulation = async () => {
    if (!selectedRoute) return;

    try {
      setLoading(true);

      const payload = {
        route_id: selectedRoute,
        scenario: selectedScenario,
      };

      const res = await runSimulation(payload);

      setResult(res);
    } catch (error) {
      console.error(
        "Simulation execution failed",
        error
      );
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
        title="Scenario Simulation"
        subtitle="Run AI-powered traffic simulations"
      />

      <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-4">
        {scenarios.map((scenario) => {
          const active =
            selectedScenario === scenario.id;

          return (
            <button
              key={scenario.id}
              onClick={() =>
                setSelectedScenario(scenario.id)
              }
              className={`rounded-2xl border p-5 text-left transition-all ${
                scenario.color
              } ${
                active
                  ? "scale-[1.02] border-white/40"
                  : "opacity-80 hover:opacity-100"
              }`}
            >
              <div className="mb-3 text-3xl">
                {scenario.icon}
              </div>

              <h3 className="font-semibold text-white">
                {scenario.title}
              </h3>

              <p className="mt-1 text-xs text-slate-300">
                {scenario.id}
              </p>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[320px_1fr]">
        <Panel title="Simulation Config">
          <div className="space-y-5">
            <div>
              <label className="mb-2 block text-sm text-slate-400">
                Route ID
              </label>

              <select
                value={selectedRoute}
                onChange={(e) =>
                  setSelectedRoute(
                    e.target.value
                  )
                }
                className="w-full rounded-xl border border-cyan-500/20 bg-slate-950 px-4 py-3 text-white outline-none"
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
            <div>
              <label className="mb-2 block text-sm text-slate-400">
                Selected Scenario
              </label>

              <div className="rounded-xl border border-cyan-500/20 bg-slate-950 px-4 py-3 text-cyan-300">
                {selectedScenario}
              </div>
            </div>

            <button
              onClick={handleSimulation}
              disabled={loading}
              className="w-full rounded-xl bg-cyan-500 px-4 py-3 font-semibold text-black transition hover:bg-cyan-400 disabled:opacity-60"
            >
              {loading
                ? "Simulating..."
                : "Run Simulation"}
            </button>
          </div>
        </Panel>

        <Panel
          title="Simulation Results"
          endpoint="POST /api/v1/simulation/"
        >
          {loading ? (
            <div className="text-slate-400">
              Running simulation...
            </div>
          ) : !result ? (
            <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/10 p-6 text-cyan-300">
              No simulation executed yet
            </div>
          ) : (
            <div className="space-y-6">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-5">
                  <div className="text-sm text-slate-400">
                    Congestion Impact
                  </div>

                  <div className="mt-2 text-3xl font-bold text-red-300">
                    {result.congestion_impact ||
                      result.impact ||
                      "-"}
                  </div>
                </div>

                <div className="rounded-xl border border-amber-500/20 bg-amber-500/10 p-5">
                  <div className="text-sm text-slate-400">
                    Predicted Delay
                  </div>

                  <div className="mt-2 text-3xl font-bold text-amber-300">
                    {result.predicted_delay ||
                      result.delay ||
                      "-"}
                  </div>
                </div>

                <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/10 p-5">
                  <div className="text-sm text-slate-400">
                    Affected Routes
                  </div>

                  <div className="mt-2 text-3xl font-bold text-cyan-300">
                    {result.affected_routes ||
                      result.routes ||
                      "-"}
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-cyan-500/10 bg-slate-950/60 p-5">
                <h3 className="mb-3 text-lg font-semibold text-white">
                  AI Summary
                </h3>

                <p className="leading-7 text-slate-300">
                  {result.summary ||
                    result.description ||
                    "No summary available"}
                </p>
              </div>

              <div>
                <h3 className="mb-3 text-lg font-semibold text-white">
                  Raw Response
                </h3>

                <pre className="overflow-auto rounded-xl bg-black/40 p-4 text-xs text-cyan-300">
                  {JSON.stringify(
                    result,
                    null,
                    2
                  )}
                </pre>
              </div>
            </div>
          )}
        </Panel>
      </div>
    </div>
  );
}