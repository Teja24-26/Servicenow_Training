export default function Onsubmit(){
    var list=[]
function submit(event) {
    event.preventDefault();
    list.push(event.target.name.value)
    list.push(event.target.age.value)
    list.push(event.target.phno.value)
    console.log(list)
}
return <>
    <h1>Login Form</h1>
    <form onSubmit={submit}>
        <input type="text" name="name" placeholder="Enter name"></input><br></br>
        <input type="text" name="age" placeholder="Enter age"></input><br></br>
        <input type="text" name="phno" placeholder="Enter phone number"></input><br></br>
        <button type="submit">submit</button>
    </form>
    <input type="text" placeholder='Enter name'>Name:</input>
    <button type="submit">Submit</button>
</>
}

