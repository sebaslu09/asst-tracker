"use client";
import { useState, useEffect, useCallback } from "react";

interface BTCPriceState {
  price: number | null;
  loading: boolean;
  error: string | null;
  lastUpdated: Date | null;
  refetch: () => void;
}

export function useBTCPrice(): BTCPriceState {
  const [price, setPrice] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const fetchPrice = useCallback(async () => {
    try {
      const res = await fetch(
        "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd",
        { cache: "no-store" }
      );
      if (!res.ok) throw new Error("API error");
      const data = await res.json();
      setPrice(data.bitcoin.usd);
      setLastUpdated(new Date());
      setError(null);
    } catch {
      setError("Could not reach CoinGecko — check connection");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPrice();
    const interval = setInterval(fetchPrice, 30_000);
    return () => clearInterval(interval);
  }, [fetchPrice]);

  return { price, loading, error, lastUpdated, refetch: fetchPrice };
}
