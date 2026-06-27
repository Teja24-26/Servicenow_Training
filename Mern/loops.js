// id=123
// password=4311
const prompt=require('prompt-sync')();// importing the prompt-sync for using it ,in taking the input
// let name=prompt("Name: ");
// console.log(`Name: ${name}`)
const name="krishna"
const password=12345
let username=prompt("Name: ");
if(username==name){
    // if(userpassword==password){
    //     alert("Login Succesful")
    // }It will run only once for login
    
            for(i=1;i<=3;i++){
            var userpassword=Number(prompt("Password: "));
            if(userpassword == password){
                console.log("Login successful")
                // alert("Login successful")
                break
            }   
        }
        if(i==4){
            console.log("Blocked")
        }
        // console.log(i)
    
}else{
console.log("Wrong User")
}