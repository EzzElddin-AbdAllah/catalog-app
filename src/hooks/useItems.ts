import { useState, useEffect } from "react";
import type { Item } from "../types/Item";

interface UseItemsReturn {
  items: Item[];
  isLoading: boolean;
  error: string | null;
}

export const useItems = (): UseItemsReturn => {
  const [items, setItems] = useState<Item[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      setError(null);

      try {
        // Random delay between 1-3 seconds
        const delay = Math.floor(Math.random() * 2000) + 1000;

        // Fetch data and wait for delay simultaneously
        const [response] = await Promise.all([
          fetch("/src/data/items.json"),
          new Promise((resolve) => setTimeout(resolve, delay)),
        ]);

        if (!response.ok) {
          throw new Error("Failed to fetch items");
        }

        const data: Item[] = await response.json();
        setItems(data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to load catalog items"
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  return { items, isLoading, error };
};

