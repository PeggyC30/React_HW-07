import axios from "axios";
import { Link, NavLink, Outlet, useNavigate } from "react-router";

function AdminLayout() {
  const navigate = useNavigate();
  const handleLogout = () => {
    document.cookie = "hexToken=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";

    delete axios.defaults.headers.common["Authorization"];

    navigate("/login", { replace: true });
  };

  return (
    <>
      <header>
        <ul className="nav">
          <li className="nav-item">
            <NavLink className="nav-link" to="/">
              前台首頁
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink className="nav-link" to="/admin/products">
              後台產品列表
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink className="nav-link" to="/admin/orders">
              後台訂單列表
            </NavLink>
          </li>
          <li className="nav-item ms-auto">
            <button className="btn btn-danger" onClick={handleLogout}>
              登出
            </button>
          </li>
        </ul>
      </header>
      <main>
        <Outlet />
      </main>
      <footer></footer>
    </>
  );
}

export default AdminLayout;
