import { useState } from "react"

function Sample(data){
    const [count,setcount]=useState(0)
    function increase(){
        setcount(count+1)
    }
    return <>
            {/* <h1>its working {data.text}</h1> */}
            {/* <h1>{count}</h1> */}
            <h1>{count}</h1> 
            <button onClick={increase}>count:{count}</button>
    </>
}
export default Sample
/* <h1>its working {data.text}</h1> */
