import type { GroceryItem } from "../types/GroceryItem";
import GroceryItemComponent from "./GroceryItem";

type Props = {
  items: GroceryItem[];
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
};

export default function GroceryList({
  items,
  onToggle,
  onDelete,
}: Props) {
  if (items.length === 0) {
    return <p>No items added yet</p>;
  }

  return (
    <div>
      {items.map((item) => (
        <GroceryItemComponent
          key={item.id}
          item={item}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}