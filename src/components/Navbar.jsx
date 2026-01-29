import { useDispatch, useSelector } from "react-redux";
import { logout } from "../redux/slices/authSlice";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  if (!user) return null;

  return (
    <div className="navbar">
      <h3>Product Manager</h3>
      <div>
        <span>Hello, {user.firstName || user.username}</span>
        <button onClick={handleLogout} style={{ marginLeft: "15px" }}>
          Logout
        </button>
      </div>
    </div>
  );
};

export default Navbar;
