import { useEffect, useState } from "react";
import { getTraffic } from "../../api/traffic";

export default function TickerBar(){

  const [text,setText] = useState("");

  const load = async()=>{

    try{

      const res = await getTraffic({limit:5});

      const rows = res.data || [];

      const ticker = rows.map(
        r=>`${r.route_id} • Volume ${r.volume}`
      ).join("  ✦  ");

      setText(ticker);

    }catch(err){
      console.log(err);
    }
  };

  useEffect(()=>{
    load();

    const timer = setInterval(load,5000);

    return ()=>clearInterval(timer);
  },[]);

  return(
    <div className="ticker">
      <marquee>{text}</marquee>
    </div>
  );
}