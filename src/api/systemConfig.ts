import axios from "./axios";

export type SystemConfig = {
  openingTime: string;
  closingTime: string;
  slotDurations: number[];
  maxAdvanceDays: number;
};

export const getSystemConfig = async (): Promise<SystemConfig> => {
  const res = await axios.get("/system-config");
  return res.data.data;
};

export const saveSystemConfig = async (payload: SystemConfig) => {
  const res = await axios.post("/system-config", payload);
  return res.data;
};