import { useState } from "react";

const Counter = () => {
    const [count, setCount] = useState(0)
    console.log(count)

    return(
        <div>
            <p>You cliced{count} times</p>
            <button onClick={()=> setCount(count + 2)}>+2</button>
            <button onClick={()=> setCount(count * 2)}>*2</button>
            <h2>Counter</h2>
        </div>
    )
}

export default Counter