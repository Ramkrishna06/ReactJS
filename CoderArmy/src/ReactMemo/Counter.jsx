import { useCallback, useMemo, useState } from "react"
import Calsum from './Calsum.jsx'



function Counter() {
    const [count, setCount] = useState(0)
    const [number, setnumber] = useState(100000)
    console.log("counter rendered")


    const greet = useCallback(()=>{
      console.log("hello good morning calling for number :",number);
    },[number])
    

    //have to finnd the total number of prime number 
    const primenumber = useMemo(()=>{
        console.log("primefucntino rendering")
        let total =0;
        
        for(let i=2;i<=number;i++){
            total++;
            for(let j =2; j<i ;j++){
                if(i%j==0){
                    total--;
                    break;
                }; 
        
            }
        }
        
        
        return total;
        
    },[number])


    const obj = useMemo(()=>{
        return {name : "ram" , age : "21"}
    },[])
    
   

    return (
        <>
            <h1>Counter : {count}</h1>
            <button onClick={() => setCount(count + 1)}>Increment</button>
            <p>---------------------------------------------------------------------</p>
            <button onClick={() => setnumber(number+1000)}>Increment number</button>
            <h1>Total prime number : {primenumber}</h1>
            <button onClick={greet}>click</button>
            <h1>for usecall back</h1>
            <Calsum val={count}></Calsum>
            {/* <Post val={{name:"ram", age:"22"} / obj }></Post> // if we make post as React.memo the component will rerender why because obj are compared on refernce level */}
            {/* {to prevent this we can usememo the preserve the previous obj} */}
        </>
    )
}

export default Counter
//React.memo cehcks props if changes then call if not they will be