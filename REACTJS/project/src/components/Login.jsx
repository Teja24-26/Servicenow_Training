import { useState } from "react"


function login({content}){//export default function login({content}){
    name="krishna"
    const [count,setcount]=useState(0)
    function counter(){
    setcount(count+1)
    }
    return (
        <>
        <h2>count {count}</h2>
        <button onclick={counter}></button>
        </>
    )
    // return <h1>working {name}</h1>
    // return <h1>working {content}</h1>
}
// export default login

