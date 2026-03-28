import { Link, useNavigate } from "react-router-dom";
import "./Header.css";

function Header() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const isLoggedIn = !!token;
  const isAdmin = true;

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="header">

      <div className="logo" onClick={() => navigate("/")}>
        🛒 upGrad Eshop
      </div>

      <div>
        {!isLoggedIn && (
          <>
            <Link to="/login">Login</Link>
            <Link to="/signup">Signup</Link>
          </>
        )}

        {isLoggedIn && (
          <>
            <button onClick={() => navigate("/")}>Home</button>

            {isAdmin && (
              <button onClick={() => navigate("/add-product")}>
                Add Product
              </button>
            )}

            <button onClick={handleLogout}>Logout</button>
          </>
        )}
      </div>

    </div>
  );
}

export default Header;