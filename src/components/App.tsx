// src/App.tsx

import { useState } from "react";
import Product from "./Product";

export default function App() {
  const [clicks, setClicks] = useState(0);

  const handleClick = () => {
    setClicks(clicks + 1);
  };

  return (
    <>
      <Product value={clicks} onUpdate={handleClick} />
      <Product value={clicks} onUpdate={handleClick} />
    </>
  );
}
