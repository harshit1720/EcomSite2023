import axios from "axios";

const BASE_URL = "http://localhost:8000/api/";
const TOKEN =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY0MmJjNjJhOGVhODhlYjg4MGFmMWJlZiIsImlzQWRtaW4iOnRydWUsImlhdCI6MTY4MDY5MTcyMiwiZXhwIjoxNjgwOTUwOTIyfQ.8FTsAx3dGMNkFTho-4ciCNrzRIRi5GLFu0wbGHUnL74";

export const publicRequest = axios.create({
  baseURL: BASE_URL,
});

export const userRequest = axios.create({
  baseURL: BASE_URL,
  header: { token: `Bearer sk_test_51MtpPBSGZA4Ba6WFolIFwPePCxy6E9GI82WgYQTs2zgT4x2Gq3LWNfrxo1PNGWbvHcW90YoNQETofWddVn5olFtg00Wyqum7Zj` },
});
