import { useEffect, useState } from "react";
import useAuth from "./useAuth";
import useAxiosPublic from "./useAxiosPublic";

const useAdmin = () => {
  const { user } = useAuth(); // Firebase user
  const axiosPublic = useAxiosPublic();
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.email) {
      axiosPublic.get(`/users/${user.email}`)
        .then(res => {
          setIsAdmin(res.data.role === "admin");
          setLoading(false);
        })
        .catch(err => {
          console.error("Failed to check admin:", err);
          setIsAdmin(false);
          setLoading(false);
        });
    }
  }, [user, axiosPublic]);

  return [isAdmin, loading];
};

export default useAdmin;
