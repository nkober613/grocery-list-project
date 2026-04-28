import './App.css';
import { useEffect, useState } from "react";
import type { GroceryItem } from "./types/GroceryItem";

import Header from "./components/Header";
import AddItemForm from "./components/AddItemForm";
import GroceryList from "./components/GroceryList";



export default function App() {
  const [items, setItems] = useState<GroceryItem[]>([]);

  const [idCounter, setIdCounter] = useState(1);

  useEffect(() => {
    const saved = localStorage.getItem("items");
    if (saved) {
      const parsed = JSON.parse(saved);
      setItems(parsed.items || []);
      setIdCounter(parsed.idCounter || 1);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "items",
      JSON.stringify({ items, idCounter })
    );
  }, [items, idCounter]);

  function addItem(name: string) {
    const newItem: GroceryItem = {
      id: idCounter,
      name,
      bought: false,
    };

    setItems([...items, newItem]);
    setIdCounter(idCounter + 1);
  }

  function toggleItem(id: number) {
    setItems(
      items.map((item) =>
        item.id === id
          ? { ...item, bought: !item.bought }
          : item
      )
    );
  }

  function deleteItem(id: number) {
    setItems(items.filter((item) => item.id !== id));
  }



return (
  <div className="app">
    <Header />
    <AddItemForm onAdd={addItem} />
    <GroceryList
      items={items}
      onToggle={toggleItem}
      onDelete={deleteItem}
    />
  </div>
);

}