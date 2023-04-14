import axios from "axios";

const BASE_URL = "http://localhost:8000/api/";
const TOKEN =  JSON.parse(JSON.parse(localStorage.getItem("persist:root")).user).currentUser.accessToken;

export const publicRequest = axios.create({
  baseURL: BASE_URL,
});

export const userRequest = axios.create({
  baseURL: BASE_URL,
  header: { token: `Bearer sk_test_51MtpPBSGZA4Ba6WFolIFwPePCxy6E9GI82WgYQTs2zgT4x2Gq3LWNfrxo1PNGWbvHcW90YoNQETofWddVn5olFtg00Wyqum7Zj` },
});
