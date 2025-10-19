import {
  closestCenter,
  type DragEndEvent,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { arrayMove } from "@dnd-kit/sortable";
import { useCallback, useMemo } from "react";
import type { Item } from "../types/Item";

interface UseDragAndDropProps {
  items: Item[];
  onReorder: (items: Item[]) => void;
}

interface UseDragAndDropReturn {
  handleDragEnd: (event: DragEndEvent) => void;
  sensors: ReturnType<typeof useSensors>;
  collisionDetection: typeof closestCenter;
}

export const useDragAndDrop = ({
  items,
  onReorder,
}: UseDragAndDropProps): UseDragAndDropReturn => {
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    })
  );

  const itemIdToIndexMap = useMemo(() => {
    const map = new Map<number, number>();
    items.forEach((item, index) => {
      map.set(item.id, index);
    });
    return map;
  }, [items]);

  const handleDragEnd = useCallback(
    (event: DragEndEvent) => {
      const { active, over } = event;

      if (active.id !== over?.id) {
        const oldIndex = itemIdToIndexMap.get(active.id as number);
        const newIndex = itemIdToIndexMap.get(over?.id as number);

        if (oldIndex !== undefined && newIndex !== undefined) {
          const newItems = arrayMove(items, oldIndex, newIndex);
          onReorder(newItems);
        }
      }
    },
    [items, onReorder, itemIdToIndexMap]
  );

  return {
    handleDragEnd,
    sensors,
    collisionDetection: closestCenter,
  };
};
