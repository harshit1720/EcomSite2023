import axios from "axios";

const BASE_URL = "http://localhost:8000/api/";
const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY0MjJiNjRmM2M5Y2Y0ZjcwODEyZmVmMCIsImlzQWRtaW4iOnRydWUsImlhdCI6MTY4MTQ3NjEyMSwiZXhwIjoxNjgxNzM1MzIxfQ.GVLLxl7cXHj--Eni7Nx-SDWEhed1p15KwR0O4Opc1bo"

export const publicRequest = axios.create({
  baseURL: BASE_URL,
});

export const userRequest = axios.create({
  baseURL: BASE_URL,
  header: { token: `Bearer ${TOKEN}` },
});
