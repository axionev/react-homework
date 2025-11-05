import { useState } from "react";


const HideText = () => {
const [isHidden, setIsHidden] = useState(true)
    return(
        <div>
            <button onClick={() => setIsHidden(!isHidden)}>
                {isHidden ? "Show" : "Hide"}
            </button>
        </div>
    )
}

export default HideText