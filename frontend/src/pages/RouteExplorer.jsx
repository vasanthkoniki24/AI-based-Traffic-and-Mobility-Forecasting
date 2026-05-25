import { useEffect,useState } from "react";
import { useNavigate } from "react-router-dom";

import TopBar from "../components/layout/TopBar";
import Panel from "../components/ui/Panel";

import { getRoutes,getTraffic } from "../api/traffic";

export default function RouteExplorer(){

  const [routes,setRoutes] = useState([]);
  const [traffic,setTraffic] = useState([]);

  const navigate = useNavigate();

  const load = async()=>{

    try{

      const [routesRes,trafficRes] = await Promise.all([
        getRoutes(),
        getTraffic({limit:200})
      ]);

      setRoutes(routesRes.data || []);
      setTraffic(trafficRes.data || []);

    }catch(err){
      console.log(err);
    }
  };

  useEffect(()=>{
    load();
  },[]);

  const routeStats = (routeId)=>{

    const filtered = traffic.filter(
      r=>r.route_id === routeId
    );

    const avg =
      filtered.reduce((a,b)=>a+b.volume,0) /
      (filtered.length || 1);

    return {
      avg:Math.floor(avg),
      congestion:
        avg > 500
          ? "HIGH"
          : avg > 250
          ? "MEDIUM"
          : "LOW"
    };
  };

  return(
    <div>

      <TopBar title="Route Explorer" />

      <div className="grid-3">

        {routes.map((route,index)=>{

          const stats = routeStats(route);

          return(

            <Panel key={index}>

              <div
                style={{
                  fontSize:24,
                  fontWeight:700,
                  marginBottom:12
                }}
              >
                {route}
              </div>

              <div
                style={{
                  marginBottom:10,
                  color:"var(--text-secondary)"
                }}
              >
                Average Volume
              </div>

              <div
                style={{
                  fontSize:28,
                  fontFamily:"JetBrains Mono"
                }}
              >
                {stats.avg}
              </div>

              <div
                style={{
                  marginTop:16
                }}
              >

                <span
                  className={`status ${
                    stats.congestion === "HIGH"
                      ? "failed"
                      : stats.congestion === "MEDIUM"
                      ? "pending"
                      : "success"
                  }`}
                >
                  {stats.congestion}
                </span>

              </div>

              <button
                className="button"
                style={{
                  marginTop:20,
                  width:"100%"
                }}
                onClick={()=>
                  navigate(`/traffic?route_id=${route}`)
                }
              >
                Explore
              </button>

            </Panel>

          );
        })}

      </div>

    </div>
  );
}