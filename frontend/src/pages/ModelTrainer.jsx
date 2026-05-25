import { useEffect,useState } from "react";

import TopBar from "../components/layout/TopBar";
import Panel from "../components/ui/Panel";
import StatusBadge from "../components/ui/StatusBadge";

import { getRoutes } from "../api/traffic";
import { trainModel } from "../api/forecast";
import { getTask } from "../api/tasks";

export default function ModelTrainer(){

  const [routes,setRoutes] = useState([]);
  const [route,setRoute] = useState("");

  const [task,setTask] = useState(null);
  const [loading,setLoading] = useState(false);

  useEffect(()=>{

    const load = async()=>{

      try{

        const res = await getRoutes();

        setRoutes(res.data || []);

      }catch(err){
        console.log(err);
      }
    };

    load();

  },[]);

  useEffect(()=>{

    if(!task?.task_id) return;

    const timer = setInterval(async()=>{

      try{

        const res = await getTask(task.task_id);

        setTask(res.data);

        if(
          ["SUCCESS","FAILED"].includes(
            res.data.status
          )
        ){
          clearInterval(timer);
        }

      }catch(err){
        console.log(err);
      }

    },3000);

    return ()=>clearInterval(timer);

  },[task]);

  const startTraining = async()=>{

    if(!route) return;

    try{

      setLoading(true);

      const res = await trainModel(route);

      setTask(res.data);

    }catch(err){
      console.log(err);

    }finally{
      setLoading(false);
    }
  };

  return(
    <div>

      <TopBar title="Model Trainer" />

      <div
        style={{
          maxWidth:700,
          margin:"0 auto"
        }}
      >

        <Panel title="Train Forecast Model">

          <div
            style={{
              display:"flex",
              flexDirection:"column",
              gap:18
            }}
          >

            <select
              className="input"
              value={route}
              onChange={(e)=>
                setRoute(e.target.value)
              }
            >
              <option value="">
                Select Route
              </option>

              {routes.map((r,index)=>(
                <option
                  key={index}
                  value={r}
                >
                  {r}
                </option>
              ))}

            </select>

            <button
              className="button"
              onClick={startTraining}
            >
              {loading
                ? "Starting..."
                : "Start Training"}
            </button>

          </div>

        </Panel>

        {task && (

          <div style={{marginTop:20}}>

            <Panel title="Task Progress">

              <div
                style={{
                  display:"flex",
                  flexDirection:"column",
                  gap:16
                }}
              >

                <div>
                  Task ID:
                  {" "}
                  <b>{task.task_id}</b>
                </div>

                <StatusBadge
                  status={task.status}
                />

                <div
                  style={{
                    width:"100%",
                    height:10,
                    borderRadius:20,
                    background:"rgba(255,255,255,0.05)",
                    overflow:"hidden"
                  }}
                >

                  <div
                    style={{
                      width:
                        task.status === "SUCCESS"
                          ? "100%"
                          : "60%",
                      height:"100%",
                      background:"#00C8FF"
                    }}
                  />

                </div>

              </div>

            </Panel>

          </div>

        )}

      </div>

    </div>
  );
}