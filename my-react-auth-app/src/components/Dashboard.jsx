import { useContext, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const { user, signOut, loading } = useContext(AuthContext); // include loading
  const navigate = useNavigate();

  // Redirect to signin if not logged in
  useEffect(() => {
    if (!user) navigate("/signin");
  }, [user, navigate]);

  if (!user) return null;

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow-sm">
            <div className="card-body text-center">
              <h2 className="card-title mb-3">Welcome, {user.username || user.email}!</h2>
              <p className="card-text mb-4">This is your dashboard.</p>
              <button
                className="btn btn-danger w-100"
                onClick={signOut}
                disabled={loading}
              >
                {loading ? "Signing Out..." : "Sign Out"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
