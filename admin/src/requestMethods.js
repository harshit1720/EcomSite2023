import axios from "axios";

const BASE_URL = "http://localhost:8000/api/";
const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY0MjJiNjRmM2M5Y2Y0ZjcwODEyZmVmMCIsImlzQWRtaW4iOnRydWUsImlhdCI6MTY4MTU0MDEyOSwiZXhwIjoxNjgxNzk5MzI5fQ._zr1KDHb-dq06o7i8a4-DSSdmhQHE1gZAH5ia6pHPwQ"

export const publicRequest = axios.create({
  baseURL: BASE_URL,
});

export const userRequest = axios.create({
  baseURL: BASE_URL,
  headers: { token: `Bearer ${TOKEN}` },
});
