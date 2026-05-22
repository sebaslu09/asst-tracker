"use client";
import { useState, useEffect, useCallback } from "react";

interface ASSTPriceState {
  price: number | null;
  loading: boolean;
  lastUpdated: Date | null;
  refetch: () => void;
}

export function useASSTPrice(): ASSTPriceState {
  const [price, setPrice] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const fetchPrice = useCallback(async () => {
    try {
      const res = await fetch("/api/asst-price");
      if (!res.ok) throw new Error("API error");
      const data = await res.json();
      if (data.price !== null && data.price !== undefined) {
        setPrice(data.price);
        setLastUpdated(new Date());
      }
    } catch {
      // silently fail — ASST price is optional context
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPrice();
    const interval = setInterval(fetchPrice, 60_000);
    return () => clearInterval(interval);
  }, [fetchPrice]);

  return { price, loading, lastUpdated, refetch: fetchPrice };
}
