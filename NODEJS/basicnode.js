//fs (File System Module)
//Used to read, write, delete, and manipulate files and folders.
// const fs = require("fs")
// fs.writeFileSync("text.txt","its working")
// const data = fs.readFileSync("text.txt","utf-8")
// console.log(data)
//=====>os(Operating System Module)
//Provides information about the system and operating environment
// const os = require("os")
// console.log(os.type());        // e.g., 'Windows_NT'
// console.log(os.platform());    // e.g., 'win32'
// console.log(os.freemem());     // Free system memory in bytes
// const http=require('http');
// function request(req,res){//req is what you receive from the client.   res is what you send back to the client.
//     console.log(req.url)
// }
// const server=http.createServer(request)
// server.listen(3000);//port--->It buffers in node.js when the server has nothing to show to the user
const http=require('http');
const server=http.createServer((req,res)=>{
    // console.log(req.url)----->it will print ///// after connecting to the server
    // console.log(req.method)//it will print GET after connecting to the server
    // res.setHeader('Content-type','text/html')//---->It checks what type of file we need to add data or write data
    // res.write('<body><h1>krishna</h1></body>')//prints the krishna in the server
    // res.write('<button>Hello</button>')//creates a button as hello in the server
    const url=req.url
    if (url == '/'){
        res.setHeader('Content-type','text/html')
        res.write('<body><h1>krishna</h1></body>')
        res.write('<button onclick="localhost:3000/test">Test</button>')
    }
    if (url == '/test'){
        res.setHeader('Content-type','text/html')
        res.write('<body><h1>kumar</h1></body>')
    }
})
server.listen(3000)