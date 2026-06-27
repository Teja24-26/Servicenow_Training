// a=[1,2,3,4,5]//a=new Array(1,2,3,4)--->New array declaration
// // a.push(7)
// // console.log(a[0])
// // console.log(a)
// // a.pop()
// // console.log(a)
// b=[...a,2,3,4,5]
// console.log(b)
// console.log(a)
// b=[2,3,4,5]
// console.log(a+b)// Concatinates as a string not as number
// a=[1,2,3,4]
// a.shift()//Removes the first value from the array
// a.unshift(5)//Adds a value in the beginning
// console.log(a)
// a=[1,2,3,4]
// console.log(a.indexOf(3))//Gives the index of the value given
// console.log(a.slice(0,3))
// b=[7,8]
// console.log(a.concat(b))
//sort,reverse-->Builtin functions in arrays
// word=["i","am"]
// console.log(word.join("==="))
// word=["i","am"]
// word.forEach(n=>console.log(n));//One by one letters are separately taken inside the forEach and  printed in the output
// for(let n of word){
//     console.log(n)
// }
// word=[1,2,2,65]
// const res=word.map(n=> n*n)
// console.log(res)
// const res=word.filter(n=> n>1);
// console.log(res)
// const res=word.reduce((a,b)=>a+b,0);//Adds all the elements in the array
// console.log(res)
const d={
    id:1,
    name:"ram",
    fun:function(){
        console.log("wrk")
    }
}
d.fun()
// console.log(d.id)//d.name , d.['id']/// Constructing a dictionary
// const {id}=d//Destructing
// console.log(Object.keys(d))
// console.log(Object.values(d))
// console.log(Object.entries(d))
// console.log(Object.assign({},{age:22},{id:1}))//we can add n number of data into the dictionary declared in there// We can give function
console.log("hi")
setTimeout(()=>console.log("1"),4000)//4s
setTimeout(()=>console.log("2"),1000)//1s
setTimeout(()=>console.log("3"),3000)//asychronous : In asynchronous code, tasks don’t block the execution of others. Some tasks can run in the background (non-blocking) and execute later (using callbacks, promises, async/await).
console.log("hello")
// setInterval(()=>console.log("welcome",100))