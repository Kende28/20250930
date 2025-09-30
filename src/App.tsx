import { useState } from "react";
import { ChildrenComponent } from "./components/ChildrenComponent";
import { Elso } from "./components/Elso";
import { Masodik } from "./components/Masodik";
import { UserCredit } from "./components/UserCredit";
import { UserListAndAdd } from "./components/UserListAndAdd";

function App() {
  const [count, setCount] = useState(0);

  const handleClickNullaz = () => {
    setCount(0);
  };

  return (
    <>
      <h1>Ötödik alkalom</h1>
      <ChildrenComponent>
        <Elso></Elso>
        <Masodik></Masodik>
      </ChildrenComponent>
      {count}
      <button onClick={() => setCount((count) => count + 1)}>Növel</button>
      <button onClick={handleClickNullaz}>Nulláz</button>
      <button onClick={() => setCount((count) => count - 1)}>Csökkent</button>
      <UserCredit/>
      <UserCredit/>
      <UserCredit/>
      <UserListAndAdd/>
    </>
  );
}

export default App;
