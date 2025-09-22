import { useState } from 'react';

export default function Hello() {
  const [count, setCount] = useState(0);
  const handleClick = () => setCount(count + 1);
  return (
    <div>
      <h1>count:{count} </h1>
      <button onClick={handleClick}>click</button>
    </div>
  );
}
