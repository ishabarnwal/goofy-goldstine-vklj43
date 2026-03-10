import React, { useState } from "react";

const Chil = React.memo(function Child({ count }) {
  console.log("Child rendered");
  return <div>Count: {count}</div>;
});

export default function Parent() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState("");

  return (
    <div>
      <Chil count={count} />

      <button onClick={() => setCount(count + 1)}>Increment</button>
      <br />
      <br />

      <input value={text} onChange={(e) => setText(e.target.value)} />
    </div>
  );
}
