import { useState } from "react";

type Props = {
  onAdd: (name: string) => void;
};

export default function AddItemForm({ onAdd }: Props) {
  const [input, setInput] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim()) return;

    onAdd(input);
    setInput("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter item"
      />
      <button type="submit">Add</button>
    </form>
  );
}