const { MongoClient } = require("mongodb");
const prompt=require('prompt-sync')();//It is imported to take prompt from the user
const url='mongodb://localhost:27017';
const obj=new MongoClient(url);

const username= prompt("Enter the username: ");
// const password=Number(prompt("Enter the password: "));
// console.log(password)


async function db_fun(username){
    await obj.connect();
    const db=obj.db('emp');
    const user=db.collection('user');
    const user_name=await user.findOne({email:username});
    if(user_name){
        console.log("User already exist");
        const password=Number(prompt("Password: "))
        const db_password=await user.findOne({password:password})
        if(db_password){
            console.log("Login successful");
        }
        else{ 
            console.log("Invalid password");
        }
    }else{
        const password=Number(prompt("Enter the password: "))
        await user.insertOne({email:username,password:password})
        console.log("Task Completed")
    }
    
    // await user.insertOne({id:1,name:"krishna"});
    await obj.close();
}
db_fun(username)