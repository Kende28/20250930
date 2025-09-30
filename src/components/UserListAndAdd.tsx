import { useState } from "react";

export function UserListAndAdd() {
  const [input, setInput] = useState<string>("");
  const [items, setItems] = useState<string[]>([]);
  const handleClickAddUser = () => {
    if (input) {
      setItems([...items, input]);
      setInput("");
    }
  };
  return (
    <>
      <h2>Felhsználók listája</h2>
      <input
        type="text"
        value={input}
        onChange={(e) => {
          setInput(e.target.value);
          console.log(e.target.value);
        }}
      />
      <button onClick={handleClickAddUser}>Hozzáadás</button>
      <ul>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </>
  );
}
