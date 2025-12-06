import React from "react";
import { useState,useEffect } from "react";
export default function Example() {
    const [count, setCount] = useState(0);
    useEffect(() => {
        setTimeout(() => {
            setCount((prevCount) => prevCount + 1);
        }, 1000);
    }, []); 
    return (
        <div>
            <h1>Count: {count}</h1>
            <button onClick={() => setCount(count + 1)}>Increment</button>
        </div>
    );
}