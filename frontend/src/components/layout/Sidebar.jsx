import { NavLink } from "react-router-dom";

const items = [
  ["Dashboard","/"],
  ["System Health","/health"],
  ["Traffic Data","/traffic"],
  ["Route Explorer","/traffic/routes"],
  ["Model Trainer","/forecast/train"],
  ["Prophet Forecast","/forecast/prophet"],
  ["Accuracy Metrics","/metrics"],
  ["Analytics Summary","/analytics/summary"],
  ["Route Comparison","/analytics/route-comparison"],
  ["Peak Hours","/analytics/peak-hours"],
  ["Alerts","/alerts"],
  ["Anomalies","/anomalies"],
  ["Heatmap","/geospatial/heatmap"],
  ["Route Map","/geospatial/routes"],
  ["Optimization","/optimization"],
  ["Simulation","/simulation"],
  ["Tasks","/tasks"],
  ["Reports","/reports"],
];

export default function Sidebar(){

  return(
    <div className="sidebar">

      <div className="logo">
        🚦 TrafficAI
      </div>

      <div className="nav">

        {items.map(([label,path])=>(
          <NavLink
            key={path}
            to={path}
            className={({isActive})=>
              isActive ? "nav-item active":"nav-item"
            }
          >
            {label}
          </NavLink>
        ))}

      </div>

    </div>
  );
}