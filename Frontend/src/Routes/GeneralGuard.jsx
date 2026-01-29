import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
let baseUrl = import.meta.env.VITE_PY_URL

function GeneralGuard() {
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const verifyAdmin = async () => {
      try {
        const res = await fetch(baseUrl + "/api/verify-privilege/", {
          method: "GET",
          credentials: "include",
        });

        if (!res.ok) throw new Error("Unauthorized");

        const data = await res.json();
        setIsAdmin(data.privilege == "user" || data.privilege == "admin");
      } catch (err) {
        setIsAdmin(false);
      } finally {
        setLoading(false);
      }
    };

    verifyAdmin();
  }, []);

  // 🔒 Block everything until API resolves
  if (loading) return null; // or spinner

  // 🚫 API failed or not admin → no route hit
  if (!isAdmin) return <Navigate to="/login" replace />;

  // ✅ Admin verified → allow nested routes
  return <Outlet />;
}

export default GeneralGuard;
