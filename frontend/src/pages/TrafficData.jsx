import { useEffect,useState } from "react";

import TopBar from "../components/layout/TopBar";
import Panel from "../components/ui/Panel";

import {
  getTraffic,
  uploadTraffic,
  deleteTrafficRecord
} from "../api/traffic";

export default function TrafficData(){

  const [rows,setRows] = useState([]);
  const [loading,setLoading] = useState(false);

  const load = async()=>{

    try{

      const res = await getTraffic();

      setRows(res.data || []);

    }catch(err){
      console.log(err);
    }
  };

  useEffect(()=>{
    load();
  },[]);

  const upload = async(e)=>{

    const file = e.target.files[0];

    if(!file) return;

    const formData = new FormData();

    formData.append("file",file);

    try{

      setLoading(true);

      await uploadTraffic(formData);

      await load();

    }catch(err){
      console.log(err);

    }finally{
      setLoading(false);
    }
  };

  const remove = async(id)=>{

    try{

      await deleteTrafficRecord(id);

      load();

    }catch(err){
      console.log(err);
    }
  };

  return(
    <div>

      <TopBar title="Traffic Data Manager" />

      <Panel title="Upload Dataset">

        <input
          type="file"
          accept=".csv"
          onChange={upload}
          className="input"
        />

        {loading && (
          <div style={{marginTop:10}}>
            Uploading...
          </div>
        )}

      </Panel>

      <div style={{height:20}} />

      <Panel title="Traffic Records">

        <table className="table">

          <thead>

            <tr>
              <th>ID</th>
              <th>Route</th>
              <th>Timestamp</th>
              <th>Volume</th>
              <th>Speed</th>
              <th>Actions</th>
            </tr>

          </thead>

          <tbody>

            {rows.map(row=>(

              <tr key={row.id}>

                <td>{row.id}</td>
                <td>{row.route_id}</td>
                <td>{row.timestamp}</td>
                <td>{row.volume}</td>
                <td>{row.speed}</td>

                <td>

                  <button
                    onClick={()=>remove(row.id)}
                    style={{
                      background:"transparent",
                      color:"#FF3B52"
                    }}
                  >
                    Delete
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </Panel>

    </div>
  );
}