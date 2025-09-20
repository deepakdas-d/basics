import { createContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  // ================ Login Function =================
  const signIn = async (username, password) => {
    try {
      const data = await fetch(`${import.meta.env.VITE_API_URL}/superadmin/login/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      if (!data.ok) {
        const errorData = await data.json().catch(() => null);
        throw new Error(errorData?.message || "Login failed");
      }

      const result = await data.json();

      // Standardize user object
      const userObj = { username: result.username, email: result.email };
      setUser(userObj);
      localStorage.setItem("user", JSON.stringify(userObj));
      localStorage.setItem("accessToken", result.access);
      localStorage.setItem("refreshToken", result.refresh);

      navigate("/dashboard");
    } catch (err) {
      throw err;
    }
  };

  // ================ Logout Function =================
 const signOut = async () => {
  setLoading(true);
  try {
    const refreshToken = localStorage.getItem("refreshToken");

    if (refreshToken) {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/superadmin/logout/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ refresh: refreshToken }),
        }
      );

      if (!response.ok) {
        console.warn("Logout API failed:", response.status); // 401 shows here
      } else {
        console.log("Logout successful");
      }
    }
  } catch (err) {
    console.warn("Logout request failed:", err);
  } finally {
    setUser(null);
    localStorage.removeItem("user");
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    navigate("/signin");
    setLoading(false);
  }
};



  return (
    <AuthContext.Provider value={{ user, setUser, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};
