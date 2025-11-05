import { useState } from "react";


const HideText = () => {
const [isHidden, setIsHidden] = useState(true)
    return(
        <div>
            <button onClick={() => setIsHidden(!isHidden)}>
                {isHidden ? "Show" : "Hide"}
            </button>
            {!isHidden && <p>This is text</p>}
        </div>
    )
}

export default HideText