import { useState } from "react";

export default function Onsubmit(){
    var l=["krishna","kumar","raj"]
    //var l=[]
    // function submit(event){
    //     event.preventDefault() ;
    //     // console.log(event.target.name.value)
    //     // console.log(event.target.age.value)
    //     // console.log(event.target.phno.value)
    //     l.push(event.target.name.value)
    //     l.push(event.target.age.value)
    //     l.push(event.target.phno.value)
    //     console.log(l)
    // }
    // <h2>student form</h2>
    // <h1>
    // <form onSubmit={submit}>
    //     <input type="text" name="name" placeholder="Enter name"></input><br></br>
    //     <input type="text" name="age" placeholder="Enter age"></input><br></br>
    //     <input type="text" name="phno" placeholder="Enter phno"></input><br></br>
    //     <button type="submit">submit</button>
    // </form>
    return <h1>
                <ul>
                    {
                        l.map((item,index)=>{
                            return <li key={index}>{item}</li>
                        })
                    }
                </ul>
            </h1>
    
}