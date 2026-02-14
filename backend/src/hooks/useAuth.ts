import { useEffect, useState } from "react";
import jwtDecode from "jwt-decode";

type UserPayload = {
  id: string;
  role: "admin" | "staff";
  email: string;
};

export const useAuth = () => {
  const [user, setUser] = useState<UserPayload | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      setUser(jwtDecode(token));
    }
  }, []);

  return { user };
};