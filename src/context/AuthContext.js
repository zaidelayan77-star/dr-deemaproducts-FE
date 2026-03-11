// src/context/AuthContext.jsx
import { createContext, useContext, useState } from "react";
import Swal from "sweetalert2";

const AuthContext = createContext();

// مكوّن صغير لتخزين البيانات فقط
export function AuthWrapper({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);

  const login = async (email, password) => {
    try {
      const res = await fetch("https://almaham-laravel.almaham.in/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message || "فشل تسجيل الدخول");

      const { user: userData, token: authToken } = data;

      // حفظ في localStorage
      localStorage.setItem("auth_token", authToken);
      localStorage.setItem("user_id", userData.id);
      localStorage.setItem("user_role", userData.role);
      localStorage.setItem("user", JSON.stringify(userData));

      setUser(userData);
      setToken(authToken);

      Swal.fire({
        icon: "success",
        title: "تم!",
        text: `مرحباً ${userData.name}`,
        timer: 1500,
        showConfirmButton: false,
      });

      return { success: true, user: userData };
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "خطأ",
        text: err.message,
      });
      return { success: false };
    }
  };

  const logout = () => {
    Swal.fire({
      icon: "success",
      title: "تم الخروج",
      timer: 1000,
      showConfirmButton: false,
    });

    localStorage.removeItem("auth_token");
    localStorage.removeItem("user_id");
    localStorage.removeItem("user_role");
    localStorage.removeItem("user");

    setUser(null);
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
