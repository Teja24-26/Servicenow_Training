import { useState } from "react"

export default function Onchange(){
    const [text,settext]=useState("")
    function change(){
    settext(event.target.value)
    }
    return <>
        <h2>Onchange</h2>
        <input type="text" onChange={change} placeholder="Enter a value"></input>
        <p>{text}</p>
    </>

}