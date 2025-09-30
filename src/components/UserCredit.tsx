import { useState } from "react";

export function UserCredit() {
  const [credit, setCredit] = useState<number>(0);
    const [userName, setUserName] = useState<string>("");

  const handleClickIncrease = () => {
    setCredit((credit) => credit + 500);
  };
  const handleClickDecrease = () => {
    setCredit((credit) => credit - 500);
  };
  const handleClickReset = () => {
    setCredit(0);
  };

  return (
    <>
      <h2>{userName}: {credit}</h2>
      <input type="text" value={userName} onChange={(e) => setUserName(e.target.value)}/>
      <button onClick={handleClickIncrease}>+500</button>
      <button onClick={handleClickDecrease}>-500</button>
      <button onClick={handleClickReset}>0</button>
    </>
  );
}
