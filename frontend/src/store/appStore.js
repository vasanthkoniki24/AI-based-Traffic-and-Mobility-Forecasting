import { create } from "zustand";

const useAppStore = create((set)=>({
  routes:[],
  alerts:[],

  setRoutes:(routes)=>set({routes}),
  setAlerts:(alerts)=>set({alerts})
}));

export default useAppStore;