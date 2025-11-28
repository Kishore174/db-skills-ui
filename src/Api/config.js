import axios from "axios";


export const axiosInstance = axios.create({
  baseURL: "https://albatrossailtd.com/api",
 withCredentials: false,
 
});

