"use client";

import { useEffect, ReactNode } from "react";

export default function ClientBody({ children }: { children: ReactNode }) {
  useEffect(() => {
    document.body.className = "antialiased";
  }, []);

  return <>{children}</>;
}