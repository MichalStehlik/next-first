"use client"

import { useState } from "react"
import Text from "./Text"

export default function Counter() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(count - 1)}>Decrement</button>
        <Text content={`The current count is ${count}`} />
    </div>
  )
}