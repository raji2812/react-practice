import React, { useState, useEffect, useRef, useMemo, useCallback, useReducer } from "react";

export default function HooksExample() {
    // 1. useState - manages simple state
    const [count, setCount] = useState(0);
    const [name, setName] = useState("");

    // 2. useReducer - manages complex state with actions
    const initialState = { score: 0 };
    const reducer = (state, action) => {
        switch (action.type) {
            case 'increment':
                return { score: state.score + 1 };
            case 'decrement':
                return { score: state.score - 1 };
            case 'reset':
                return { score: 0 };
            default:
                return state;
        }
    };
    const [state, dispatch] = useReducer(reducer, initialState);

    // 3. useRef - persists value across renders without causing re-render
    const renderCount = useRef(0);
    const inputRef = useRef(null);

    // 4. useEffect - runs side effects
    useEffect(() => {
        renderCount.current = renderCount.current + 1;
        document.title = `Count: ${count}`;
    }, [count]); // Runs when count changes

    useEffect(() => {
        console.log("Component mounted!");
        return () => {
            console.log("Component will unmount!");
        };
    }, []); // Runs once on mount

    // 5. useMemo - memoizes expensive calculations
    const expensiveCalculation = useMemo(() => {
        console.log("Calculating...");
        let result = 0;
        for (let i = 0; i < count * 1000; i++) {
            result += i;
        }
        return result;
    }, [count]); // Only recalculates when count changes

    // 6. useCallback - memoizes functions
    const handleIncrement = useCallback(() => {
        setCount(prevCount => prevCount + 1);
    }, []);

    const handleDecrement = useCallback(() => {
        setCount(prevCount => prevCount - 1);
    }, []);

    // Function to focus input using ref
    const focusInput = () => {
        inputRef.current.focus();
    };

    return (
        <div style={{ padding: "20px", fontFamily: "Arial" }}>
            <h1>React Hooks Examples</h1>

            {/* useState Example */}
            <div style={{ marginBottom: "20px", border: "1px solid #ccc", padding: "10px" }}>
                <h2>1. useState Hook</h2>
                <p>Count: {count}</p>
                <button onClick={handleIncrement}>Increment</button>
                <button onClick={handleDecrement}>Decrement</button>
                <button onClick={() => setCount(0)}>Reset</button>
                <br /><br />
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                />
                <p>Hello, {name}!</p>
            </div>

            {/* useReducer Example */}
            <div style={{ marginBottom: "20px", border: "1px solid #ccc", padding: "10px" }}>
                <h2>2. useReducer Hook</h2>
                <p>Score: {state.score}</p>
                <button onClick={() => dispatch({ type: 'increment' })}>+1</button>
                <button onClick={() => dispatch({ type: 'decrement' })}>-1</button>
                <button onClick={() => dispatch({ type: 'reset' })}>Reset</button>
            </div>

            {/* useRef Example */}
            <div style={{ marginBottom: "20px", border: "1px solid #ccc", padding: "10px" }}>
                <h2>3. useRef Hook</h2>
                <p>Component rendered: {renderCount.current} times</p>
                <input ref={inputRef} type="text" placeholder="Click button to focus" />
                <button onClick={focusInput}>Focus Input</button>
            </div>

            {/* useEffect Example */}
            <div style={{ marginBottom: "20px", border: "1px solid #ccc", padding: "10px" }}>
                <h2>4. useEffect Hook</h2>
                <p>Check browser tab title - it updates with count!</p>
                <p>Check console for mount/unmount messages</p>
            </div>

            {/* useMemo Example */}
            <div style={{ marginBottom: "20px", border: "1px solid #ccc", padding: "10px" }}>
                <h2>5. useMemo Hook</h2>
                <p>Expensive calculation result: {expensiveCalculation}</p>
                <p>This only recalculates when count changes (check console)</p>
            </div>

            {/* useCallback Example */}
            <div style={{ marginBottom: "20px", border: "1px solid #ccc", padding: "10px" }}>
                <h2>6. useCallback Hook</h2>
                <p>Increment and Decrement buttons use memoized callbacks</p>
                <p>These functions don't recreate on every render</p>
            </div>
        </div>
    );
}
