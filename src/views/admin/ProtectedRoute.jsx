import { Navigate, useLocation } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";
import { RotatingLines, RotatingSquare } from "react-loader-spinner";

const API_BASE = import.meta.env.VITE_API_BASE;
const API_PATH = import.meta.env.VITE_API_PATH;

const ProtectedRoute = ({ children }) => {
  const [isAuth, setIsAuth] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = document.cookie.replace(/(?:(?:^|.*;\s*)hexToken\s*\=\s*([^;]*).*$)|^.*$/, "$1");
    if (!token) {
      setLoading(false);
      return;
    }

    axios.defaults.headers.common["Authorization"] = token;

    const checkLogin = async () => {
      try {
        const res = await axios.post(`${API_BASE}/api/user/check`);

        setIsAuth(true);
      } catch (error) {
        // navigate("/admin/login");
        console.log(error.response.data.message);
      } finally {
        setLoading(false);
      }
    };
    checkLogin();
  }, []);

  if (loading)
    return (
      <div className="d-flex justify-content-center align-items-center mt-5 mb-5">
        <RotatingLines color="gray" width="80" />
      </div>
    );
  if (!isAuth) return <Navigate to="/login" replace />;
  // const token = localStorage.getItem("token");
  // const location = useLocation();

  // if (!token) {
  //   // 未登入 → 導向 login，並記錄原本想去的頁面
  //   return <Navigate to="/admin/login" replace state={{ from: location }} />;
  // }

  return children;
};

export default ProtectedRoute;
