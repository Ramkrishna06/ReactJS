// props{
//     foods : [apple ,amngo]
//     a = 20
// }

//here key is very importand to make reconsilation process efficient 
// and key should not be id
function Food({foods}){
    return(
        <>
        <ul>
          {foods.map(food => <li key={food}>{food}</li>)}
        </ul>
        </>
    )
}

export default Food;