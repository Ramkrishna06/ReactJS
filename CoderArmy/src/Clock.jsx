import { useState } from "react";
import Counting from "./Counting.jsx";

function ClocK() {
    const [clocks, setClocks] = useState(["A", "B", "C"]);

    function handleChange() {
        setClocks(["D", ...clocks]);
    }

    return (
        <>
            <button onClick={handleChange}>
                Increment Clock
            </button>

            <div>
                {clocks.map((clock) => (
                    <Counting
                    key={clock}
                        name={clock}
                    />
                ))}
            </div>
        </>
    );
}

export default ClocK;