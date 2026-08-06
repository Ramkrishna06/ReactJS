import { memo } from "react";  

import React from "react";
// it is passed as obj so we desturucture it
// {
//     val : xyz(count)
// }

const Calsum = memo(({val}) => {
    function calculateSum() {
        let sum = 0;
        for (let i = 0; i <= val; i++) {
            sum += i;
        }
        return sum;
    }

    const total = calculateSum();
    // console.log("sum calculated");

    return (
        <>
            <h1>This is math library</h1>
            <h2>sum is : {total}</h2>
        </>
    )
});

export default Calsum;