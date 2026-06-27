// const promise=new Promise((resolve,reject)=>{//Just like a class---->promise example
//     const status=true;//It gives the output as data and if it false then it prints the no data
//     if (status){
//         resolve("Data");
//     }
//     else{
//         reject("no data")
//     }
// });
// promise
// .then((msg)=>console.log(msg))
// .then((msg)=>console.log("it works"))
// // .then((msg)=>console.log(msg))---->undefined 
// .catch((err)=>console.log(err))//if it is not declared and status is false then it directly throws the error and not catches the error
// .finally(()=>console.log("done"))--->End of promise example
// async function fun(){//async example for understanding but it is not correct process
//     try{
//         const data=await fetch('https://jsonplaceholder.typicode.com/posts/1')
//         console.log(data.json())
//     }catch(err){
//         console.log(err)
//     }
// }---->end of Async example
// fetch("https://jsonplaceholder.typicode.com/posts/1")//fetching example
// .then((data)=>data.json())
// .then((aaa)=>console.log(aaa))
// .catch((err)=>console.log(err))//If we gave wrong url then it throws ans error and if we want to print a error msg we can give it in the err with ""
// async function fun(){
//     try{
//         const data=await fetch("https://jsonplaceholder.typicode.com/posts/1")//waits until all the data is fetched
//     const d=await data.json()//waits until all the data is converted into json format
//     console.log(d)
//     }catch(err){
//         console.log("Error")
//     }
// }
// fun()---->end of async example
// import axios from 'axios';//Importing axios module here---->axios example
// axios.get("https://jsonplaceholder.typicode.com/posts/1")
// .then((res)=>console.log(res))
// .catch((err)=>console.log("Error"))---->end of axios example
// const data={
//     id:1,
//     name:"krishna",
//     age:1
// }
// const data='{"id":1,"name":"krishna","age":1}'
// // const json_data=JSON.stringify(data)-->Json format with single quotes
// const json_data=JSON.parse(data)//Normal format
// console.log(json_data)
const data={
    title:"chan",
    body:"something",
    userId:"2"
}
fetch("https://jsonplaceholder.typicode.com/posts",
{method:"POST",//method:"PUT"---->updating,method:"DELETE"---->Deleting data
    Headers:{
    'Content-type':'application/json'
    },
    body:JSON.stringify(data)
})
.then((data)=>data.json())
.then((res)=>console.log(res))
.catch((err)=>console.log(err))
fetch("https://jsonplaceholder.typicode.com/posts/1")
.then((res)=>res.json())
.then((data)=>console.log(data))