import { useState, useEffect } from "react";
import { useLocation } from "wouter";

export function useAdminAuth() {
  const [, navigate] = useLocation();
  const [adminKey, setAdminKey] = useState<string | null>(null);
  const [verified, setVerified] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("admin_key");
    if (!stored) {
      navigate("/admin");
      return;
    }

    fetch("/api/admin/verify", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Admin-Key": stored,
      },
      body: JSON.stringify({}),
    })
      .then((res) => {
        if (res.ok) {
          setAdminKey(stored);
          setVerified(true);
        } else {
          localStorage.removeItem("admin_key");
          navigate("/admin");
        }
      })
      .catch(() => {
        localStorage.removeItem("admin_key");
        navigate("/admin");
      });
  }, [navigate]);

  return { adminKey, verified };
}
