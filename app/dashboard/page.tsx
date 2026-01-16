"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import LogoutButton from "@/components/LogoutButton";

type User = { email: string; name: string };

export default function Dashboard() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const fetchUser = async () => {
    try {
      let res = await fetch("/api/auth/me", { credentials: "include" });

      if (res.status === 401) {
        // try to refresh token
        const refreshRes = await fetch("/api/auth/refresh", { method: "POST", credentials: "include" });
        if (refreshRes.ok) {
          // retry fetching user after refresh
          res = await fetch("/api/auth/me", { credentials: "include" });
        } else {
          router.push("/login");
          return;
        }
      }

      if (!res.ok) {
        router.push("/login");
        return;
      }

      const data = await res.json();
      setUser(data.user);
    } catch (err) {
      console.error(err);
      router.push("/login");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (!user) return <p>Unauthorized. Please login.</p>;

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold">Dashboard</h1>
      <p>Welcome, {user.name}</p>
      <p>{user.email}</p>
      <LogoutButton />
    </div>
  );
}
