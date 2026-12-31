"use client";

import { useEffect, useState } from "react";

export default function ApiStatus() {
  const [status, setStatus] = useState("aq");

  useEffect(() => {
    fetch("http://127.0.0.1:8000/health")
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        return response.json();
      })
      .then((data: { status: string }) => setStatus(data.status))
      .catch((error: unknown) => {
        console.error(error);
        setStatus("Backend unavailable");
      });
  }, []);

  return <p>Backend status: {status}</p>;
}