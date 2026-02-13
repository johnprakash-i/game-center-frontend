import axios from "./axios";

export const getAdminDashboardStats = async () => {
  const res = await axios.get("/admin/dashboard/stats");
  return res.data.data;
};

export async function getAdminBookings(params: any) {
  const res = await axios.get("/admin/bookings", { params });
  return res.data; // { success, data, meta }
}