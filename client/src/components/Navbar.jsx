import { Link, useNavigate } from "react-router-dom";

function Navbar() {

  const navigate = useNavigate();

  const logout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/");

  };

  return (

    <nav className="navbar navbar-dark bg-dark">

      <div className="container">

        <Link className="navbar-brand" to="/dashboard">
          Expense Manager
        </Link>

        <Link
          to="/reports"
          className="btn btn-primary me-2"
      >
          Reports
        </Link>  

        <Link
        to="/profile"
        className="btn btn-secondary me-2"
        >
        Profile
        </Link>
        <button
          className="btn btn-danger"
          onClick={logout}
        >
          Logout
        </button>

      </div>

    </nav>

  );

}

export default Navbar;