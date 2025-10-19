import { useState, useEffect } from "react";
import type { Item } from "../types/Item";

interface Settings {
  searchDelayEnabled: boolean;
  categoryDelayEnabled: boolean;
  dataLoadingDelayEnabled: boolean;
}

interface UseItemsProps {
  settings?: Settings;
}

interface UseItemsReturn {
  items: Item[];
  isLoading: boolean;
  error: string | null;
}

export const useItems = ({ settings }: UseItemsProps = {}): UseItemsReturn => {
  const [items, setItems] = useState<Item[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const shouldDelay = settings?.dataLoadingDelayEnabled !== false;
        const delay = shouldDelay ? Math.floor(Math.random() * 2000) + 1000 : 0;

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
  }, [settings?.dataLoadingDelayEnabled]);

  return { items, isLoading, error };
};
