// function fun(){
//     console.log("hi")
// }
// fun()
// const fun=function(){//Expressive Function 
//     console.log("hi")
// }
// fun()
// function fun(a,b){
//     console.log(a+b)//NaN
// }
// fun()
// const prompt=require('prompt-sync')();
// let a=Number(prompt('n:'))//If it is string it prints Nan and if it is number it prints the number
// console.log(a)
// function fun(){//call back function
//     console.log("Working")
// }
// function call_back(krishna){
//     console.log("Call back")
//     krishna()
// }
// call_back(fun)//call back and in next line working
// const greet = name => {
//     return "Hi " + name;
// };
// console.log(greet("Laya"));
// const fun=(a,b)=>{
//     if(a>b){
//         return a
//     }
//     else{
//         return b
//     }
// }
// let a=10
// let b=20
// console.log(fun(a,b))
// function outer(){
//     let a=10
//     function inner(){
//         let b=20
//         console.log(a+b)
//     }
//     return inner
// }
// const closure=outer()//Inner is called here after entering into the outer function and in return it enters the inner function and print the output
// closure()//Inner function
// function outer(...a){//
//     console.log(a)
// }
// outer(1,2,3,4)
(function(){
    console.log("hii")
})();//Immediately invoked expressive function-->It is invoked by ()without calling it