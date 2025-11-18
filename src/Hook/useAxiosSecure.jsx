import { useNavigate } from "react-router-dom";
import useAuth from "./useAuth";
import axios from "axios";

const axiosSecure = axios.create({
  baseURL: 'http://localhost:5000'
})

const useAxiosSecure = () => {
  const navigate = useNavigate();
  const { logOut } = useAuth();

  axiosSecure.interceptors.request.use((config) => {
  const token = localStorage.getItem("access-token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

  // 401 & 403
  axiosSecure.interceptors.response.use(function (response) {
    return response;
  }, async (error) => {
    const status = error.response.status;
    console.log('interceptors error function', status);

    if (error.response?.status === 401 || error.response?.status === 403) {
    // ✔ Instead of redirecting, just return rejection
    return Promise.reject(error);
}

    return Promise.reject(error)
  })
  return axiosSecure;
};

export default useAxiosSecure;