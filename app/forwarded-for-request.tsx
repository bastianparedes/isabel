"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export default function ForwardedForRequest() {
  const pathname = usePathname();

  useEffect(() => {
    void fetch("/api/forwarded-for").catch((error: unknown) => {
      console.error("Failed to request forwarded-for API:", error);
    });
  }, [pathname]);

  return null;
}
