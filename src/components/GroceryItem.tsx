import type { GroceryItem } from "../types/GroceryItem";

type Props = {
  item: GroceryItem;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
};

export default function GroceryItemComponent({
  item,
  onToggle,
  onDelete,
}: Props) {
  return (
    <div>
      <span
        style={{
          textDecoration: item.bought ? "line-through" : "none",
        }}
      >
        {item.name}
      </span>

      <button onClick={() => onToggle(item.id)}>
        {item.bought ? "Undo" : "Bought"}
      </button>

      <button onClick={() => onDelete(item.id)}>Delete</button>
    </div>
  );
}