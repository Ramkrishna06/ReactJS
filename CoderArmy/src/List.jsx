import { useState } from "react";
import Food from "./food";

function List() {
    const [foodItems, setfoodItems] = useState(["apple", "orange", "watermelon"]);
    function handleChange() {
        setfoodItems(["Mango" , ...foodItems]);
    }
    return (
        <div>
            <button onClick={handleChange}>Change</button>
            <Food foods={foodItems}></Food>
        </div>
    )
}


export default List;