import { useEffect } from "react";

export default function usePolling(fn,interval=5000,active=true){

  useEffect(()=>{

    if(!active) return;

    fn();

    const timer = setInterval(()=>{
      fn();
    },interval);

    return ()=>clearInterval(timer);

  },[interval,active]);
}