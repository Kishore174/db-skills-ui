import { axiosInstance } from "./config";

const BASE_URL = '/booking';

export const getAllAppointments = async () => {
  const res = await axiosInstance.get(BASE_URL);
  return res.data;
};

export const createApointment = async (data) => {
  const res = await axiosInstance.post(BASE_URL, data);
  return res.data;
};
 


 