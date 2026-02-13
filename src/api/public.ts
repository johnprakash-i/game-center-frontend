import axios from "./axios";

export type PublicCategory = {
  _id: string;
  name: string;
  description: string;
  imageUrl: string;
  hourlyPrice: number;
  totalDevices: number;
  isActive: boolean;
};

export type Slot = {
  start: string;
  end: string;
  available: number;
  isFull: boolean;
};

export const getPublicCategories = async (): Promise<PublicCategory[]> => {
  const res = await axios.get("/public/categories");
  return res.data.data;
};

export const getSlots = async (categoryId: string, date: string): Promise<Slot[]> => {
  const res = await axios.get("/public/slots", { params: { categoryId, date } });
  return res.data.data;
};

export const createBooking = async (payload: {
  customerName: string;
  phoneNumber: string;
  categoryId: string;
  bookingDate: string;
  startTime: string;
  durationMinutes: number;
}) => {
  const res = await axios.post("/bookings", payload);
  return res.data.data; // booking object
};

// Backend add needed:
export const trackBooking = async (bookingId: string) => {
  const res = await axios.get(`/public/bookings/track/${bookingId}`);
  return res.data.data;
};