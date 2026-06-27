const http=require('http')
const express=require('express')
const app=express();//the express will create and object for performing operations like post,get,delete,put---->middleware
// app.use('/first',(req,res,next)=>{//if '/first' given then it is declared that localhost:300/first will show krishna if localhost:3000 then it shows working
//     res.send('<h1>krishna</h1>')//we can use write , for using write we need to use header also just as in node.js
//     console.log("one")
//     next();
// })
// app.use((req,res)=>{//app.post-->it is used for posting data
//     res.send('<h1>working</h1>')//It rises error because we asked to handle both functions
//     console.log("two")
// })
app.post('/first',(req,res,next)=>{//if '/first' given then it is declared that localhost:300/first will show krishna if localhost:3000 then it shows working
    res.send('<h1>krishna</h1>')//we can use write , for using write we need to use header also just as in node.js
    console.log("one")
    next();
})
app.get((req,res)=>{//app.post-->it is used for posting data
    res.send('<h1>working</h1>')//It rises error because we asked to handle both functions
    console.log("two")
})
// const server=http.createServer(app);
// server.listen(3000);//In express.js it will display cannot GET\ in the server page
app.listen(3000);
// const a={name:"krishna",age:22}-------->Basic thing
// const {name,age}=a
// console.log(name,age)