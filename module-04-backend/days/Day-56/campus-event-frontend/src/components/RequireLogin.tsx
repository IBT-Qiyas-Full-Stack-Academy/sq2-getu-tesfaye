
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function RequireLogin({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      setAllowed(true);
    } else {
      router.push("/login");
    }
  }, [router]);

  if (!allowed) {
    return <p className="text-center mt-10 text-gray-500">Loading...</p>;
  }

  return <>{children}</>;
}